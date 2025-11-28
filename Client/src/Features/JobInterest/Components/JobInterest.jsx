import React, { useState } from 'react'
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

const JobInterest = () => {
  const job_interest = useSelector(state => state.user.jobInterest)
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 16
  const totalPages = Math.ceil(job_interest.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentItems = job_interest.slice(startIndex, endIndex)

  const handleGetRoadMap = async (interest) => {
    try {
      const result = await testService.interestRoadMap(interest)
      if(!result.success) {
        throw new Error(result.message)
      }
      toast.success(result.message)
    } catch (error) {
      toast.error(error.message)
    }
  }

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page)
    }
  }

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages = []
    const maxVisiblePages = 5
    
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2))
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1)
    
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1)
    }
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i)
    }
    return pages
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {currentItems.map((job, index) => (
          <Card key={index} className="bg-black p-3 rounded-2xl border border-black hover:shadow-lg transition-shadow">
            <div>
              <h3 className="arimo text-lg text-white">
                {job.Occupation}
              </h3>
              <div className="flex items-center gap-2">
                <Progress
                  value={job.fit_percentage}
                  className="flex-1 h-[6px] [&>div]:bg-blue-500"
                />
                <span className="arimo text-base text-white text-right">
                  {job.fit_percentage.toFixed(1)}%
                </span>
                <div className="flex justify-center">
                  <Button variant="outline" className="hover:bg-black hover:text-white" onClick={() => handleGetRoadMap(job.Occupation)}>
                    Get Road Map
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {totalPages > 1 && (
        <Pagination className="mt-6 text-white">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious 
                onClick={() => handlePageChange(currentPage - 1)}
                className={currentPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
              />
            </PaginationItem>
            
            {getPageNumbers().map((page) => (
              <PaginationItem key={page}>
                <PaginationLink
                  onClick={() => handlePageChange(page)}
                  isActive={currentPage === page}
                  className={`cursor-pointer ${currentPage === page && 'text-black'}`}
                >
                  {page}
                </PaginationLink>
              </PaginationItem>
            ))}
            
            <PaginationItem>
              <PaginationNext 
                onClick={() => handlePageChange(currentPage + 1)}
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