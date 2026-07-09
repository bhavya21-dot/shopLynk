import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  KeyboardAvoidingView,
  Platform,
  Alert,
  PermissionsAndroid,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { withGradientBG } from '../../Components/HOC';
import { Header, FormInput, Button } from '../../Components/Common';
import MapView, { Marker, PROVIDER_DEFAULT } from 'react-native-maps';
import { METRICS, COLORS } from '../../Config/AppStyling';
import { addAddress, updateAddress } from '../../Redux/Slices/addressSlice';
import { useDispatch, useSelector } from 'react-redux';
import { apiService } from '../../Helpers';
import { CONSTANTS } from '../../Config/Constants';

const AddAddressScreen = ({ navigation, route }) => {
  const dispatch = useDispatch();
  const token = useSelector(state => state.auth.token);

  const isEditing = route.params?.isEditing || false;
  const existingAddress = route.params?.addressData || null;
  console.log('Existing Addresses: ', existingAddress);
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
  const [streetName, setstreetName] = useState(existingAddress?.address || '');
  const [landmark, setLandmark] = useState(existingAddress?.landmark || '');
  const [city, setCity] = useState(existingAddress?.city || '');
  const [state, setState] = useState(existingAddress?.state || '');
  const [country, setCountry] = useState(existingAddress?.country || '');
  const [zipCode, setZipCode] = useState(existingAddress?.zipCode || '');

  const handleBack = () => {
    navigation.goBack();
  };

  useEffect(() => {
    if (Platform.OS === 'android') {
      PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      );
    }
    if (route.params?.addressData) {
      const {
        id,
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
    // console.log(
    //   'Active coordinates upgraded: ',
    //   newRegion.latitude,
    //   newRegion.longitude,
    // );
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
      Alert.alert('Missing Info', 'Please fill in all mandatory fields.');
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
      if (isEditing) {
        const response = await apiService.editAddress(formData, token);
        if (response) {
          dispatch(
            updateAddress({
              id: existingAddress.id,
              name: fullname,
              houseNo: houseNumber,
              street: streetName,
              landmark: landmark,
              city: city,
              state: state,
              country: country,
              zipCode: zipCode,
              latitude: region.latitude,
              longitude: region.longitude,
            }),
          );
          Alert.alert('Updated', 'Your address has been updated');
          navigation.goBack();
        }
      } else {
        const response = await apiService.addAddress(formData, token);
        if (response) {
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
          Alert.alert('Added', 'Your address has been added');
          navigation.goBack();
        }
      }
    } catch (error) {
      console.log('Address Save Error:', error);
      Alert.alert(
        'Submission Failed',
        error?.message || 'Unable to store delivery address on your profile.',
      );
    }
  };
  return (
    <>
      <Header
        title={isEditing ? 'Edit Address' : 'Add Address'}
        back={handleBack}
        styleForBottom={{ marginBottom: 0 }}
      />
      <KeyboardAvoidingView
        style={styles.keynoard}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
          <View style={styles.mapContainer}>
            <MapView
              provider={PROVIDER_DEFAULT}
              style={styles.map}
              initialRegion={region}
              onRegionChangeComplete={handleRegionChange}
            >
              <Marker
                coordinate={{
                  latitude: region.latitude,
                  longitude: region.longitude,
                }}
                draggable
                onDragEnd={event =>
                  handleRegionChange({
                    ...region,
                    ...event.nativeEvent.coordinate,
                  })
                }
                title="Delivery Location"
                description="Drag pin to pinpoint the location"
              />
            </MapView>

            <View style={styles.coordinatesBar}>
              <Text style={styles.coordinateText}>
                Latitude:{' '}
                <Text style={styles.coordinateValue}>
                  {region.latitude.toFixed(5)}
                </Text>
              </Text>
              <Text style={styles.coordinateText}>
                Longitude:{' '}
                <Text style={styles.coordinateValue}>
                  {region.longitude.toFixed(5)}
                </Text>
              </Text>
            </View>
          </View>
          <View style={styles.formContainer}>
            <FormInput
              label="Full Name"
              value={fullname}
              onChangeText={setFullname}
              placeholder="Enter your full name"
            />
            <FormInput
              label="House No./Building No."
              value={houseNumber}
              onChangeText={sethouseNumber}
              placeholder="Enter your House/Plot No."
            />
            <FormInput
              label="Street Name"
              value={streetName}
              onChangeText={setstreetName}
              placeholder="Enter you street name"
            />
            <FormInput
              label="Landmark"
              value={landmark}
              onChangeText={setLandmark}
              placeholder="Enter the landmark"
            />
            <FormInput
              label="City"
              value={city}
              onChangeText={setCity}
              placeholder="Enter city name"
            />
            <FormInput
              label="State/Province/Region"
              value={state}
              onChangeText={setState}
              placeholder="Enter State/Province/Region"
            />
            <FormInput
              label="Country"
              value={country}
              onChangeText={setCountry}
              placeholder="Enter country name"
            />
            <FormInput
              label="Zip Code(Postal Code)"
              value={zipCode}
              onChangeText={setZipCode}
              placeholder="Enter you Postal Code"
            />
          </View>
        </ScrollView>
        <Button
          text={CONSTANTS.SUBMIT}
          style={styles.submitBtn}
          btnHeight={styles.height}
          onPress={handleSave}
        />
      </KeyboardAvoidingView>
    </>
  );
};

export default withGradientBG(AddAddressScreen);

const styles = StyleSheet.create({
  keynoard: {
    flex: 1,
  },
  scroll: {
    marginTop: METRICS.verticalScale(10),
  },
  mapContainer: {
    height: METRICS.MAP_CONTAINER,
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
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
    fontSize: METRICS.moderateScale(16),
    fontWeight: '500',
    color: '#6e7683',
  },
  coordinateValue: {
    color: COLORS.ICON_BLACK,
    fontWeight: '700',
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
    height: METRICS.verticalScale(80),
  },
});
