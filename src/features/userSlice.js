import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  users: [], // Array of { username, email }
  currentUser: null, // { username, email } if logged in
  isLoggedIn: false,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    signup: (state, action) => {
      const { username, email } = action.payload;
      // Check if user already exists
      const existingUser = state.users.find(user => user.email === email || user.username === username);
      if (!existingUser) {
        state.users.push({ username, email });
      }
    },
    login: (state, action) => {
      const { username, email } = action.payload;
      const user = state.users.find(user => user.username === username && user.email === email);
      if (user) {
        state.currentUser = user;
        state.isLoggedIn = true;
      }
    },
    logout: (state) => {
      state.currentUser = null;
      state.isLoggedIn = false;
    },
  },
});

export const { signup, login, logout } = userSlice.actions;
export default userSlice.reducer;
