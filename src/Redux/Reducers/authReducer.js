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
    lng: 'en',
  },
  token: null,
  isGuest: false,
  error: null,
};

const authReducer = {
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
    state.user = initialState.user;
    state.token = initialState.token;
    state.isGuest = initialState.isGuest;
    state.error = initialState.error;
  },
  setGuest: state => {
    (state.isGuest = !state.isGuest),
      (state.user = initialState.user),
      (state.token = null);
  },
  setLng: (state, action) => {
    state.lng = action.payload;
  },
};

export const AuthReducer = {
  ...authReducer,
};
