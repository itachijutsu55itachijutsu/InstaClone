import { createActionCreatorInvariantMiddleware, createSlice } from "@reduxjs/toolkit";
const rtnSice = createSlice({
  name: "realTimeNotification",
  initialState: {
    likeNotification: [],
  },
  reducers: {
    setLikeNotification: (state, action) => {
      if (action.payload.type == "like") {
        state.likeNotification.push(action.payload);
      } else if (action.payload.type == "dislike") {
        state.likeNotification =
          createActionCreatorInvariantMiddleware.likeNotification.filter(
            (item) => item.userId !== action.payload.userId
          );
      }
    },

    // NEW REDUCER FOR MESSAGE NOTIFICATION
    setMessageNotification: (state, action) => {
      state.messsageNotification.push(action.payload);
    },
    //CLEAR NOTIFICATIONS
    clearMessageNotification:(state) => {
      state.messsageNotification = [];
    }
  },
});

export const { setLikeNotification, setMessageNotification, clearMessageNotifications } = rtnSice.actions;
export default rtnSice.reducer;
