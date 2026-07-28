import { Alert, Keyboard, StyleSheet, View } from 'react-native';
import React, { useState } from 'react';
import { withGradientBG } from '../../Components/HOC';
import { Header, FormInput, Button } from '../../Components/Common';
import { apiService } from '../../Helpers';
import { METRICS } from '../../Config/AppStyling';
import { goBack, navigate } from '../../Helpers/Navigation';
import { CONSTANTS } from '../../Config/Constants';
import { LoaderModal } from '../../Components/Modals';
import { useSelector, useDispatch } from 'react-redux';
import { setAuthData } from '../../Redux/Slices/authSlice';
import { validatePhone } from '../../Helpers/Validator';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../i18n/locales/keys';

const PhoneNumberScreen = ({ route }) => {
  const dispatch = useDispatch();
  const { userToken } = route.params;
  const { user } = useSelector(state => state.auth);
  console.log('User data in Phone number: ', user);
  console.log('User token in Phone screen: ', userToken);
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
      Alert.alert(t(i18nKey.ALERTS.SESSIONNOTFOUND), t(i18nKey.ALERTS.NOTOKEN));
      return;
    }

    const phoneFormData = new FormData();
    phoneFormData.append('country_code', countryCode);
    phoneFormData.append('contact_number', contactNumber.trim());

    try {
      setVisible(true);
      const response = await apiService.sendOTP(phoneFormData, userToken);
      //console.log('Response on Phone Number screen: ', response);
      dispatch(setAuthData({ phone: contactNumber }));
      navigate(CONSTANTS.NAV.OTP, {
        countryCode: countryCode.trim(),
        contactNumber: contactNumber.trim(),
        userToken: userToken,
        userData: user,
        from: 'phone',
      });
      setVisible(false);
      return response.data;
    } catch (error) {
      setVisible(false);
      Alert.alert(
        t(i18nKey.ALERTS.ERROR) || error.message,
        t(i18nKey.ALERTS.FAILOTP),
      );
      console.log('Error: ', error);
    }
  };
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
