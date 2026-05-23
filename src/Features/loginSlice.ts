import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  user: any | null;
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {  
    loginSuccess: (state, action: PayloadAction<{ user: any }>) => {
      state.isAuthenticated = true;
      state.user = action.payload.user;
    },   
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
  },
});

export const {  loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;