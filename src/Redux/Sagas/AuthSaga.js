import { call, put, takeEvery } from 'redux-saga/effects';
import { loginFailed, loginRequest, loginSuccess } from '../Slices/authSlice';
import { apiService } from '../API/apis';
import { global } from '../../Helpers/Global';

function* loginWorkerSaga({ payload }) {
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
}

export function* watchAuthSaga() {
  yield takeEvery(loginRequest.toString(), loginWorkerSaga);
}
