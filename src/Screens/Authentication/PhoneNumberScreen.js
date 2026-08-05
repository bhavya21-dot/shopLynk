import { Alert, Keyboard, StyleSheet, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { withGradientBG } from '../../Components/HOC';
import { Header, FormInput, Button } from '../../Components/Common';
import { apiService, global } from '../../Helpers';
import { METRICS } from '../../Config/AppStyling';
import { goBack, navigate } from '../../Helpers/Navigation';
import { CONSTANTS } from '../../Config/Constants';
import { LoaderModal } from '../../Components/Modals';
import { useSelector, useDispatch } from 'react-redux';
import { sendOtpRequest, setAuthData } from '../../Redux/Slices/authSlice';
import { validatePhone } from '../../Helpers/Validator';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../i18n/locales/keys';

const PhoneNumberScreen = ({ route }) => {
  const dispatch = useDispatch();
  const { userToken } = route.params;
  const { user, sendOtpRes } = useSelector(state => state.auth);
  console.log('User data in Phone number: ', user);
  console.log('User token in Phone screen: ', userToken);
  global.userToken = userToken;
  const [countryCode, setCountryCode] = useState('+91');
  const [contactNumber, setContactNumber] = useState('');

  const [visible, setVisible] = useState(false);
  const [showError, setShowError] = useState(false);

  const handlePress = async () => {
    if (!contactNumber) {
      setShowError(true);
      return;
    }
    if (!userToken) {
      Alert.alert(
        'Session not found',
        'The user token is missing. Please restart the process',
      );
      return;
    }

    const phoneFormData = new FormData();
    phoneFormData.append('country_code', countryCode);
    phoneFormData.append('contact_number', contactNumber.trim());

    dispatch(sendOtpRequest(phoneFormData));
    dispatch(setAuthData({ phone: contactNumber }));
    navigate(CONSTANTS.NAV.OTP, {
      countryCode: countryCode.trim(),
      contactNumber: contactNumber.trim(),
      userToken: userToken,
      userData: user,
      from: 'phone',
    });
    setVisible(false);
  };

  useEffect(() => {
    if (!sendOtpRes) return;

    const { status, response } = sendOtpRes;

    if (status === CONSTANTS.RESPONSESTATUS.NULL) {
      setVisible(true);
    } else if (status === CONSTANTS.RESPONSESTATUS.FAILED) {
      Alert.alert('Error' || response.message, 'Failed to send OTP');
      setVisible(false);
      console.log('Error: ', response);
    }
  }, [sendOtpRes]);
  return (
    <>
      <Header
        title={CONSTANTS.TITLES.PHONE_NUMBER}
        subtitle={CONSTANTS.SUBTITLES.VERIFY_PHONE}
        styleForBottom={styles.bottom}
        back={goBack}
      />

      <View style={styles.padding}>
        <FormInput
          value={contactNumber}
          onChangeText={setContactNumber}
          label={CONSTANTS.LABELS.PHONE}
          placeholder={CONSTANTS.FORM_PLACEHOLDERS.PHONE}
          iconName="phone"
          keyboardType={CONSTANTS.KEYBOARD.PHONE}
          autoFocus={true}
          onSubmitEditing={() => Keyboard.dismiss()}
          showError={showError && !contactNumber}
          isPhone={true}
          countryCode={countryCode}
          onCountryChange={code => setCountryCode(code)}
        />

        <View style={styles.top}>
          <Button text={CONSTANTS.SEND} onPress={handlePress} />
        </View>
        <LoaderModal
          visible={visible}
          message={CONSTANTS.LOADER_MESSAGES.SEND_OTP}
        />
      </View>
    </>
  );
};

export default withGradientBG(PhoneNumberScreen);

const styles = StyleSheet.create({
  bottom: {
    marginBottom: METRICS.verticalScale(20),
  },
  padding: {
    paddingHorizontal: METRICS.scale(20),
  },
  top: {
    marginTop: METRICS.verticalScale(100),
  },
});
