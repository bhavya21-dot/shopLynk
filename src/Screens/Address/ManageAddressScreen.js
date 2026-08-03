import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  View,
  Platform,
  Linking,
} from 'react-native';
import React, { useCallback, useState } from 'react';
import { withGradientBG } from '../../Components/HOC';
import { Header, Button, LoadingIndicator } from '../../Components/Common';
import { AddressPills } from '../../Components/RenderItems';
import { useSelector, useDispatch } from 'react-redux';
import {
  deleteAddress,
  selectDefaultAddress,
} from '../../Redux/Slices/addressSlice';
import { apiService } from '../../Helpers';
import { COLORS, METRICS } from '../../Config/AppStyling';
import { CONSTANTS } from '../../Config/Constants';
import { app_icons } from '../../Config/Icons';
import { goBack, navigate } from '../../Helpers/Navigation';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../i18n/locales/keys';

const ManageAddressScreen = ({ navigation }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { addresses, selectedAddressId } = useSelector(state => state.address);
  const { isGuest } = useSelector(state => state.auth.isGuest);
  const currentAddress = useSelector(state =>
    state.address.addresses.find(addr => addr.id === selectedAddressId),
  );
  const { latitude, longitude } = currentAddress || 'none';
  //console.log('Coordinates: ', latitude, longitude);
  const token = useSelector(state => state.auth.token);
  const [loading, setLoading] = useState(false);

  const handleAdd = () => {
    navigate(CONSTANTS.NAV.ADD_ADDRESS);
  };

  const handleSelectedAddress = useCallback(
    async id => {
      try {
        const formData = new FormData();

        formData.append('address_id', id);
        const response = await apiService.setAddressAsDefault(formData, token);
        dispatch(selectDefaultAddress(id));
        return response.data;
      } catch (error) {
        Alert.alert(t(i18nKey.ALERTS.ERROR), t(i18nKey.ALERTS.UNABLE_ADDRESS));
        console.log('Error while setting address as default: ', error.message);
      }
    },
    [dispatch],
  );

  const handleEditAddress = item => {
    navigate(CONSTANTS.NAV.ADD_ADDRESS, {
      addressData: item,
      isEditing: true,
    });
  };

  const handleDeleteAddress = useCallback(
    id => {
      Alert.alert(
        t(i18nKey.ALERTS.DELETEADDRESS),
        t(i18nKey.ALERTS.SUREDELETE),
        [
          { text: t(i18nKey.BUTTONS.CANCEL), style: 'cancel' },
          {
            text: 'Remove',
            style: 'destructive',
            onPress: async () => {
              try {
                const formData = new FormData();
                formData.append('address_id', id);

                const response = await apiService.deleteAddress(
                  formData,
                  token,
                );
                if (response) {
                  dispatch(deleteAddress(selectedAddressId));
                  setLoading(true);
                  Alert.alert(
                    t(i18nKey.ALERTS.REMOVE),
                    t(i18nKey.ALERTS.REMOVED),
                  );
                  setLoading(false);
                }
              } catch (error) {
                Alert.alert(
                  'Delete Failed',
                  error?.message || 'Unable to remove this address.',
                );
                setLoading(false);
              }
            },
          },
        ],
      );
    },
    [dispatch],
  );

  const navigateToMaps = () => {
    //console.log('Navigating to maps');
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

  const renderItem = useCallback(
    ({ item }) => {
      return (
        <AddressPills
          item={item}
          selectedAddressId={selectedAddressId}
          handleDeleteAddress={handleDeleteAddress}
          handleSelectedAddress={handleSelectedAddress}
          handleEditAddress={handleEditAddress}
          opneMaps={navigateToMaps}
        />
      );
    },
    [
      selectedAddressId,
      handleDeleteAddress,
      handleSelectedAddress,
      handleEditAddress,
    ],
  );
  return (
    <>
      <Header
        title={t(i18nKey.HEADER.MANAGEADDRESS)}
        styleForBottom={{ marginBottom: 0 }}
        back={goBack}
      />
      {loading ? (
        <LoadingIndicator />
      ) : isGuest ? (
        <View style={styles.body}>
          <Image
            source={app_icons.EMPTYHOME}
            resizeMode="cover"
            style={styles.emptyImage}
          />
          <Text style={styles.placeholderText}>
            {t(i18nKey.GUEST.PLACEHOLDER3)}{' '}
            <Text
              style={[
                styles.placeholderText,
                { color: 'blue', textDecorationLine: 'underline' },
              ]}
              onPress={handleLogin}
            >
              {t(i18nKey.GUEST.ADDACC)}
            </Text>{' '}
            {t(i18nKey.GUEST.USEAPP)}
          </Text>
        </View>
      ) : (
        <>
          <FlatList
            data={addresses}
            keyExtractor={item => item.id}
            renderItem={renderItem}
            contentContainerStyle={styles.list}
            ItemSeparatorComponent={() => <View style={styles.divider} />}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>
                  {t(i18nKey.TEXTS.NOMANAGEADDRESS)}
                </Text>
              </View>
            }
          />

          <View style={styles.paddingScale}>
            <Button text={t(i18nKey.HEADER.ADDADDRESS)} onPress={handleAdd} />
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
  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: METRICS.scale(40),
    marginTop: METRICS.verticalScale(60),
  },
  emptyImage: {
    //TODO: Implement flexbox layout instead of hardcoded pixels
    width: METRICS.scale(330),
    height: METRICS.verticalScale(300),
  },
  placeholderText: {
    fontSize: METRICS.moderateScale(13),
    color: COLORS.PLACEHOLDER,
    textAlign: 'center',
    lineHeight: METRICS.verticalScale(18),
    marginTop: METRICS.verticalScale(14),
  },
  divider: {
    borderBottomWidth: 3,
    borderBottomColor: COLORS.BLUE_OPAC,
  },
});
