import apiClient, { APIs } from '../Redux/API/apis';

export const apiService = {
  register: async formData => {
    try {
      const response = await apiClient.post(APIs.REGISTER, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : error;
    }
  },

  sendOTP: async (formData, token) => {
    try {
      const response = await apiClient.post(APIs.SEND_OTP, formData, {
        headers: {
          'x-access-token': token,
        },
      });
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : error;
    }
  },

  verifyOTP: async (formData, token) => {
    try {
      const response = await apiClient.post(APIs.VERIFY_OTP, formData, {
        headers: {
          'x-access-token': token,
        },
      });

      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : error;
    }
  },
  login: async formData => {
    try {
      const response = await apiClient.post(APIs.LOGIN, formData);
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : error;
    }
  },
  socialLogin: async formData => {
    try {
      const response = await apiClient.post(APIs.SOCIAL_LOGIN, formData);
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : error;
    }
  },
  forgotPasscode: async formData => {
    try {
      const response = await apiClient.post(APIs.FORGOT_PASSWORD, formData);
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : error;
    }
  },
  getProfileDetails: async token => {
    try {
      const response = await apiClient.get(APIs.GET_USER_DETAILS, {
        headers: {
          'x-access-token': token,
        },
      });
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : error;
    }
  },
  updateProfileDetails: async (formData, token) => {
    try {
      const response = await apiClient.put(APIs.GET_USER_DETAILS, formData, {
        headers: {
          'x-access-token': token,
        },
      });
      return response.data;
    } catch (error) {
      if (error.response) {
        throw {
          ...error.response.data,
          status: error.response.status,
        };
      }
      throw error;
    }
  },
  addProduct: async (formData, token) => {
    try {
      const response = await apiClient.post(APIs.ADD_PRODUCT, formData, {
        headers: {
          'x-access-token': token,
        },
      });
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : error;
    }
  },
  getUserAddress: async token => {
    try {
      const response = await apiClient.get(APIs.GET_ADDRESS, {
        headers: {
          'x-access-token': token,
        },
      });
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : error;
    }
  },
  addAddress: async (formData, token) => {
    try {
      const response = await apiClient.post(APIs.ADD_ADDRESS, formData, {
        headers: {
          'x-access-token': token,
        },
      });
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : error;
    }
  },
  editAddress: async (formData, token) => {
    try {
      const response = await apiClient.put(APIs.EDIT_ADDRESS, formData, {
        headers: {
          'x-access-token': token,
        },
      });
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : error;
    }
  },
  setAddressAsDefault: async (formData, token) => {
    try {
      const response = await apiClient.put(APIs.SET_ADDRESS_DEFAULT, formData, {
        headers: {
          'x-access-token': token,
        },
      });
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : error;
    }
  },
  deleteAddress: async (formData, token) => {
    try {
      const response = await apiClient.put(APIs.DELETE_ADDRESS, formData, {
        headers: {
          'x-access-token': token,
        },
      });
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : error;
    }
  },
  fetchCategories: async formData => {
    try {
      const response = await apiClient.post(APIs.FETCH_CATEGORIES, formData);
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : error;
    }
  },
  fetchMasterDetails: async () => {
    try {
      const response = await apiClient.get(APIs.GET_MASTER_DETAILS);
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : error;
    }
  },
  fetchSellerProducts: async (formData, token) => {
    try {
      const response = await apiClient.post(
        APIs.GET_SELLER_PRODUCTS,
        formData,
        {
          headers: {
            'x-access-token': token,
          },
        },
      );
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : error;
    }
  },
  fetchHomeProducts: async (formData, token) => {
    try {
      const response = await apiClient.post(APIs.GET_HOME_PRODUCTS, formData, {
        headers: {
          'x-access-token': token,
        },
      });
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : error;
    }
  },
  deleteUser: async token => {
    try {
      const response = await apiClient.delete(APIs.DELETE_USER, {
        headers: {
          'x-access-token': token,
        },
      });
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : error;
    }
  },
};
