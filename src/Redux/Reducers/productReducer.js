import { CONSTANTS } from '../../Config/Constants';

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

const productReducer = {
  // --------------- Seller Product List --------------

  getProductsRequest: state => {
    state.productRes = {
      status: CONSTANTS.RESPONSESTATUS.NULL,
      response: null,
    };
  },
  getProductsSuccess: (state, action) => {
    state.productRes = {
      status: CONSTANTS.RESPONSESTATUS.SUCCESS,
      response: action.payload,
    };
  },
  getProductsFailed: (state, action) => {
    state.productRes = {
      status: CONSTANTS.RESPONSESTATUS.FAILED,
      response: action.payload,
    };
  },

  // --------------- Size for Add Products --------------

  getSizeRequest: state => {
    state.sizeRes = { status: CONSTANTS.RESPONSESTATUS.NULL, response: null };
  },
  getSizeSuccess: (state, action) => {
    state.sizeRes = {
      status: CONSTANTS.RESPONSESTATUS.SUCCESS,
      response: action.payload,
    };
  },
  getSizeFailed: (state, action) => {
    state.sizeRes = {
      status: CONSTANTS.RESPONSESTATUS.FAILED,
      response: action.payload,
    };
  },

  addProductRequest: state => {
    state.addProductRes = {
      status: CONSTANTS.RESPONSESTATUS.NULL,
      response: null,
    };
  },
  addProductSuccess: (state, action) => {
    state.addProductRes = {
      status: CONSTANTS.RESPONSESTATUS.SUCCESS,
      response: action.payload,
    };
  },
  addProductFailed: (state, action) => {
    state.addProductRes = {
      status: CONSTANTS.RESPONSESTATUS.FAILED,
      response: action.payload,
    };
  },

  // --------------- Add Product Form Reducers --------------

  updateForm: (state, action) => {
    state.form = { ...state.form, ...action.payload };
  },
  resetForm: state => {
    state.form = initialState.form;
  },
};

export const ProductReducer = {
  ...productReducer,
};
