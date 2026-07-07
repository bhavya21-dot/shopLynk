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
