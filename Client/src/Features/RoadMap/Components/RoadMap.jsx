import React, { useMemo, useCallback } from 'react'
import Tree from 'react-d3-tree'

const RoadMap = ({ data }) => {
  const treeData = useMemo(() => {
    return {
      name: data.category_name,
      children: [
        {
          name: 'Foundation',
          children: [
            {
              name: 'Stream',
              children: [
                { name: data.foundation.stream }
              ],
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
              'Eligibility': exam.eligibility,
              'Official Website': exam.official_website
            },
          })),
        },
        {
          name: 'Top Colleges',
          children: data.top_colleges.map(college => ({
            name: college.college_name,
            attributes: {
              'Entrance Exam': college.entrance_exam,
              'Officail Website': college.official_website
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
                Link: platform.link,
              },
            })),
          })),
        },
      ],
    }
  }, [data])

  const renderCustomNode = useCallback(({ nodeDatum, toggleNode }) => (
    <g onClick={toggleNode} style={{ cursor: 'pointer' }}>
      <circle 
        r={14} 
        fill={nodeDatum.children ? '#000000' : '#f97316'} 
      />
      <text
        fill="black"
        strokeWidth="0"
        x={-13}
        y={35}
        fontSize="16px"
      >
        {nodeDatum.name}
      </text>
      {nodeDatum.attributes &&
        Object.entries(nodeDatum.attributes).map(([key, value], index) => (
          <text
            key={key}
            strokeWidth="0"
            x={-13}
            y={55 + index * 20}
            fontSize="14px"
            style={{ userSelect: 'none' }}
          >
            <tspan fill="#000">{key}:</tspan>
            <tspan fill="#f97316"> {value}</tspan>
          </text>
        ))}
    </g>
  ), [])

  return (
    <div className="w-full h-screen flex flex-col border-2 border-black">
      <div className="flex-1 w-full">
        <Tree
          data={treeData}
          collapsible={true}
          zoomable={false}
          draggable={false}
          translate={{ x: 600, y: 400 }}
          nodeSize={{ x: 320, y: 80 }}
          separation={{ siblings: 2, nonSiblings: 1.5 }}
          renderCustomNodeElement={renderCustomNode}
          shouldCollapseNeighborNodes={true}
          enableLegacyTransitions={true}
          dimensions={{ width: 1200, height: 700 }}
          initialDepth={1}
        />
      </div>
    </div>
  )
}

export default RoadMap
