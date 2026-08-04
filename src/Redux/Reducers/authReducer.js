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
  loginApiRes: { status: 'NULL', response: null },
};

const authReducer = {
  // --------------- Login ---------------

  loginRequest: state => {
    state.loginApiRes = { status: 'NULL', response: null };
  },
  loginSuccess: (state, action) => {
    state.loginApiRes = { status: 'SUCCESS', response: action.payload };

    if (action.payload.token) {
      (state.token = action.payload.token), (state.isGuest = false);
    }
    if (action.payload.user) {
      state.user = { ...state.user, ...action.payload.user };
    }
  },
  loginFailed: (state, action) => {
    state.loginApiRes = { status: 'FAILED', response: action.payload };
  },

  // --------------- SignUp ---------------
  signUpRequest: state => {
    state.signUpRes = { status: 'NULL', response: null };
  },
  signUpSuccess: (state, action) => {
    state.signUpRes = { status: 'SUCCESS', response: action.payload };

    if (action.payload.token) {
      state.token = action.payload.token;
    }
    if (action.payload.user) {
      state.user = action.payload.user;
    }
  },
  signUpFailed: (state, action) => {
    state.signUpRes = { status: 'FAILED', response: action.payload };
  },

  // --------------- Forgot Password ---------------

  forgotPassRequest: state => {
    state.forgotPassRes = { status: 'NULL', response: null };
  },
  forgotPassSuccess: (state, action) => {
    state.forgotPassRes = { status: 'SUCCESS', response: action.payload };
  },
  forgotPassFailed: (state, action) => {
    state.forgotPassRes = { status: 'FAILED', response: action.payload };
  },

  // --------------- Other Reducers ---------------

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
    state.user = {
      id: '',
      name: '',
      email: '',
      phone: '',
      gender: '',
      balance: '',
      dob: '',
      profile_picture: null,
    };
    (state.token = null), (state.error = null), (state.isGuest = false);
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
