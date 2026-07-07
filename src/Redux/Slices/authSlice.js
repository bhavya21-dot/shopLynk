import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: {
    id: '',
    name: '',
    email: '',
    phone: '',
    gender: '',
    balance: '',
    dob: '',
    profile_picture: null,
  },
  token: null,
  isGuest: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuthData: (state, action) => {
      if (action.payload.token) {
        state.token = action.payload.token;
        state.isGuest = false;
      }
      if (action.payload.user) {
        state.user = { ...state.user, ...action.payload.user };
      }
    },
    updateProfile: (state, action) => {
      state.user = { ...state.user, ...action.payload };
    },
    logout: state => {
      state.user = {
        id: '',
        name: '',
        email: '',
        phone: '',
        gender: '',
        balance: '',
        dob: '',
      };
      (state.token = null), (state.error = null), (state.isGuest = false);
    },
    setGuest: state => {
      (state.isGuest = !state.isGuest),
        (state.user = initialState.user),
        (state.token = null);
    },
  },
});
export const { setAuthData, updateProfile, logout, setGuest } =
  authSlice.actions;
export default authSlice.reducer;
