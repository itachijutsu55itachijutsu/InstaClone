import React from 'react'
import { Outlet } from 'react-router-dom'
import RightSidebar from './RightSidebar'
import Feed from './feed'
import useGetAllPost from '@/hooks/useGetAllPost'
import useGetSuggestedUser from '@/hooks/userGetSuggestedUser'

function Home() {
  useGetAllPost();
  useGetSuggestedUser();
  return (
    <div className='flex justify-between px-8'>
      <div className='flex-grow max-w-[470px] mx-auto'>
        <Feed />
        <Outlet />
      </div>
      <RightSidebar />
    </div>
  )
}

export default Home