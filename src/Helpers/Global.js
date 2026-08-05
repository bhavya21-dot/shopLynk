import { StoreToken } from './storeToken';

export const global = {
  userToken: '' ?? StoreToken.getToken(),
  currentRouteName: '', //used for crashlytics flow
  previousRouteName: '', //used for crashlytics flow
  devicetoken: '12345',
  language: '',
};
console.log('Token in Global: ', global.userToken);
