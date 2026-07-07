import { createSlice } from '@reduxjs/toolkit';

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
  name: 'address',
  initialState,
  reducers: {
    addAddress: (state, action) => {
      state.addresses.push(action.payload);
      state.selectedAddressId = action.payload.id;
    },
    updateAddress: (state, action) => {
      const index = state.addresses.findIndex(
        item => item.id === action.payload.id,
      );
      if (index !== -1) {
        state.addresses[index] = {
          ...state.addresses[index],
          ...action.payload,
        };
      }
    },
    deleteAddress: (state, action) => {
      state.addresses = state.addresses.filter(
        item => item.id !== action.payload,
      );
      if (state.selectedAddressId === action.payload) {
        state.selectedAddressId =
          state.addresses.length > 0 ? state.addresses[0].id : null;
      }
    },
    selectDefaultAddress: (state, action) => {
      state.selectedAddressId = action.payload;
    },
    setAddresses: (state, action) => {
      state.addresses = action.payload || [];
      if (!state.selectedAddressId && state.addresses.length > 0) {
        state.selectedAddressId = state.addresses[0].id;
      }
    },
  },
});

export const {
  selectDefaultAddress,
  deleteAddress,
  updateAddress,
  addAddress,
  setAddresses,
} = addressSlice.actions;
export default addressSlice.reducer;
