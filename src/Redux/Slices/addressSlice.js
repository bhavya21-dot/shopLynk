import { createSlice } from '@reduxjs/toolkit';
import { AddressReducer } from '../Reducers';
import { ADDRESS_REDUCER } from './SliceKey';

const initialState = {
  addresses: [
    // id: '1',
    // name: 'Peter Holland',
    // houseNo: '200',
    // street: 'Newbridge Court',
    // landmark: 'San Andreas',
    // city: 'San Francisco',
    // state: 'North California',
    // country: 'United States Of America',
    // zipCode: '94108',
    // latitude: 21.20105,
    // longitude: 72.776,
  ],
  selectedAddressId: null,
};

const addressSlice = createSlice({
  name: ADDRESS_REDUCER,
  initialState,
  reducers: {
    ...AddressReducer,
  },
});

export const {
  selectDefaultAddress,
  updateAddress,
  setAddresses,
  addressFailed,
  addressRequest,
  addressSuccess,
  setDefaultFailed,
  setDeafultRequest,
  setDefaultSuccess,
  addAddressFailed,
  addAddressRequest,
  addAddressSuccess,
  deleAddressSuccess,
  deleteAddressFailed,
  deleteAddressRequest,
} = addressSlice.actions;
const addressReducer = addressSlice.reducer;
export default addressReducer;
