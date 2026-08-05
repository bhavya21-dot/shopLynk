import { CONSTANTS } from '../../Config/Constants';
import { initialState } from '../Slices/authSlice';

const authReducer = {
  // --------------- Login ---------------

  loginRequest: state => {
    state.loginApiRes = {
      status: CONSTANTS.RESPONSESTATUS.NULL,
      response: null,
    };
  },
  loginSuccess: (state, action) => {
    state.loginApiRes = {
      status: CONSTANTS.RESPONSESTATUS.SUCCESS,
      response: action.payload,
    };

    if (action.payload.token) {
      (state.token = action.payload.token), (state.isGuest = false);
    }
    if (action.payload.user) {
      state.user = { ...state.user, ...action.payload.user };
    }
  },
  loginFailed: (state, action) => {
    state.loginApiRes = {
      status: CONSTANTS.RESPONSESTATUS.FAILED,
      response: action.payload,
    };
  },

  // --------------- SignUp ---------------
  signUpRequest: state => {
    state.signUpRes = { status: CONSTANTS.RESPONSESTATUS.NULL, response: null };
  },
  signUpSuccess: (state, action) => {
    state.signUpRes = {
      status: CONSTANTS.RESPONSESTATUS.SUCCESS,
      response: action.payload,
    };

    if (action.payload.token) {
      state.token = action.payload.token;
    }
    if (action.payload.user) {
      state.user = action.payload.user;
    }
  },
  signUpFailed: (state, action) => {
    state.signUpRes = {
      status: CONSTANTS.RESPONSESTATUS.FAILED,
      response: action.payload,
    };
  },

  // --------------- Send OTP ---------------

  sendOtpRequest: state => {
    state.sendOtpRes = {
      status: CONSTANTS.RESPONSESTATUS.NULL,
      response: null,
    };
  },
  sendOtpSuccess: (state, action) => {
    state.sendOtpRes = {
      status: CONSTANTS.RESPONSESTATUS.SUCCESS,
      response: action.payload,
    };
  },
  sendOtpFailed: (state, action) => {
    state.sendOtpRes = {
      status: CONSTANTS.RESPONSESTATUS.FAILED,
      response: action.payload,
    };
  },

  // --------------- Forgot Password ---------------

  forgotPassRequest: state => {
    state.forgotPassRes = {
      status: CONSTANTS.RESPONSESTATUS.NULL,
      response: null,
    };
  },
  forgotPassSuccess: (state, action) => {
    state.forgotPassRes = {
      status: CONSTANTS.RESPONSESTATUS.SUCCESS,
      response: action.payload,
    };
  },
  forgotPassFailed: (state, action) => {
    state.forgotPassRes = {
      status: CONSTANTS.RESPONSESTATUS.FAILED,
      response: action.payload,
    };
  },

  // --------------- Get Profile Details ---------------

  getProfileRequest: state => {
    state.profileRes = {
      status: CONSTANTS.RESPONSESTATUS.NULL,
      response: null,
    };
  },
  getProfileSuccess: (state, action) => {
    state.profileRes = {
      status: CONSTANTS.RESPONSESTATUS.SUCCESS,
      response: action.payload,
    };
    if (action.payload?.user) {
      state.user = { ...state.user, ...action.payload };
    }
  },
  getProfileFailed: (state, action) => {
    state.profileRes = {
      status: CONSTANTS.RESPONSESTATUS.FAILED,
      response: action.payload,
    };
  },

  // --------------- Update Profile ---------------

  updateProfileRequest: state => {
    state.updateProfileRes = {
      status: CONSTANTS.RESPONSESTATUS.NULL,
      response: null,
    };
  },
  updateProfileSuccess: (state, action) => {
    state.updateProfileRes = {
      status: CONSTANTS.RESPONSESTATUS.SUCCESS,
      response: action.payload,
    };
  },
  updateProfileFailed: (state, action) => {
    state.updateProfileRes = {
      status: CONSTANTS.RESPONSESTATUS.FAILED,
      response: action.payload,
    };
  },
  resetProfileState: state => {
    state.updateProfileRes = null;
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
