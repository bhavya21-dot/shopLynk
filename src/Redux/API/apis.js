import { VARIABLES } from '../../Config/Variables';
import axios from 'axios';
import { global } from '../../Helpers/Global';

const BASE_URL_DEV = VARIABLES.BASE_URL;
const ACCESS_KEY = VARIABLES.ACCESS_KEY;
const SECRET_KEY = VARIABLES.SECRET_KEY;

export const apiClient = axios.create({
  baseURL: BASE_URL_DEV,
  timeout: 15000,
  headers: {
    'User-Agent': 'iOS',
    devicetype: '1',
    devicetoken: '12345',
    istestdata: '1',
    language: 'en',
    accesskey: ACCESS_KEY,
    secretkey: SECRET_KEY,
  },
});

apiClient.interceptors.request.use(config => {
  if (global.userToken) {
    config.headers['x-access-token'] = global.userToken;
  }
  if (config.data instanceof FormData) {
    console.log('Form Data is being sent');

    config.data._parts.forEach(([key, value]) => {
      console.log(key, '=>', JSON.stringify(value));
    });
  }
  return config;
});

export const apiService = {
  login(params) {
    return apiClient.post(APIs.LOGIN, params).then(response => response?.data);
  },
};

export const APIs = {
  REGISTER: `${BASE_URL_DEV}auth/register`,
  SOCIAL_LOGIN: `${BASE_URL_DEV}auth/socialLogin`,
  LOGIN: `${BASE_URL_DEV}auth/login`,
  FORGOT_PASSWORD: `${BASE_URL_DEV}auth/forgotPassword`,
  CHANGE_PASSWORD: `${BASE_URL_DEV}user/changePassword`,
  SEND_OTP: `${BASE_URL_DEV}verify/sendOtp`,
  VERIFY_OTP: `${BASE_URL_DEV}verify/verifyOTP`,
  GET_USER_DETAILS: `${BASE_URL_DEV}user/user`,
  ADD_PRODUCT: `${BASE_URL_DEV}product/add`,
  ADD_ADDRESS: `${BASE_URL_DEV}address/add`,
  GET_ADDRESS: `${BASE_URL_DEV}address/addresses`,
  SET_ADDRESS_DEFAULT: `${BASE_URL_DEV}address/defaultAddress`,
  EDIT_ADDRESS: `${BASE_URL_DEV}address/edit`,
  DELETE_ADDRESS: `${BASE_URL_DEV}address/delete`,
  FETCH_CATEGORIES: `${BASE_URL_DEV}master/masterCategories`,
  GET_MASTER_DETAILS: `${BASE_URL_DEV}master/details`,
  GET_SELLER_PRODUCTS: `${BASE_URL_DEV}product/sellerProductList`,
  GET_HOME_PRODUCTS: `${BASE_URL_DEV}product/homeProducts`,
  DELETE_USER: `${BASE_URL_DEV}user/deleteAccount`,
};
