import {
  WEB_CLIENT_ID,
  iOS_CLIENT_ID,
  ANDROID_CLIENT_ID,
  BASE_URL,
  BASE_URL_PRODUCTION,
  UPLOAD_URI,
  HOME_URI,
  ACCESS_KEY,
  SECRET_KEY,
} from '@env';

let mode = 'develop'; // development || production

const develop = {
  BASE_URL: BASE_URL,
  IS_TEST_DATA: '1',
};

const production = {
  BASE_URL: BASE_URL_PRODUCTION,
  IS_TEST_DATA: '0',
};

let usedMode = mode == 'develop' ? develop : production;

export const VARIABLES = {
  WEB_CLIENT_ID,
  iOS_CLIENT_ID,
  ANDROID_CLIENT_ID,
  BASE_URL: usedMode.BASE_URL,
  UPLOAD_URI,
  HOME_URI,
  ACCESS_KEY,
  SECRET_KEY,
  is_testdata: usedMode.IS_TEST_DATA,
};
