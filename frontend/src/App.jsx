import { useEffect } from "react";
import "./App.css";
import Signup from "./components/signup";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "./components/login";
import MainLayout from "./components/MainLayout";
import Home from "./components/Home";
import Profile from "./components/profile";
import { EditProfile } from "./components/EditProfile";
import ChatPage from "./components/ChatPage";
import { io } from "socket.io-client";
import { useDispatch, useSelector } from "react-redux";
import { setOnlineUsers } from "./redux/chatSlice";
import { setSocket } from "./redux/socketSlice";
import { setLikeNotification, setMessageNotification } from "./redux/rtnSlice";
import ProtectedRoutes from "./components/ProtectedRoutes";

const browserRouter = createBrowserRouter([
  {
    path: "/",
    element: <ProtectedRoutes><MainLayout /></ProtectedRoutes>,
    children: [
      { path: "/", element:<ProtectedRoutes> <Home /></ProtectedRoutes> },
      { path: "/profile/:id", element: <ProtectedRoutes> <Profile /></ProtectedRoutes> },
      { path: "/chat", element: <ProtectedRoutes><ChatPage /></ProtectedRoutes> },
      { path: "/account/edit", element:<ProtectedRoutes><EditProfile /></ProtectedRoutes>  },
    ],
  },
  { path: "/login", element: <Login /> },
  { path: "/signup", element: <Signup /> },
]);

function App() {
  const { user } = useSelector((store) => store.auth);
  const { socket } = useSelector((store) => store.socketio);
  const dispatch = useDispatch();

  useEffect(() => {
    if (user) {
      const socketio = io("http://localhost:8000", {
        query: {
          userId: user?._id,
        },
        transports: ["websocket"],
      });

      console.log("🔌 Socket Connected:", socketio.id);
      dispatch(setSocket(socketio));

      socketio.on("getOnlineUsers", (onlineUsers) => {
        console.log("🟢 Online Users Received:", onlineUsers);
        dispatch(setOnlineUsers(onlineUsers));
      });

      socketio.on("notification", (notification) => {
        console.log("🔔 Notification Received:", notification);
        dispatch(setLikeNotification(notification));
      });

      socketio.on("messageNotification", (notification) => {
        console.log("📩 Message Notification Received:", notification);
        dispatch(setMessageNotification(notification));
      });

      return () => {
        socketio.close();
        dispatch(setSocket(null));
      };
    } else if (socket) {
      socket?.close();
      dispatch(setSocket(null));
    }
  }, [user, dispatch]);

  return (
    <>
      <RouterProvider router={browserRouter} />
    </>
  );
}

export default App;