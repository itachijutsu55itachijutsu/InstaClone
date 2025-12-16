import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import Comment from './Comment';
import axios from 'axios';
import { toast } from 'sonner';
import { setPosts } from '@/redux/postSlice';

function CommentDialog({ open, setOpen }) {
  const [text, setText] = useState('');
  const {selectedPost, posts} = useSelector(store=>store.post);
  const [comment, setComment] = useState([]);
  const dispatch = useDispatch();

  useEffect(()=>{
    if(selectedPost){
      setComment(selectedPost.comments);
    }
  },[selectedPost]);

  const changeEventHandler = (e) => {
    const inputText = e.target.value;
    if(inputText.trim()){
      setText(inputText);
    }else{
      setText('');

    }
  }
 
  const sendMessageHandler = async () => {
    try {
      const res = await axios.post(`http://localhost:8000/api/v2/post/${selectedPost?._id}/comment`, {text}, {
      headers : {
        'Content-Type' : 'application/json'
      }, 
      withCredentials: true
      });
      if(res.data.success) {
        const updatedCommentData = [...comment, res.data.comment];
        setComment(updatedCommentData);

        const updatedPostData = posts.map(p=> 
         p._id === selectedPost._id ? {...p, comments:updatedCommentData} : p
        );
        
        dispatch(setPosts(updatedPostData));
        setText('');
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);

    }
  }
  return (
    <Dialog open={open}>
      <DialogContent onInteractOutside={() => setOpen(false)} className="flex flex-col !w-[65vw] !max-w-[1008px] !h-[61vh] p-0" style={{width: '65vw', maxWidth: '1008px'}}>
        <div className="flex flex-1 overflow-hidden">
          {/* CHANGE 1: Changed from w-1/2 to w-2/5 (40% width) */}
          <div className="w-2/5 h-full">
            <img
              src={selectedPost?.image}
              alt="post_img"
              className="w-full h-full object-cover rounded-l-lg"
            />
          </div>
          {/* CHANGE 2: Changed from w-1/2 to w-3/5 (60% width) */}
          <div className="w-3/5 flex flex-col">
            <div className="flex items-center justify-between p-2">
              <div className="flex gap-3 items-center">
               <Avatar>
                <AvatarImage src={selectedPost?.author?.profilePicture} />
                <AvatarFallback>CN</AvatarFallback>
               </Avatar>
                <div>
                  <span className="font-semibold text-xs">{selectedPost?.author?.username}</span>
                  {/* <span className="text-gray-600 text-sm">Bio here...</span> */}
                </div>
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <MoreHorizontal className='cursor-pointer' />
                </DialogTrigger>
                <DialogContent className="flex flex-col items-center text-sm text-center">
                  <div className='curser-pointer w-full text-[#ED4956] font-bold'>
                    Unfollow
                  </div>
                  <div className='curser-pointer w-full text-[#ED4956] font-bold'>
                    Add to favorite
                  </div>
                </DialogContent>
              </Dialog>
            </div>
            <hr />
            <div className='flex-1 overflow-y-auto p-4'>
              {
                comment.map((comment)=> <Comment key={comment._id} comment={comment} />)
              }
            </div>
            <div className='p-2 border-t'>
              <div className='flex items-center gap-2'>
                <input type="text" value={text} onChange={changeEventHandler} placeholder='Add a comment...' className=' w-full text-sm outline-none border border-gray-300 p-2 rounded' />
              <Button disabled={!text.trim()} onClick={sendMessageHandler} variant='outline'>Send</Button>
              </div>

            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default CommentDialog;