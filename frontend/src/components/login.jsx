import React, { useEffect, useState } from 'react'
import { Button } from './ui/button'
import axios from 'axios';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setAuthUser } from '@/redux/authSlice';

function Login() {
  // State for form input fields
  const [input, setInput] = useState({
    email: '',
    password: '',
  });

  // State for loading status
  const [loading, setLoading] = useState(false);
  const {user} = useSelector(store=>store.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Handle input field changes
  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  }

  // Handle form submission
  const signupHandler = async (e) => {
    e.preventDefault();
    console.log(input);

    try {
      setLoading(true);

      // API call to register user
      const res = await axios.post('http://localhost:8000/api/v2/user/login', input, {
        headers: {
          'Content-Type': 'application/json'
        },
        withCredentials: true
      });

      // Show success message if registration successful
      if (res.data.success) {
        dispatch(setAuthUser(res.data.user));
        navigate("/");
        toast.success(res.data.message);
      }

    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);

      // Reset form on error
      setInput({
        email: '',
        password: '',
      })

    } finally {
      setLoading(false);
    }
  }

  useEffect(()=>{
    if(user){
      navigate("/");

    }
  }, []);

  // Render signup form
  return (
    <div className='flex items-center w-screen h-screen justify-center'>
      <form onSubmit={signupHandler} className='shadow-lg flex flex-col gap-5 p-8'>
        
        {/* Form header */}
        <div className='my-4'>
          <h1 className='text-center font-bold text-xl'>Logo</h1>
          <p className='text-sm text-center'>Login to see photo and data</p>
        </div>

        {/* Email input field */}
        <div className='flex flex-col'>
          <label className='font-medium'>Email</label>
          <input 
            type="text" 
            name='email'
            value={input.email} 
            onChange={changeEventHandler}
            className='focus-visible:ring-transparent my-2 border border-gray-300 px-3 py-2'
          />
        </div>

        {/* Password input field */}
        <div className='flex flex-col'>
          <label className='font-medium'>Password</label>
          <input 
            type="password" 
            name='password'
            value={input.password} 
            onChange={changeEventHandler}
            className='focus-visible:ring-transparent my-2 border border-gray-300 px-3 py-2'
          />
        </div>
         {/* Loader, Submit button */}
        {loading ? (
          <Button>
            <Loader2 className='mr-2 h-4 w-4 animate-spin' />
            Please wait
          </Button>
        ) : ( <Button type='submit'>
          Login
        </Button>)}

       
       
            <a href='/signup' className='hover:text-blue-600'>Don't have an account? Signup</a>

      </form>
    </div>
  )
}

export default Login