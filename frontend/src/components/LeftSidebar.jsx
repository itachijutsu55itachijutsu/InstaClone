import { Heart, Home, LogOut, MessageCircle, PlusSquare, Search, TrendingUp, Instagram } from "lucide-react";
import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setAuthUser } from "@/redux/authSlice";
import CreatePost from "./CreatePost";
import { setPosts, setSelectedPost } from "@/redux/postSlice";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Button } from "./ui/button";

function LeftSidebar() {
  const navigate = useNavigate();
  const { user } = useSelector((store) => store.auth);
  const { likeNotification,  messageNotification } = useSelector((store) => store.realTimeNotification);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);

  const sidebarItems = [
    { icon: <Home />, text: "Home" },
    { icon: <Search />, text: "Search" },
    { icon: <TrendingUp />, text: "Explore" },
    { icon: <MessageCircle />, text: "Messages" },
    { icon: <Heart />, text: "Notifications" },
    { icon: <PlusSquare />, text: "Create" },
    { icon: <Avatar className="w-7.5 h-7.5"><AvatarImage src={user?.profilePicture} /><AvatarFallback>CN</AvatarFallback></Avatar>, text: "Profile" },
    { icon: <LogOut />, text: "Logout" },
  ];

  const logoutHandler = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/v2/user/logout", { withCredentials: true });
      if (res.data.success) {
        dispatch(setAuthUser(null));
        dispatch(setSelectedPost(null));
        dispatch(setPosts([]));
        navigate("/login");
        toast.success(res.data.message);
      }
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  const sidebarHandler = (textType) => {
    if (textType === "Logout") logoutHandler();
    else if (textType === "Create") setOpen(true);
    else if (textType === "Profile") navigate(`/profile/${user?._id}`);
    else if (textType === "Home") navigate("/");
    else if (textType === "Messages") navigate("/chat");
  };

  return (
    <div className="sticky top-0 left-0 border-r border-gray-300 w-[200px] h-screen">
      <div className="flex flex-col">
        <div className="flex items-center gap-2 my-8 px-4 pl-7"><Instagram className="w-12 h-12" /></div>
        <div>
          {sidebarItems.map((item, index) => (
            <div onClick={() => sidebarHandler(item.text)} key={index} className="flex items-center gap-4 relative hover:bg-gray-100 cursor-pointer px-4 pl-7 py-3 my-3">
              <span className="text-xl">{item.icon}</span>
              <span>{item.text}</span>

               {/* ✅ MESSAGES NOTIFICATION BADGE */}
              {item.text === "Messages" && messageNotification.length > 0 && (
                <Button size="icon" className="rounded-full h-5 w-5 absolute bottom-6 left-6 bg-green-600 hover:bg-green-600">
                  {messageNotification.length}
                </Button>
              )}
               {/* ✅ MESSAGES NOTIFICATION BADGE */}
              {item.text === "Notifications" && likeNotification.length > 0 && (
                <Popover>
                  <PopoverTrigger asChild>
                    <Button size="icon" className="rounded-full h-5 w-5 absolute bottom-6 left-6 bg-red-600 hover:bg-red-600">{likeNotification.length}</Button>
                  </PopoverTrigger>
                  <PopoverContent side="!bottom" align="start" className="bg-white border border-gray-200 rounded-lg shadow-lg p-4 w-80 ml-4">
                    <div>
                      {likeNotification.length === 0 ? (
                        <p className="text-gray-500">No new notification</p>
                      ) : (
                        likeNotification.map((notification) => (
                          <div key={notification.userId} className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg mb-2 bg-gray-100">
                            <Avatar><AvatarImage src={notification.userDetails?.profilePicture} /><AvatarFallback>CN</AvatarFallback></Avatar>
                            <p className="text-sm"><span className="font-bold">{notification.userDetails?.username}</span> liked your post</p>
                          </div>
                        ))
                      )}
                    </div>
                  </PopoverContent>
                </Popover>
              )}
            </div>
          ))}
        </div>
      </div>
      <CreatePost open={open} setOpen={setOpen} />
    </div>
  );
}

export default LeftSidebar;