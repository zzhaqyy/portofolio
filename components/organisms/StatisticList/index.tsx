import StatisticListItem from 'components/molecules/StatisticListItem'
import React from 'react'
import { FiCode, FiBriefcase, FiBook, FiUsers } from 'react-icons/fi'

const StatisticList = () => {
  return (
    <div className="w-full px-8 py-6 bg-light rounded flex flex-col gap-5 md:flex-row md:justify-around md:items-center">
      <StatisticListItem icon={<FiCode />} label="PROYEK" value="4+" />
      <div className="w-full h-[1px] bg-borderLight md:w-[1px] md:min-h-[65px]"></div>
      <StatisticListItem icon={<FiBook />} label="SEMESTER" value="6" />
      <div className="w-full h-[1px] bg-borderLight md:w-[1px] md:min-h-[65px]"></div>
      <StatisticListItem icon={<FiBriefcase />} label="IPK" value="3.33" />
      <div className="w-full h-[1px] bg-borderLight md:w-[1px] md:min-h-[65px]"></div>
      <StatisticListItem icon={<FiUsers />} label="ORGANISASI" value="2" />
    </div>
  )
}

export default StatisticList
