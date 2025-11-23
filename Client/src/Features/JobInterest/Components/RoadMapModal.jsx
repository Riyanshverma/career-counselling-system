import React, { useMemo } from 'react'
import Tree from 'react-d3-tree'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/Components/ui/dialog'

const RoadMapModal = ({ isOpen, onClose, data }) => {
  // Transform the data into tree structure
  const treeData = useMemo(() => {
    if (!data) return null

    return {
      // name: data.category_name,
      // attributes: {
      //   description: data.category_description,
      // },
      children: [
        {
          name: 'Foundation',
          children: [
            {
              name: 'Stream',
              attributes: {
                value: data.foundation.stream,
              },
            },
            {
              name: 'Subjects',
              children: data.foundation.subjects.map(subject => ({
                name: subject,
              })),
            },
            {
              name: 'Board Applicability',
              children: data.foundation.board_applicability.map(board => ({
                name: board,
              })),
            },
          ],
        },
        {
          name: 'Entrance Exams',
          children: data.entrance_exams.map(exam => ({
            name: exam.exam_name,
            attributes: {
              'Full Form': exam.full_form,
              'Conducting Body': exam.conducting_body,
              Eligibility: exam.eligibility,
            },
          })),
        },
        {
          name: 'Top Colleges',
          children: data.top_colleges.map(college => ({
            name: college.college_name,
            attributes: {
              'Entrance Exam': college.entrance_exam,
            },
          })),
        },
        {
          name: 'Skills Required',
          children: data.skills.map(skill => ({
            name: skill,
          })),
        },
        {
          name: 'Job Resources',
          children: data.job_opportunities_resources.map(resource => ({
            name: resource.resource_type,
            children: resource.platforms.map(platform => ({
              name: platform.name,
              attributes: {
                link: platform.link,
              },
            })),
          })),
        },
      ],
    }
  }, [data])

  if (!data) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[90vw] max-h-[90vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">
            Career Roadmap: {data.category_name}
          </DialogTitle>
        </DialogHeader>
        <div className="w-full h-[75vh] border rounded-lg overflow-hidden">
          <Tree
            data={treeData}
            orientation="horizontal"
            pathFunc="step"
            // collapsible={true}
            // zoomable={false}
            // draggable={false}
            translate={{ x: 450, y: 50 }}
            nodeSize={{ x: 200, y: 150 }}
            separation={{ siblings: 1.5, nonSiblings: 2 }}
            styles={{
              links: {
                stroke: '#94a3b8',
                strokeWidth: 2,
              },
              nodes: {
                node: {
                  circle: {
                    fill: '#000000',
                    stroke: '#475569',
                    strokeWidth: 2,
                  },
                  name: {
                    fill: '#1e293b',
                    fontSize: 14,
                    fontWeight: 600,
                  },
                  attributes: {
                    fill: '#64748b',
                    fontSize: 12,
                  },
                },
                leafNode: {
                  circle: {
                    fill: '#22c55e',
                    stroke: '#16a34a',
                    strokeWidth: 2,
                  },
                  name: {
                    fill: '#1e293b',
                    fontSize: 13,
                  },
                  attributes: {
                    fill: '#475569',
                    fontSize: 11,
                  },
                },
              },
            }}
            renderCustomNodeElement={(rd3tProps) => (
              <g>
                <circle r={15} fill={rd3tProps.nodeDatum.children ? '#000000' : '#22c55e'} />
                <text
                  fill="#ffffff"
                  strokeWidth="0"
                  x="25"
                  dy=".31em"
                  fontSize="14px"
                  fontWeight="600"
                >
                  {rd3tProps.nodeDatum.name}
                </text>
                {rd3tProps.nodeDatum.attributes &&
                  Object.entries(rd3tProps.nodeDatum.attributes).map(([key, value], index) => (
                    <text
                      key={key}
                      fill="#64748b"
                      x="25"
                      dy={`${1.5 + index * 1.2}em`}
                      fontSize="12px"
                    >
                      {key}: {value}
                    </text>
                  ))}
              </g>
            )}
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default RoadMapModal