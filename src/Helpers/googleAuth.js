import { Alert } from 'react-native';
import {
  GoogleSignin,
  statusCodes,
  isSuccessResponse,
  isErrorWithCode,
} from '@react-native-google-signin/google-signin';
import { VARIABLES } from '../Config/Variables';

GoogleSignin.configure({
  webClientId: VARIABLES.WEB_CLIENT_ID,
  iosClientId: VARIABLES.iOS_CLIENT_ID,
  offlineAccess: false,
});

export const googleAuth = async () => {
  try {
    await GoogleSignin.hasPlayServices();

    const response = await GoogleSignin.signIn();
    console.log('Google Response: ', response.data);

    if (isSuccessResponse(response)) {
      const { idToken, user } = response.data;
      console.log('Successfully Authenticated with Google!');
      console.log('User Info:', user);
      console.log('Google ID Token:', idToken);
      return response.data;
    }
  } catch (error) {
    if (isErrorWithCode(error)) {
      switch (error.code) {
        case statusCodes.SIGN_IN_CANCELLED:
          console.log('User cancelled sign in');
          break;
        case statusCodes.IN_PROGRESS:
          console.log('Authentication is in progress');
          break;
        case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
          Alert.alert('Error', 'Play Service not available');
          break;
        default:
          console.log('Google Sign-In error code: ', error.code, error.message);
          Alert.alert('Login Failed');
      }
    } else {
      console.log('Some error: ', error);
    }
  }
};
