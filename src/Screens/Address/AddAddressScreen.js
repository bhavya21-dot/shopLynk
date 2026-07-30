import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  KeyboardAvoidingView,
  Platform,
  Alert,
  PermissionsAndroid,
  Keyboard,
  Image,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { withGradientBG } from '../../Components/HOC';
import { Header, FormInput, Button } from '../../Components/Common';
import { LoaderModal, StatusModal } from '../../Components/Modals';
import MapView, { Marker, PROVIDER_DEFAULT } from 'react-native-maps';
import { METRICS, COLORS, Typography } from '../../Config/AppStyling';
import { addAddress, updateAddress } from '../../Redux/Slices/addressSlice';
import { useDispatch, useSelector } from 'react-redux';
import { apiService } from '../../Helpers';
import { CONSTANTS } from '../../Config/Constants';
import { goBack } from '../../Helpers/Navigation';
import { i18nKey } from '../../i18n/locales/keys';
import { useTranslation } from 'react-i18next';
import { app_icons } from '../../Config/Icons';

const AddAddressScreen = ({ route }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const token = useSelector(state => state.auth.token);

  const isEditing = route.params?.isEditing || false;
  const existingAddress = route.params?.addressData || null;
  //console.log('Existing Addresses: ', existingAddress);
  const [region, setRegion] = useState({
    latitude: 21.2010451584459,
    longitude: 72.77599662124814,
    latitudeDelta: 0.005,
    longitudeDelta: 0.005,
  });
  const [fullname, setFullname] = useState(existingAddress?.full_name || '');
  const [houseNumber, sethouseNumber] = useState(
    existingAddress?.house_number || '',
  );
  const houseRef = useRef(null);
  const [streetName, setstreetName] = useState(existingAddress?.address || '');
  const streetRef = useRef(null);
  const [landmark, setLandmark] = useState(existingAddress?.landmark || '');
  const landmarkRef = useRef(null);
  const [city, setCity] = useState(existingAddress?.city || '');
  const cityRef = useRef(null);
  const [state, setState] = useState(existingAddress?.state || '');
  const stateRef = useRef(null);
  const [country, setCountry] = useState(existingAddress?.country || '');
  const countryRef = useRef(null);
  const [zipCode, setZipCode] = useState(existingAddress?.zipCode || '');
  const zipRef = useRef(null);

  const [visible, setVisible] = useState(false);
  const [statusVisible, setStatusVisible] = useState(false);
  const [error, setError] = useState(false);
  const [message, setMessage] = useState(t(i18nKey.MODAL.EDIT_ADDRESS));
  const [showError, setShowError] = useState(false);

  useEffect(() => {
    if (Platform.OS === CONSTANTS.PLATFORMS.ANDROID) {
      PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      );
    }
    if (route.params?.addressData) {
      const {
        full_name,
        address,
        landmark,
        house_number,
        zipCode,
        country,
        city,
      } = route.params?.addressData;

      setFullname(full_name);
      setstreetName(address);
      setLandmark(landmark);
      sethouseNumber(house_number);
      setZipCode(zipCode);
      setCountry(country);
      setCity(city);
      setState(state);
    }
  }, [route.params?.addressData]);

  const handleRegionChange = newRegion => {
    setRegion(newRegion);
  };
  const handleSave = async () => {
    if (
      !fullname ||
      !houseNumber ||
      !streetName ||
      !city ||
      !zipCode ||
      !country
    ) {
      setShowError(true);
      return;
    }
    const formData = new FormData();

    formData.append('full_name', fullname);
    formData.append('latitude', region.latitude);
    formData.append('longitude', region.longitude);
    formData.append('house_number', houseNumber);
    formData.append('address', streetName);
    formData.append('landmark', landmark);
    formData.append('city', city);
    formData.append('state', state);
    formData.append('country', country);
    formData.append('zipcode', zipCode);

    if (isEditing) {
      formData.append('address_id', existingAddress.id);
    }

    try {
      setVisible(true);
      if (isEditing) {
        const response = await apiService.editAddress(formData, token);
        if (response) {
          dispatch(
            updateAddress({
              id: existingAddress.id,
              full_name: fullname,
              house_number: houseNumber,
              address: streetName,
              landmark: landmark,
              city: city,
              state: state,
              country: country,
              zipCode: zipCode,
              latitude: region.latitude,
              longitude: region.longitude,
            }),
          );
          setVisible(false);
          setTimeout(() => {
            setStatusVisible(true);
            goBack;
          }, 800);
        }
      } else {
        const response = await apiService.addAddress(formData, token);
        if (response) {
          setVisible(true);
          dispatch(
            addAddress({
              id: response.address.id,
              full_name: fullname,
              house_number: houseNumber,
              address: streetName,
              landmark: landmark,
              city: city,
              state: state,
              country: country,
              zipCode: zipCode,
              latitude: region.latitude,
              longitude: region.longitude,
            }),
          );
          setVisible(false);
          setTimeout(() => {
            setStatusVisible(true);
            goBack();
          }, 800);
        }
      }
    } catch (error) {
      setVisible(false);
      setError(true);
      setMessage(error?.message);
      console.log('Address Save Error:', error);
      Alert.alert(
        t(i18nKey.ALERTS.SUBMITFAILED),
        error?.message || 'Unable to store delivery address on your profile.',
      );
    }
  };
  return (
    <>
      <Header
        title={
          isEditing
            ? t(i18nKey.HEADER.EDITADDRESS)
            : t(i18nKey.HEADER.ADDADDRESS)
        }
        back={goBack}
        styleForBottom={{ marginBottom: 0 }}
      />
      <KeyboardAvoidingView
        style={styles.keynoard}
        behavior={
          Platform.OS === CONSTANTS.PLATFORMS.iOS
            ? CONSTANTS.PADDING
            : CONSTANTS.HEIGHT
        }
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.mapContainer}>
            <MapView
              provider={PROVIDER_DEFAULT}
              style={styles.map}
              initialRegion={region}
              onPress={event => {
                const { latitude, longitude } = event.nativeEvent.coordinate;
                handleRegionChange({ latitude, longitude });
              }}
            >
              <Marker
                coordinate={{
                  latitude: region.latitude,
                  longitude: region.longitude,
                }}
                title={t(i18nKey.HEADER.DELIVERYLOCATION)}
                description={CONSTANTS.DELIVERY_DESCRIPTION}
                image={app_icons.MAPPIN}
              >
                <Image source={app_icons.MAPPIN} resizeMode="contain" />
              </Marker>
            </MapView>

            <View style={styles.coordinatesBar}>
              <Text style={styles.coordinateText}>
                {CONSTANTS.LATITUDE}{' '}
                <Text style={styles.coordinateValue}>
                  {region.latitude.toFixed(5)}
                </Text>
              </Text>
              <Text style={styles.coordinateText}>
                {CONSTANTS.LONGITUDE}{' '}
                <Text style={styles.coordinateValue}>
                  {region.longitude.toFixed(5)}
                </Text>
              </Text>
            </View>
          </View>
          <View style={styles.formContainer}>
            <FormInput
              label={t(i18nKey.LABELS.FULL_NAME)}
              value={fullname}
              onChangeText={setFullname}
              placeholder={t(i18nKey.FORMPLACEHOLDERS.FULL_NAME)}
              onSubmitEditing={() => houseRef.current?.focus()}
              autoFocus={isEditing ? false : true}
              returnKeyType="next"
              showError={showError && !fullname}
            />
            <FormInput
              ref={houseRef}
              label={t(i18nKey.LABELS.HOUSE)}
              value={houseNumber}
              onChangeText={sethouseNumber}
              placeholder={t(i18nKey.FORMPLACEHOLDERS.HOUSE)}
              onSubmitEditing={() => streetRef.current?.focus()}
              returnKeyType="next"
              showError={showError && !houseNumber}
            />
            <FormInput
              ref={streetRef}
              label={t(i18nKey.LABELS.STREET)}
              value={streetName}
              onChangeText={setstreetName}
              placeholder={t(i18nKey.FORMPLACEHOLDERS.STREET)}
              onSubmitEditing={() => landmarkRef.current?.focus()}
              returnKeyType="next"
              showError={showError && !streetName}
            />
            <FormInput
              ref={landmarkRef}
              label={t(i18nKey.LABELS.LANDMARK)}
              value={landmark}
              onChangeText={setLandmark}
              placeholder={t(i18nKey.FORMPLACEHOLDERS.LANDMARK)}
              onSubmitEditing={() => cityRef.current?.focus()}
              returnKeyType="next"
              showError={showError && !landmark}
            />
            <FormInput
              ref={cityRef}
              label={t(i18nKey.LABELS.CITY)}
              value={city}
              onChangeText={setCity}
              placeholder={t(i18nKey.FORMPLACEHOLDERS.CITY)}
              onSubmitEditing={() => stateRef.current?.focus()}
              returnKeyType="next"
              showError={showError && !city}
            />
            <FormInput
              ref={stateRef}
              label={t(i18nKey.LABELS.STATE)}
              value={state}
              onChangeText={setState}
              placeholder={t(i18nKey.FORMPLACEHOLDERS.STATE)}
              onSubmitEditing={() => countryRef.current?.focus()}
              returnKeyType="next"
              showError={showError && !state}
            />
            <FormInput
              ref={countryRef}
              label={t(i18nKey.LABELS.COUNTRY)}
              value={country}
              onChangeText={setCountry}
              placeholder={t(i18nKey.FORMPLACEHOLDERS.COUNTRY)}
              onSubmitEditing={() => zipRef.current?.focus()}
              returnKeyType="next"
              showError={showError && !country}
            />
            <FormInput
              ref={zipRef}
              label={t(i18nKey.LABELS.ZIP)}
              value={zipCode}
              onChangeText={setZipCode}
              placeholder={t(i18nKey.FORMPLACEHOLDERS.ZIP)}
              onSubmitEditing={() => Keyboard.dismiss()}
              returnKeyType="done"
              showError={showError && !zipCode}
            />
          </View>
        </ScrollView>
        <LoaderModal
          visible={visible}
          message={
            isEditing
              ? t(i18nKey.LOADERMSG.EDIT_ADDRESS)
              : t(i18nKey.LOADERMSG.ADD_ADDRESS)
          }
        />
        <StatusModal
          isError={error}
          visible={statusVisible}
          onClose={() => setStatusVisible(false)}
          message={message}
        />
      </KeyboardAvoidingView>
      <Button
        text={t(i18nKey.BUTTONS.SUBMIT)}
        style={styles.submitBtn}
        btnHeight={styles.height}
        onPress={handleSave}
      />
    </>
  );
};

