import { Alert, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import { withGradientBG } from '../../Components/HOC';
import { OtpStep } from './ForgotPassword';
import { apiService } from '../../Helpers';
import { useSelector } from 'react-redux';
import { CONSTANTS } from '../../Config/Constants';
import { goBack, navigate, replace } from '../../Helpers/Navigation';
import { LoaderModal } from '../../Components/Modals';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../i18n/locales/keys';

const OtpScreen = ({ route }) => {
  const { t } = useTranslation();
  const { countryCode, contactNumber, userToken, userData, from } =
    route.params;
  console.log('User Data in OTP : ', userData);
  console.log('User Token in OTP: ', userToken);
  const { token } = useSelector(state => state.auth);
  console.log('Token in OTP screen: ', token);
  const [visible, setVisible] = useState(false);

  const handleVerify = async otp => {
    if (!otp) {
      Alert.alert(
        t(i18nKey.ALERTS.FIELDEMPTY),
        t(i18nKey.ALERTS.OTPINCOMPLETE),
      );
      return;
    }

    const otpFormData = new FormData();

    otpFormData.append('country_code', countryCode);
    otpFormData.append('contact_number', contactNumber);
    otpFormData.append('otp_code', '0000');

    try {
      setVisible(true);
      if (userToken) {
        const response = await apiService.verifyOTP(
          otpFormData,
          userToken ? userToken : token,
        );
        console.log('OTP response: ', response);
      }
      if (from === 'phone' && !userToken) {
        try {
          const sendGoogleReq = async () => {
            const formData = new FormData();

            formData.append('name', userData?.name);
            formData.append('email', userData?.email);
            formData.append(
              'profile_picture',
              userData?.photo || userData?.profile_picture,
            );
            formData.append('social_id', userData?.id);
            formData.append('login_type', '3');

            const response = await apiService.socialLogin(formData);
            console.log('SignUp Response: ', response);
            navigate(CONSTANTS.NAV.MAIN);
            setVisible(false);
            return response;
          };
          sendGoogleReq();
        } catch (error) {
          setVisible(false);
          Alert.alert(
            t(i18nKey.ALERTS.FAILED),
            'Unable to register user socially',
          );
          console.log('Google Auth error: ', error.message);
          return;
        }
      } else {
        replace(CONSTANTS.NAV.MAIN);
      }
    } catch (error) {
      setVisible(false);
      Alert.alert(
        t(i18nKey.ALERTS.ERROR) || error.message,
        'Invalid code entered',
      );
      console.log('OTP error: ', error.message);
    }
  };
  return (
    <>
      <OtpStep back={goBack} onVerify={handleVerify} />
      <LoaderModal
        visible={visible}
        message={t(i18nKey.LOADERMSG.VERIFY_OTP)}
      />
    </>
  );
};

export default withGradientBG(OtpScreen);

const styles = StyleSheet.create({});
