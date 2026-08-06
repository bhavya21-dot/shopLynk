import { call, put, takeEvery, all } from 'redux-saga/effects';
import {
  addProductFailed,
  addProductRequest,
  addProductSuccess,
  getProductsFailed,
  getProductsRequest,
  getProductsSuccess,
  getSizeFailed,
  getSizeRequest,
  getSizeSuccess,
} from '../Slices/productSlice';
import { apiService } from '../API/apis';

const getUserProductSaga = function* getUserProductWorkerSaga({ payload }) {
  try {
    const response = yield call(apiService.fetchUserProducts, payload);
    if (response) {
      yield put(getProductsSuccess(response));
    } else {
      yield put(getProductsFailed(response));
    }
  } catch (error) {
    yield put(getProductsFailed({ message: error?.message }));
  }
};

const getSizeSaga = function* getSizeWorkerSaga() {
  try {
    const response = yield call(apiService.fetchMasterDetails);
    if (response) {
      yield put(getSizeSuccess(response));
    } else {
      yield put(getSizeFailed(response));
    }
  } catch (error) {
    yield put(getSizeFailed({ message: error?.message }));
  }
};

const addProductSaga = function* addProductWorkerSaga({ payload }) {
  try {
    const response = yield call(apiService.addProduct, payload);
    if (response) {
      yield put(addProductSuccess(response));
    } else {
      yield put(addProductFailed(response));
    }
  } catch (error) {
    yield put(addProductFailed({ message: error?.message }));
  }
};

export function* watchProductSaga() {
  yield all([
    takeEvery(getProductsRequest.type, getUserProductSaga),
    takeEvery(getSizeRequest.type, getSizeSaga),
    takeEvery(addProductRequest.type, addProductSaga),
  ]);
}
