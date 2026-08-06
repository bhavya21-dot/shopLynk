import { VARIABLES } from '../../Config/Variables';
import axios from 'axios';
import { global } from '../../Helpers/Global';
import { Platform } from 'react-native';
import { CONSTANTS } from '../../Config/Constants';

const BASE_URL_DEV = VARIABLES.BASE_URL;
const ACCESS_KEY = VARIABLES.ACCESS_KEY;
const SECRET_KEY = VARIABLES.SECRET_KEY;

export const apiClient = axios.create({
  baseURL: BASE_URL_DEV,
  timeout: 10000,
});

apiClient.interceptors.request.use(config => {
  const deviceType = Platform.OS === CONSTANTS.PLATFORMS.iOS ? '1' : '0';
  const userAgent = Platform.OS === CONSTANTS.PLATFORMS.iOS ? 'iOS' : 'android';

  config.headers['User-Agent'] = userAgent;
  config.headers['devicetype'] = deviceType;
  config.headers['devicetoken'] = '12345';
  config.headers['istestdata'] = '1';
  config.headers['language'] = 'en';

  if (config.authType === 'tokenOnly') {
    if (global.userToken) {
      config.headers['x-access-token'] = global.userToken;
    }
  } else if (config.authType === 'keysOnly') {
    config.headers['accesskey'] = ACCESS_KEY;
    config.headers['secretkey'] = SECRET_KEY;
  } else if (config.authType === 'none') {
    delete config.headers['accesskey'];
    delete config.headers['secretkey'];
    delete config.headers['x-access-toke'];
  }
  if (config.data instanceof FormData) {
    console.log('Form Data is being sent');

    config.data._parts.forEach(([key, value]) => {
      console.log(key, '=>', JSON.stringify(value));
    });
  }
  return config;
});

export const APIs = {
  REGISTER: `auth/register`,
  SOCIAL_LOGIN: `auth/socialLogin`,
  LOGIN: `auth/login`,
  FORGOT_PASSWORD: `auth/forgotPassword`,
  CHANGE_PASSWORD: `user/changePassword`,
  SEND_OTP: `verify/sendOtp`,
  VERIFY_OTP: `verify/verifyOTP`,
  GET_USER_DETAILS: `user/user`,
  ADD_PRODUCT: `product/add`,
  ADD_ADDRESS: `address/add`,
  GET_ADDRESS: `address/addresses`,
  SET_ADDRESS_DEFAULT: `address/defaultAddress`,
  EDIT_ADDRESS: `address/edit`,
  DELETE_ADDRESS: `address/delete`,
  FETCH_CATEGORIES: `master/masterCategories`,
  GET_MASTER_DETAILS: `master/details`,
  GET_SELLER_PRODUCTS: `product/sellerProductList`,
  GET_HOME_PRODUCTS: `product/homeProducts`,
  DELETE_USER: `user/deleteAccount`,
};

export const apiService = {
  login(params) {
    return apiClient
      .post(APIs.LOGIN, params, { authType: 'keysOnly' })
      .then(response => response?.data)
      .catch(error => {
        console.log('Error while logging in: ', error);
        throw error;
      });
  },
  signup(params) {
    return apiClient
      .post(APIs.REGISTER, params, { authType: 'keysOnly' })
      .then(response => response?.data)
      .catch(error => {
        console.log('Error while registering: ', error);
        throw error;
      });
  },
  sendOtp(params) {
    return apiClient
      .post(APIs.SEND_OTP, params, { authType: 'tokenOnly' })
      .then(response => response?.data)
      .catch(error => {
        console.log('Error while sending OTP: ', error);
        throw error;
      });
  },
  forgotpass(params) {
    return apiClient
      .post(APIs.FORGOT_PASSWORD, params, { authType: 'keysOnly' })
      .then(response => response?.data)
      .catch(error => {
        console.log('Error in forget password call: ', error);
        throw error;
      });
  },
  fetchHomeProducts(params) {
    return apiClient
      .post(APIs.GET_HOME_PRODUCTS, params, {
        authType: 'tokenOnly',
      })
      .then(response => response?.data)
      .catch(error => {
        console.log('Error fetching home products: ', error);
        throw error;
      });
  },
  fetchCategories(params) {
    return apiClient
      .post(APIs.FETCH_CATEGORIES, params, { authType: 'none' })
      .then(response => response?.data)
      .catch(error => {
        console.log('Error getting master categories: ', error);
        throw error;
      });
  },
  fetchUserAddress() {
    return apiClient
      .get(APIs.GET_ADDRESS, { authType: 'tokenOnly' })
      .then(response => response?.data)
      .catch(error => {
        console.log('Error getting user address: ', error);
        throw error;
      });
  },
  setDefaultAddress(params) {
    return apiClient
      .put(APIs.SET_ADDRESS_DEFAULT, params, { authType: 'tokenOnly' })
      .then(response => response?.data)
      .catch(error => {
        console.log('Error setting address as default: ', error);
        throw error;
      });
  },
  addAddress(params) {
    return apiClient
      .post(APIs.ADD_ADDRESS, params, { authType: 'tokenOnly' })
      .then(response => response?.data)
      .catch(error => {
        console.log('Error adding address: ', error);
        throw error;
      });
  },
  deleteAddress(params) {
    return apiClient
      .put(APIs.DELETE_ADDRESS, params, { authType: 'tokenOnly' })
      .then(response => response?.data)
      .catch(error => {
        console.log('Error deleteing address: ', error);
        throw error;
      });
  },
  fetchProfile() {
    return apiClient
      .get(APIs.GET_USER_DETAILS, { authType: 'tokenOnly' })
      .then(response => response?.data)
      .catch(error => {
        console.log('Error fetching profile: ', error);
        throw error;
      });
  },
  updateProfile(params) {
    return apiClient
      .put(APIs.GET_USER_DETAILS, params, { authType: 'tokenOnly' })
      .then(response => response?.data)
      .catch(error => {
        console.log('Error updating profile: ', error);
        throw error;
      });
  },
  fetchUserProducts(params) {
    return apiClient
      .post(APIs.GET_SELLER_PRODUCTS, params, { authType: 'tokenOnly' })
      .then(response => response?.data)
      .catch(error => {
        console.log('Error while fetching user products: ', error);
        throw error;
      });
  },
  fetchMasterDetails() {
    return apiClient
      .get(APIs.GET_MASTER_DETAILS, { authType: 'keysOnly' })
      .then(response => response?.data)
      .catch(error => {
        console.log('Error fetching master details in form: ', error);
        throw error;
      });
  },
  addProduct(params) {
    return apiClient
      .post(APIs.ADD_PRODUCT, { authType: 'tokenOnly' })
      .then(response => response?.data)
      .catch(error => {
        console.log('Error adding the user product: ', error);
        throw error;
      });
  },
};
