import { Alert, Keyboard, StyleSheet, View } from 'react-native';
import React, { useState } from 'react';
import { withGradientBG } from '../../Components/HOC';
import { Header, FormInput, Button } from '../../Components/Common';
import { apiService } from '../../Helpers';
import { METRICS } from '../../Config/AppStyling';
import { goBack, navigate } from '../../Helpers/Navigation';
import { CONSTANTS } from '../../Config/Constants';
import { LoaderModal } from '../../Components/Modals';

const PhoneNumberScreen = ({ navigation, route }) => {
  const { userData, userToken } = route.params;
  console.log('User token: ', userToken);
  const [countryCode, setCountryCode] = useState('+91');
  const [contactNumber, setContactNumber] = useState('');

  const [visible, setVisible] = useState(false);

  const handlePress = async () => {
    if (!contactNumber) {
      Alert.alert('Error', 'Please enter your phone number');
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

    try {
      setVisible(true);
      const response = await apiService.sendOTP(phoneFormData, userToken);
      Alert.alert('OTP Sent');
      navigate(CONSTANTS.NAV.OTP, {
        countryCode: countryCode.trim(),
        contactNumber: contactNumber.trim(),
        userToken: userToken,
        userData: userData,
        from: 'phone',
      });
      setVisible(false);
      return response.data;
    } catch (error) {
      Alert.alert('Error' || error.message, 'Failed to send OTP');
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
          showError={!contactNumber}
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
