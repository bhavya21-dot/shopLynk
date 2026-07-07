import { Alert, StyleSheet, View } from 'react-native';
import React, { useState } from 'react';
import { withGradientBG } from '../../Components/HOC';
import { Header, FormInput, Button } from '../../Components/Common';
import { authService } from '../../Helpers';
import { METRICS } from '../../Config/AppStyling';
import { useSelector } from 'react-redux';
import { CONSTANTS } from '../../Config/Constants';

const PhoneNumberScreen = ({ navigation, route }) => {
  const { userData, userToken } = route.params;
  console.log('User token: ', userToken);
  const [countryCode, setCountryCode] = useState('+91');
  const [contactNumber, setContactNumber] = useState('');

  const handleBack = () => {
    navigation.goBack();
  };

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
      const response = await authService.sendOTP(phoneFormData, userToken);
      Alert.alert('OTP Sent');
      navigation.navigate('OTP', {
        countryCode: countryCode.trim(),
        contactNumber: contactNumber.trim(),
        userToken: userToken,
        userData: userData,
        from: 'phone',
      });
      return response.data;
    } catch (error) {
      Alert.alert('Error' || error.message, 'Failed to send OTP');
      console.log('Error: ', error);
    }
  };
  return (
    <>
      <Header
        title="Phone Number"
        subtitle="We will send you a verificaton code to verify your phone number"
        styleForBottom={styles.bottom}
        back={handleBack}
      />

      <View style={styles.padding}>
        <FormInput
          value={contactNumber}
          onChangeText={setContactNumber}
          label="Phone"
          placeholder="Enter your number"
          iconName="phone"
          keyboardType={CONSTANTS.KEYBOARD.PHONE}
        />

        <View style={styles.top}>
          <Button text={CONSTANTS.SEND} onPress={handlePress} />
        </View>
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
