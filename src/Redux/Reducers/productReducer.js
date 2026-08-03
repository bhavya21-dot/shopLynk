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
    for: 'Unisex',
    size: '9',
    quantity: '',
    color: '',
    offer: { id: '', label: '' },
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
  resetForm: () => {
    return initialState;
  },
};

export const ProductReducer = {
  ...productReducer,
};