export default withGradientBG(AddAddressScreen);

const styles = StyleSheet.create({
  keynoard: {
    flex: 1,
  },
  scroll: {
    paddingTop: METRICS.verticalScale(10),
  },
  mapContainer: {
    height: METRICS.MAP_CONTAINER,
    width: '100%',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.RED_DARK_20,
    shadowColor: COLORS.SHADOW,
    shadowOpacity: 0.5,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 2,
  },
  map: {
    flex: 1,
  },
  coordinatesBar: {
    position: 'absolute',
    bottom: METRICS.verticalScale(10),
    left: 0,
    right: 0,
    backgroundColor: COLORS.WHITE,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: METRICS.scale(20),
    paddingVertical: METRICS.verticalScale(19),
    borderTopWidth: 1,
    borderColor: '#e8ecf2',
    shadowColor: COLORS.SHADOW,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  coordinateText: {
    fontSize: Typography.fontSizes.fs15,
    fontFamily: Typography.fontFamily.Primary.Regular,
  },
  coordinateValue: {
    fontSize: Typography.fontSizes.fs15,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
  },
  formContainer: {
    paddingVertical: METRICS.verticalScale(30),
    paddingHorizontal: METRICS.scale(20),
  },
  submitBtn: {
    borderRadius: 0,
    marginBottom: METRICS.verticalScale(-40),
    marginHorizontal: 0,
  },
  height: {
    height: METRICS.verticalScale(70),
  },
});
