import { CONSTANTS } from '../../Config/Constants';

const initialState = {
  addresses: [
    // id: '1',
    // name: 'Peter Holland',
    // houseNo: '200',
    // street: 'Newbridge Court',
    // landmark: 'San Andreas',
    // city: 'San Francisco',
    // state: 'North California',
    // country: 'United States Of America',
    // zipCode: '94108',
    // latitude: 21.20105,
    // longitude: 72.776,
  ],
  selectedAddressId: null,
};

const addressReducer = {
  // -------------- Fetch User Address --------------
  addressRequest: state => {
    state.addressRes = {
      status: CONSTANTS.RESPONSESTATUS.NULL,
      response: null,
    };
  },
  addressSuccess: (state, action) => {
    state.addressRes = {
      status: CONSTANTS.RESPONSESTATUS.SUCCESS,
      response: action.payload,
    };
    const list = Array.isArray(action.payload?.response)
      ? action.payload.response
      : action.payload?.response?.user_address || [];

    state.addresses = list;

    const defaultAddr = list.find(item => item.is_default === '1');
    state.selectedAddressId = defaultAddr?.id;
  },
  addressFailed: (state, action) => {
    state.addressRes = {
      status: CONSTANTS.RESPONSESTATUS.FAILED,
      response: action.payload,
    };
  },

  // -------------- Set Default Address --------------

  setDeafultRequest: state => {
    state.defaultAddRes = {
      status: CONSTANTS.RESPONSESTATUS.NULL,
      response: null,
    };
  },
  setDefaultSuccess: (state, action) => {
    state.defaultAddRes = {
      status: CONSTANTS.RESPONSESTATUS.SUCCESS,
      response: action.payload,
    };
    state.selectedAddressId = action.payload;
  },
  setDefaultFailed: (state, action) => {
    state.defaultAddRes = {
      status: CONSTANTS.RESPONSESTATUS.FAILED,
      response: action.payload,
    };
  },

  // --------------- Add Address ---------------

  addAddressRequest: state => {
    state.addAddressRes = {
      status: CONSTANTS.RESPONSESTATUS.NULL,
      response: null,
    };
  },
  addAddressSuccess: (state, action) => {
    state.addAddressRes = {
      status: CONSTANTS.RESPONSESTATUS.SUCCESS,
      response: action.payload,
    };
    state.addresses.push(action.payload);
  },
  addAddressFailed: (state, action) => {
    state.addAddressRes = {
      status: CONSTANTS.RESPONSESTATUS.FAILED,
      response: action.payload,
    };
  },

  // --------------- Delete Address ---------------

  deleteAddressRequest: state => {
    state.deleteAddRes = {
      status: CONSTANTS.RESPONSESTATUS.NULL,
      response: null,
    };
  },
  deleAddressSuccess: (state, action) => {
    state.deleteAddRes = {
      status: CONSTANTS.RESPONSESTATUS.SUCCESS,
      response: action.payload,
    };
    state.addresses = state.addresses.filter(
      item => item.id !== action.payload,
    );
    if (state.selectedAddressId === action.payload) {
      state.selectedAddressId =
        state.addresses.length > 0 ? state.addresses[0].id : null;
    }
  },
  deleteAddressFailed: (state, action) => {
    state.deleteAddRes = {
      status: CONSTANTS.RESPONSESTATUS.FAILED,
      response: action.payload,
    };
  },

  updateAddress: (state, action) => {
    const index = state.addresses.findIndex(
      item => item.id === action.payload.id,
    );
    if (index !== -1) {
      state.addresses[index] = {
        ...state.addresses[index],
        ...action.payload,
      };
    }
  },
  selectDefaultAddress: (state, action) => {
    state.selectedAddressId = action.payload;
  },
  setAddresses: (state, action) => {
    state.addresses = action.payload || [];
    if (!state.selectedAddressId && state.addresses.length > 0) {
      state.selectedAddressId = state.addresses[0].id;
    }
  },
};

export const AddressReducer = {
  ...addressReducer,
};
