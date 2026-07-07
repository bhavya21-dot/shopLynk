import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  View,
  Platform,
  Linking,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { withGradientBG } from '../../Components/HOC';
import { Header, Button, LoadingIndicator } from '../../Components/Common';
import { AddressPills } from '../../Components/RenderItems';
import { useSelector, useDispatch } from 'react-redux';
import {
  deleteAddress,
  selectDefaultAddress,
} from '../../Redux/Slices/addressSlice';
import { authService } from '../../Helpers';
import { METRICS, COLORS } from '../../Config/AppStyling';
import { CONSTANTS } from '../../Config/Constants';

const ManageAddressScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { addresses, selectedAddressId } = useSelector(state => state.address);
  const currentAddress = useSelector(state =>
    state.address.addresses.find(addr => addr.id === selectedAddressId),
  );
  const { latitude, longitude } = currentAddress || 'none';
  //console.log('Coordinates: ', latitude, longitude);
  const token = useSelector(state => state.auth.token);
  const [loading, setLoading] = useState(false);

  const handleBack = () => {
    navigation.goBack();
  };
  const handleAdd = () => {
    navigation.navigate('AddAddress');
  };

  const handleSelectedAddress = async id => {
    try {
      const formData = new FormData();

      formData.append('address_id', id);
      const response = await authService.setAddressAsDefault(formData, token);
      dispatch(selectDefaultAddress(id));
      return response.data;
    } catch (error) {
      Alert.alert('Failed', 'Unable to set the selected address as default');
      console.log('Error while setting address as default: ', error.message);
    }
  };

  const handleEditAddress = item => {
    navigation.navigate('AddAddress', { addressData: item, isEditing: true });
  };

  const handleDeleteAddress = id => {
    Alert.alert(
      'Delete Address',
      'Are you sure you want to remove this address?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            try {
              const formData = new FormData();
              formData.append('address_id', id);

              const response = await authService.deleteAddress(formData, token);
              if (response) {
                dispatch(deleteAddress(selectedAddressId));
                setLoading(true);
                Alert.alert('Removed', 'Address has been deleted');
                setLoading(false);
              }
            } catch (error) {
              Alert.alert(
                'Delete Failed',
                error?.message || 'Unable to remove this address.',
              );
            }
          },
        },
      ],
    );
  };

  const navigateToMaps = () => {
    console.log('Navigating to maps');
    if (Platform.OS === 'ios') {
      Linking.openURL(
        `http://maps.apple.com/maps?daddr=${latitude},${longitude}`,
      );
    } else {
      Linking.openURL(
        `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`,
      );
    }
  };
  return (
    <>
      <Header
        title="Manage Address"
        styleForBottom={{ marginBottom: 0 }}
        back={handleBack}
      />
      {loading ? (
        <LoadingIndicator size="large" />
      ) : (
        <>
          <FlatList
            data={addresses}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <AddressPills
                item={item}
                selectedAddressId={selectedAddressId}
                handleDeleteAddress={handleDeleteAddress}
                handleSelectedAddress={handleSelectedAddress}
                handleEditAddress={handleEditAddress}
                opneMaps={navigateToMaps}
              />
            )}
            contentContainerStyle={styles.list}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>
                  No registered delivery addresses found!
                </Text>
              </View>
            }
          />

          <View style={styles.paddingScale}>
            <Button text={CONSTANTS.ADD_ADDRESS} onPress={handleAdd} />
          </View>
        </>
      )}
    </>
  );
};

export default withGradientBG(ManageAddressScreen);

const styles = StyleSheet.create({
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    textAlign: 'center',
    color: '#7e8494',
    fontSize: METRICS.moderateScale(14),
    marginBottom: METRICS.verticalScale(20),
  },
  list: {
    flexGrow: 1,
  },
  paddingScale: {
    paddingHorizontal: METRICS.scale(20),
  },
});
