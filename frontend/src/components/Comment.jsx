import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'

// Component to display a single comment with user avatar and text
const Comment = ({ comment }) => {
  return (
    <div className='my-2'>
      
      {/* Comment container with avatar and text */}
      <div className='flex gap-3 items-center'>
        
        {/* User avatar section */}
        <Avatar>
          <AvatarImage src={comment?.author?.profilePicture} />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        
        {/* Comment text section */}
        <h1 className='font-bold text-sm'>
          {/* Display username in bold */}
          {comment?.author?.username} 
          
          {/* Display comment text in normal weight */}
          <span className='font-normal pl-1'>
            {comment?.text}
          </span>
        </h1>
        
      </div>
    </div>
  )
}

export default Comment