import React, { useState, useMemo } from 'react'
import { useSelector } from 'react-redux'
import { Card } from '@/Components/ui/card'
import { Button } from '@/Components/ui/button'
import { toast } from 'sonner'
import { testService } from '@/Services'
import { Progress } from '@/Components/ui/progress'
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/Components/ui/pagination'
import { useNavigate } from 'react-router-dom'

const JobInterest = () => {
  const job_interest = useSelector(state => state.user.jobInterest)
  const navigate = useNavigate()
  const [currentPage, setCurrentPage] = useState(1)

  const { currentItems, totalPages, pageNumbers } = useMemo(() => {
    const total = Math.ceil(job_interest.length / 10)
    const start = (currentPage - 1) * 10
    const items = job_interest.slice(start, start + 10)

    const pages = Array.from({ length: Math.min(5, total) }, (_, i) => {
      const offset = Math.max(0, Math.min(currentPage - 3, total - 5))
      return i + 1 + offset
    }).filter((p) => p <= total)

    return { currentItems: items, totalPages: total, pageNumbers: pages }
  }, [job_interest, currentPage])

  const handleGetRoadMap = async (interest) => {
    try {
      const result = await testService.interestRoadMap(interest)
      if(!result.success) {
        throw new Error(result.message)
      }
      navigate('/user/road-map', { state: result.data })
      toast.success(result.message)
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {currentItems.map((job, index) => (
          <Card key={index} className="bg-black p-3 rounded-2xl border border-black hover:shadow-lg transition-shadow">
            <h3 className="arimo text-lg text-white">{job.Occupation}</h3>
            <div className="flex items-center gap-2">
              <Progress value={job.fit_percentage} className="flex-1 h-[6px] [&>div]:bg-blue-500" />
              <span className="arimo text-base text-white">{job.fit_percentage.toFixed(1)}%</span>
              <Button variant="outline" className="hover:bg-black hover:text-white" onClick={() => handleGetRoadMap(job.Occupation)}>
                Get Road Map
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {totalPages > 1 && (
        <Pagination className="mt-6 text-white">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious 
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                className={currentPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
              />
            </PaginationItem>
            {pageNumbers.map(page => (
              <PaginationItem key={page}>
                <PaginationLink
                  onClick={() => setCurrentPage(page)}
                  isActive={currentPage === page}
                  className={`cursor-pointer ${currentPage === page && 'text-black'}`}
                >
                  {page}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext 
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                className={currentPage === totalPages ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
    </>
  )
}

export default JobInterest