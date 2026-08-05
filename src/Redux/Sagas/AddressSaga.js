import { call, takeEvery, all, put } from 'redux-saga/effects';
import {
  addressRequest,
  addressFailed,
  addressSuccess,
  setAddresses,
  setDeafultRequest,
  setDefaultSuccess,
  setDefaultFailed,
  selectDefaultAddress,
  addAddressFailed,
  addAddressRequest,
  addAddressSuccess,
  deleAddressSuccess,
  deleteAddressFailed,
  deleteAddressRequest,
} from '../Slices/addressSlice';
import { apiService } from '../API/apis';

const fetchAddressSaga = function* userAddressWorkerSaga() {
  try {
    const response = yield call(apiService.fetchUserAddress);

    if (response) {
      yield put(addressSuccess(response?.user_address));
      yield put(setAddresses(response?.user_address));
    } else {
      yield put(addressFailed(response));
    }
  } catch (error) {
    yield put(addressFailed({ message: error?.message }));
  }
};

const setDafaultAddress = function* setDefaultAddressWorkerSaga({ payload }) {
  try {
    const response = yield call(apiService.setDefaultAddress, payload);

    if (response) {
      yield put(setDefaultSuccess(response));
    } else {
      yield put(setDefaultFailed(response));
    }
  } catch (error) {
    yield put(setDefaultFailed({ message: error?.message }));
  }
};

const addAddress = function* addAddressWorkerSaga({ payload }) {
  try {
    const response = yield call(apiService.addAddress, payload);

    if (response) {
      yield put(addAddressSuccess(response?.address));
    } else {
      yield put(addAddressFailed(response));
    }
  } catch (error) {
    yield put(addAddressFailed({ message: error?.message }));
  }
};

const deleteAddress = function* deleteAddressWorkerSaga({ payload }) {
  try {
    const response = yield call(apiService.deleteAddress, payload);

    if (response) {
      yield put(deleAddressSuccess(payload.address_id || payload));
    } else {
      yield put(deleteAddressFailed(response));
    }
  } catch (error) {
    yield put(deleteAddressFailed({ message: error?.message }));
  }
};

export function* watchAddressSaga() {
  yield all([
    takeEvery(addressRequest.type, fetchAddressSaga),
    takeEvery(setDeafultRequest.type, setDafaultAddress),
    takeEvery(addAddressRequest.type, addAddress),
    takeEvery(deleteAddressRequest.type, deleteAddress),
  ]);
}
