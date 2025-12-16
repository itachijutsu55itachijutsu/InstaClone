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
    <div className='flex justify-center gap-20 max-w-[1400px] mx-auto'>
      <div className='max-w-[470px] ml-10 mr-160'>
        <Feed />
        <Outlet />
      </div>
      <RightSidebar />
    </div>
  )
}

export default Home