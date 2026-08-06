import { all } from 'redux-saga/effects';
import { watchAuthSaga } from './AuthSaga';
import { watchHomeSaga } from './HomeSaga';
import { watchAddressSaga } from './AddressSaga';
import { watchProductSaga } from './ProductSaga';

export default function* rootSaga() {
  yield all([
    watchAuthSaga(),
    watchHomeSaga(),
    watchAddressSaga(),
    watchProductSaga(),
  ]);
}
