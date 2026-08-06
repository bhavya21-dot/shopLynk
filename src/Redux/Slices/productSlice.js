import { createSlice } from '@reduxjs/toolkit';
import { ProductReducer } from '../Reducers';
import { PRODUCT_REDUCER } from './SliceKey';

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
  name: PRODUCT_REDUCER,
  initialState,
  reducers: {
    ...ProductReducer,
  },
});

export const {
  updateForm,
  resetForm,
  getProductsRequest,
  getProductsSuccess,
  getProductsFailed,
  getSizeFailed,
  getSizeRequest,
  getSizeSuccess,
  addProductRequest,
  addProductFailed,
  addProductSuccess,
} = productSlice.actions;
const productReducer = productSlice.reducer;
export default productReducer;
