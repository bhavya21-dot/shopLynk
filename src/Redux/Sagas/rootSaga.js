import { all } from 'redux-saga/effects';
import { watchAuthSaga } from './AuthSaga';
import { watchHomeSaga } from './HomeSaga';

export default function* rootSaga() {
  yield all([watchAuthSaga(), watchHomeSaga()]);
}
