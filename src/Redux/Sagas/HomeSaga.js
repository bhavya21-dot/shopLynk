import { call, put, takeEvery, all } from 'redux-saga/effects';
import {
  categoryRequest,
  categoryRequestFailed,
  categoryRequestSuccess,
  homeRequest,
  homeRequestFailed,
  homeRequestSuccess,
} from '../Slices/homeSlice';
import { apiService } from '../API/apis';
const homeProductSaga = function* homeProductWorkerSaga({ payload }) {
  try {
    const response = yield call(apiService.fetchHomeProducts, payload);
    if (response?.home) {
      yield put(
        homeRequestSuccess({
          trending_products: response.home.trending_products,
          newly_added: response.home.newlyAdded_products,
          user_post: response.home.post_user,
        }),
      );
    } else {
      yield put(homeRequestFailed(response));
    }
  } catch (error) {
    console.log('Catch Error in Home Saga:', error);
    yield put(homeRequestFailed({ message: error?.message }));
  }
};

const categorySaga = function* categoryWorkerSaga({ payload }) {
  try {
    const response = yield call(apiService.fetchCategories, payload);
    if (response) {
      yield put(categoryRequestSuccess(response?.Category));
    } else {
      yield put(categoryRequestFailed(response));
    }
  } catch (error) {
    yield put(categoryRequestFailed({ message: error?.message }));
  }
};

export function* watchHomeSaga() {
  yield all([
    takeEvery(homeRequest.type, homeProductSaga),
    takeEvery(categoryRequest.type, categorySaga),
  ]);
}
