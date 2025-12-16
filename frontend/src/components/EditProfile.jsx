import { Avatar, AvatarImage } from '@radix-ui/react-avatar';
import React, { useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AvatarFallback } from './ui/avatar';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { setAuthUser } from '@/redux/authSlice';
import axios from 'axios';
import { toast } from 'sonner';

export const EditProfile = () => {
  // Get user data from Redux store
  const { user } = useSelector(store => store.auth);
  
  // Refs and state management
  const imageRef = useRef();
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState({
    profilePhoto: user?.profilePicture,
    bio: user?.bio,
    gender: user?.gender
  });
  
  // Hooks for navigation and dispatch
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Handle profile photo change
  const fileChangeHandler = (e) => {
    const file = e.target.files?.[0];
    if (file) setInput({ ...input, profilePhoto: file });
  }

  // Handle gender selection change
  const selectChangeHandler = (value) => {
    setInput({ ...input, gender: value });
  }

  // Submit profile updates to backend
  const editProfileHandler = async () => {
    
    // Prepare form data for upload
    const formData = new FormData();
    formData.append("bio", input.bio);
    formData.append("gender", input.gender);
    if (input.profilePhoto) {
      formData.append("profilePhoto", input.profilePhoto);
    }

    try {
      setLoading(true);
      
      // Send update request to server
      const res = await axios.post('http://localhost:8000/api/v2/user/profile/edit', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        withCredentials: true
      });

      // Update Redux store and navigate on success
      if (res.data.success) {
        const updatedUserData = {
          ...user,
          bio: res.data.user?.bio,
          profilePicture: res.data.user?.profilePicture,
          gender: res.data.user?.gender
        };
        dispatch(setAuthUser(updatedUserData));
        navigate(`/profile/${user?._id}`);
        toast.success(res.data.message);
      }

    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className='flex max-w-2xl mx-auto pl-10'>
      <section className='flex flex-col gap-6 w-full my-8'>
        
        {/* Page Title */}
        <h1 className='font-bold text-xl'>Edit Profile</h1>

        {/* Profile Photo Section */}
        <div className='flex items-center justify-between bg-gray-100 rounded-xl p-4'>
          <div className='flex items-center gap-3'>
            <Avatar>
              <AvatarImage src={user?.profilePicture} alt='post_image' />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <div>
              <h1 className='font-bold text-sm'>{user?.username}</h1>
              <span className='text-gray-600 text-sm'>{user?.bio || 'Bio here...'}</span>
            </div>
          </div>

          {/* Hidden file input for photo upload */}
          <input 
            ref={imageRef} 
            onChange={fileChangeHandler} 
            type='file' 
            className='hidden' 
          />
          <Button 
            onClick={() => imageRef?.current.click()} 
            className='bg-[#0095F6] h-8 hover:bg-[#0579c7]'
          >
            Change photo
          </Button>
        </div>

        {/* Bio Section */}
        <div>
          <h1 className='font-bold text-xl mb-2'>Bio</h1>
          <Textarea 
            value={input.bio} 
            onChange={(e) => setInput({ ...input, bio: e.target.value })} 
            className='focus-visible:ring-transparent'
          />
        </div>

        {/* Gender Selection */}
        <div>
          <h1 className='font-bold mb-2'>Gender</h1>
          <Select defaultValue={input.gender} onValueChange={selectChangeHandler}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="male">Male</SelectItem>
              <SelectItem value="female">Female</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Submit Button */}
        <div className='flex justify-end'>
          {loading ? (
            <Button className='w-fit bg-[#0095F6] hover:bg-[#0677c3]'>
              <Loader2 className='mr-2 h-4 w-4 animate-spin' />
              Please wait
            </Button>
          ) : (
            <Button 
              onClick={editProfileHandler} 
              className='w-fit bg-[#0095F6] hover:bg-[#0677c3]'
            >
              Submit
            </Button>
          )}
        </div>

      </section>
    </div>
  )
}