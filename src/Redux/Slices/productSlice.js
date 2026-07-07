import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  form: {
    selectedCategory: '',
    selectedSubCategory: '',
    title: '',
    description: '',
    brand: '',
    style: '',
    occasion: '',
    careInstructions: '',
    condition: { id: '', label: '' },
    coverPhoto: null,
    photos: [],
    sellMethod: 'Buy Now',
    price: '',
    productType: 'Genuine',
    for: 'Men',
    size: '9',
    quantity: '',
    color: '',
    offer: { id: '0', label: 'Buy 1 Get 1' },
    outOfStock: true,
    cancelOrder: false,
    returnOrder: true,
    variety: [],
  },
};

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    updateForm: (state, action) => {
      state.form = { ...state.form, ...action.payload };
    },
    resetForm: state => {
      state.form = initialState.form;
    },
  },
});

export const { updateForm, resetForm } = productSlice.actions;
export default productSlice.reducer;
