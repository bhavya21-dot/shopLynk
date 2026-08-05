import { CONSTANTS } from '../../Config/Constants';

const homeReducer = {
  homeRequest: state => {
    state.homeRes = { status: CONSTANTS.RESPONSESTATUS.NULL, response: null };
  },
  homeRequestSuccess: (state, action) => {
    state.homeRes = {
      status: CONSTANTS.RESPONSESTATUS.SUCCESS,
      response: action.payload,
    };
  },
  homeRequestFailed: (state, action) => {
    state.homeRes = {
      status: CONSTANTS.RESPONSESTATUS.FAILED,
      response: action.payload,
    };
  },
  categoryRequest: state => {
    state.categoryRes = {
      status: CONSTANTS.RESPONSESTATUS.NULL,
      response: null,
    };
  },
  categoryRequestSuccess: (state, action) => {
    state.categoryRes = {
      state: CONSTANTS.RESPONSESTATUS.SUCCESS,
      response: action.payload,
    };
  },
  categoryRequestFailed: (state, action) => {
    state.categoryRes = {
      state: CONSTANTS.RESPONSESTATUS.FAILED,
      response: action.payload,
    };
  },
};

export const HomeReducer = { ...homeReducer };
