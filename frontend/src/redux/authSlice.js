import { createSlice } from "@reduxjs/toolkit"

const authSlice = createSlice({
  name: 'auth',
  
  initialState: {
    user: null, 
    suggestedUsers: [],
    userProfile: null,
    selectedUser: null,
  },
  
  reducers: {
    // Set logged in user
    setAuthUser: (state, action) => {
      state.user = action.payload;
    },
    
    // Set suggested users list
    setSuggestedUsers: (state, action) => {
      state.suggestedUsers = action.payload;
    },
    
    // Set profile page user
    setUserProfile: (state, action) => {
      state.userProfile = action.payload;
    },
    
    // Set selected chat user
    setSelectedUser: (state, action) => {
      state.selectedUser = action.payload;
    }
  }
});

export const { 
  setAuthUser, 
  setSuggestedUsers, 
  setUserProfile, 
  setSelectedUser 
} = authSlice.actions;

export default authSlice.reducer;