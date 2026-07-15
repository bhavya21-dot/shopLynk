import { Alert, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import { withGradientBG } from '../../Components/HOC';
import { OtpStep } from './ForgotPassword';
import { apiService } from '../../Helpers';
import { useSelector, useDispatch } from 'react-redux';
import { CONSTANTS } from '../../Config/Constants';
import { goBack, replace } from '../../Helpers/Navigation';
import { LoaderModal } from '../../Components/Modals';

const OtpScreen = ({ route }) => {
  const { countryCode, contactNumber, userToken, userData, from } =
    route.params;
  console.log('User Data: ', userData);
  console.log('User Token: ', userToken);
  const { token } = useSelector(state => state.auth);
  console.log('Token in OTP screen: ', token);
  const [visible, setVisible] = useState(false);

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
      setVisible(true);
      const response = await apiService.verifyOTP(
        otpFormData,
        userToken ? userToken : token,
      );
      console.log('OTP response: ', response);
      if (from === 'phone') {
        try {
          const sendGoogleReq = async () => {
            const formData = new FormData();

            formData.append('name', userData?.name);
            formData.append('email', userData?.email);
            formData.append('profile_picture', userData?.photo);
            formData.append('social_id', userData?.id);
            formData.append('login_type', '3');

            const response = await apiService.socialLogin(formData);
            Alert.alert(
              'Success',
              'You have been registered socially using Google',
            );
            console.log('SignUp Response: ', response);
            setVisible(false);
            return response;
          };
          sendGoogleReq();
        } catch (error) {
          Alert.alert('Failed', 'Unable to register user socially');
          console.log('Google Auth error: ', error.message);
          return;
        }
      } else {
        Alert.alert('Congratulations', 'Account registered successfully', [
          {
            text: CONSTANTS.OK,
            onPress: () => {
              replace(CONSTANTS.NAV.MAIN);
            },
          },
        ]);
      }
    } catch (error) {
      Alert.alert('Error' || error.message, 'Invalid code entered');
      console.log('OTP error: ', error.message);
    }
  };
  return (
    <>
      <OtpStep back={goBack} onVerify={handleVerify} />
      <LoaderModal
        visible={visible}
        message={CONSTANTS.LOADER_MESSAGES.VERIFY_OTP}
      />
    </>
  );
};

export default withGradientBG(OtpScreen);

const styles = StyleSheet.create({});
