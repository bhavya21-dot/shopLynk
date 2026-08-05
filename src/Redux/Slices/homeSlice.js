import { createSlice } from '@reduxjs/toolkit';
import { HomeReducer } from '../Reducers/homeReducer';
import { HOME_REDUCER } from './SliceKey';

const initialState = {
  homeRes: {
    status: 'IDLE',
    response: null,
  },
};

const homeSlice = createSlice({
  name: HOME_REDUCER,
  initialState,
  reducers: { ...HomeReducer },
});

export const {
  homeRequest,
  homeRequestFailed,
  homeRequestSuccess,
  categoryRequest,
  categoryRequestSuccess,
  categoryRequestFailed,
} = homeSlice.actions;

console.log(HOME_REDUCER);

const homeReducer = homeSlice.reducer;
export default homeReducer;
