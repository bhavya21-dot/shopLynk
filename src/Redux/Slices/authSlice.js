import { createSlice } from '@reduxjs/toolkit';
import { AuthReducer } from '../Reducers/authReducer';
import { AUTH_REDUCER } from './SliceKey';
import { CONSTANTS } from '../../Config/Constants';

export const initialState = {
  user: {
    id: '',
    name: '',
    email: '',
    phone: '',
    gender: '',
    balance: '',
    birthdate: '',
    profile_picture: null,
    lng: 'en',
  },
  token: null,
  isGuest: false,
  error: null,
  loginApiRes: { status: CONSTANTS.RESPONSESTATUS.NULL, response: null },
};

const authSlice = createSlice({
  name: AUTH_REDUCER,
  initialState,
  reducers: {
    ...AuthReducer,
  },
});
export const {
  setAuthData,
  updateProfile,
  logout,
  setGuest,
  setLng,
  loginRequest,
  loginSuccess,
  loginFailed,
  signUpRequest,
  signUpSuccess,
  signUpFailed,
  forgotPassSuccess,
  forgotPassFailed,
  forgotPassRequest,
  sendOtpFailed,
  sendOtpRequest,
  sendOtpSuccess,
  getProfileFailed,
  getProfileRequest,
  getProfileSuccess,
  updateProfileFailed,
  updateProfileRequest,
  updateProfileSuccess,
  resetProfileState,
} = authSlice.actions;

const authReducer = authSlice.reducer;
export default authReducer;
