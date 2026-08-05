import { call, put, takeEvery, all } from 'redux-saga/effects';
import {
  loginFailed,
  loginRequest,
  loginSuccess,
  signUpFailed,
  signUpRequest,
  signUpSuccess,
  forgotPassFailed,
  forgotPassSuccess,
  forgotPassRequest,
  sendOtpSuccess,
  sendOtpFailed,
  sendOtpRequest,
  getProfileSuccess,
  getProfileFailed,
  getProfileRequest,
  updateProfileSuccess,
  updateProfileFailed,
  updateProfileRequest,
} from '../Slices/authSlice';
import { apiService } from '../API/apis';
import { global } from '../../Helpers/Global';

const userLoginSaga = function* loginWorkerSaga({ payload }) {
  try {
    const response = yield call(apiService.login, payload);

    if (response && response.token) {
      global.userToken = response.token;
      console.log('Response from Auth Saga: ', response.token);
      console.log('User token: ', global.userToken);
      yield put(loginSuccess(response));
    } else {
      yield put(loginFailed(response));
    }
  } catch (error) {
    yield put(loginFailed({ message: error?.message }));
  }
};

const userSignUpSaga = function* signUpWorkerSaga({ payload }) {
  try {
    const response = yield call(apiService.signup, payload);

    if (response) {
      console.log('SignUp response: ', response);
      yield put(signUpSuccess(response));
    } else {
      yield put(signUpFailed(response));
    }
  } catch (error) {
    yield put(signUpFailed({ message: error?.message }));
  }
};

const sendOtpSaga = function* sendOtpWorkerSaga({ payload }) {
  try {
    const response = yield call(apiService.sendOtp, payload);
    if (response) {
      yield put(sendOtpSuccess(response));
    } else {
      yield put(sendOtpFailed(response));
    }
  } catch (error) {
    yield put(sendOtpFailed({ message: error?.message }));
  }
};

const forgotPasswordSaga = function* forgotPassWorkerSaga({ payload }) {
  try {
    const response = yield call(apiService.forgotpass, payload);
    if (response) {
      yield put(forgotPassSuccess(response));
    } else {
      yield put(forgotPassFailed(response));
    }
  } catch (error) {
    yield put(forgotPassFailed({ message: error?.message }));
  }
};

const getProfileSaga = function* getProfileWorkerSaga() {
  try {
    const response = yield call(apiService.fetchProfile);
    if (response) {
      yield put(getProfileSuccess(response?.user));
    } else {
      yield put(getProfileFailed(response));
    }
  } catch (error) {
    yield put(getProfileFailed({ message: error?.message }));
  }
};

const updateProfileSaga = function* updateProfileWorkerSaga({ payload }) {
  try {
    const response = yield call(apiService.updateProfile, payload);
    if (response) {
      yield put(updateProfileSuccess(response));
    } else {
      yield put(updateProfileFailed(response));
    }
  } catch (error) {
    yield put(updateProfileFailed({ message: error?.message }));
  }
};

export function* watchAuthSaga() {
  yield all([
    takeEvery(loginRequest.type, userLoginSaga),
    takeEvery(signUpRequest.type, userSignUpSaga),
    takeEvery(forgotPassRequest.type, forgotPasswordSaga),
    takeEvery(sendOtpRequest.type, sendOtpSaga),
    takeEvery(getProfileRequest.type, getProfileSaga),
    takeEvery(updateProfileRequest.type, updateProfileSaga),
  ]);
}
