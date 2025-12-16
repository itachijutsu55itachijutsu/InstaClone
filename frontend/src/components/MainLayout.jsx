import React from 'react'
import { Outlet } from 'react-router-dom'
import LeftSidebar from './leftSidebar'

function MainLayout() {
  return (
    <div className='flex'>
       <LeftSidebar />
       <div className='flex-grow ml-[80px]'>
         <Outlet />
       </div>
    </div>
  )
}

export default MainLayout