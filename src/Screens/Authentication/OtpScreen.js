import { Alert, StyleSheet } from 'react-native';
import React from 'react';
import { withGradientBG } from '../../Components/HOC';
import { OtpStep } from './ForgotPassword';
import { authService } from '../../Helpers';
import { useSelector, useDispatch } from 'react-redux';
import { updateProfile } from '../../Redux/Slices/authSlice';
import { CONSTANTS } from '../../Config/Constants';

const OtpScreen = ({ navigation, route }) => {
  const dispatch = useDispatch();
  const { countryCode, contactNumber, userToken, userData, from } =
    route.params;
  console.log('User Data: ', userData);
  console.log('User Token: ', userToken);
  const { token } = useSelector(state => state.auth);
  console.log('Token in OTP screen: ', token);
  const handleBack = () => {
    navigation.goBack();
  };

  const handleVerify = async otp => {
    if (!otp) {
      Alert.alert('Empty Field', 'Plase enter the OTP to register');
      return;
    }

    const otpFormData = new FormData();

    otpFormData.append('country_code', countryCode);
    otpFormData.append('contact_number', contactNumber);
    otpFormData.append('otp_code', '0000');

    try {
      const response = await authService.verifyOTP(
        otpFormData,
        userToken ? userToken : token,
      );
      console.log('OTP response: ', response);
      if (from === 'phone') {
        try {
          const sendGoogleReq = async () => {
            const formData = new FormData();

            formData.append('name', userData.name);
            formData.append('email', userData.email);
            formData.append('profile_picture', userData.photo);
            formData.append('social_id', userData.id);
            formData.append('login_type', '3');

            const response = await authService.socialLogin(formData);
            Alert.alert(
              'Success',
              'You have been registered socially using Google',
            );
            console.log('SignUp Response: ', response);
            return response;
          };
          sendGoogleReq();
        } catch (error) {
          Alert.alert('Failed', 'Unable to register user socially');
          console.log('Google Auth error: ', error.message);
          return;
        }
        Alert.alert('Congratulations', 'Account registered successfully', [
          {
            text: CONSTANTS.OK,
            onPress: () => {
              navigation.replace('Login');
            },
          },
        ]);
      } else {
        // dispatch(
        //   updateProfile({ display_profile: response?.user?.profile_picture }),
        // );
        Alert.alert('Updated', 'Your profile has been updated successfullt', [
          {
            text: CONSTANTS.DONE,
            onPress: () => {
              navigation.replace('Main');
            },
          },
        ]);
      }
    } catch (error) {
      Alert.alert('Error' || error.message, 'Invalid code entered');
      console.log('OTP error: ', error.message);
    }
  };
  return <OtpStep back={handleBack} onVerify={handleVerify} />;
};

export default withGradientBG(OtpScreen);

const styles = StyleSheet.create({});
