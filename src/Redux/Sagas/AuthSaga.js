import { call, put, takeEvery } from 'redux-saga/effects';
import {
  loginFailed,
  loginRequest,
  loginSuccess,
  signUpFailed,
  signUpRequest,
  signUpSuccess,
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
      yield put(signUpSuccess(response));
    } else {
      yield put(signUpFailed(response));
    }
  } catch (error) {
    yield put(signUpFailed({ message: error?.message }));
  }
};

export function* watchAuthSaga() {
  yield takeEvery(loginRequest.toString(), userLoginSaga);
}
