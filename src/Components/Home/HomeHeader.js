import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { useEffect, useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { NoAddressModal } from '../Modals';
import { METRICS, COLORS } from '../../Config/AppStyling';
import { CONSTANTS } from '../../Config/Constants';
import { t } from 'i18next';
import { i18nKey } from '../../i18n/locales/keys';
import { useToggleLng } from '../Hooks/useToggleLng';
import { addressRequest } from '../../Redux/Slices/addressSlice';

const HomeHeader = ({ isGuest }) => {
  const dispatch = useDispatch();
  const toggleLng = useToggleLng();
  const navigation = useNavigation();
  const { addresses, selectedAddressId } = useSelector(state => state.address);
  //console.log('Addresses: ', addresses);
  const currentAddress = addresses.find(item => item.id === selectedAddressId);
  const [visible, setVisible] = useState(false);
  const modalShow = addresses.length === 0;

  useEffect(() => {
    if (!isGuest && modalShow) {
      dispatch(addressRequest());
    }
  }, [dispatch, isGuest]);

  const onClose = () => {
    setVisible(false);
  };

  const onPress = () => {
    if (!isGuest) {
      navigation.navigate(CONSTANTS.NAV.MANAGE_ADDRESS);
    }
  };

  const onManage = () => {
    navigation.navigate(CONSTANTS.NAV.MANAGE_ADDRESS);
    setVisible(false);
  };

  useEffect(() => {
    if (!isGuest) {
      if (addresses.length === 0) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    }
  }, [addresses]);

  return (
    <View style={styles.headerContainer}>
      <View style={styles.profileRow}>
        <LinearGradient
          colors={[COLORS.GRADIENT_1, COLORS.GRADIENT_2, COLORS.GRADIENT_3]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.profileCircle}
        >
          <Text style={styles.logoText}>S</Text>
        </LinearGradient>

        {isGuest ? (
          <View style={styles.guestStyle}>
            <Text style={styles.addressText}>{t(i18nKey.GUEST.WELCOME)}</Text>
          </View>
        ) : (
          <View style={styles.addressContainer}>
            <Text style={styles.deliverText}>{t(i18nKey.TEXTS.DELIVERAT)}</Text>
            <TouchableOpacity
              style={styles.addressArrow}
              activeOpacity={0.8}
              onPress={onPress}
            >
              {currentAddress ? (
                <Text style={styles.addressText} numberOfLines={1}>
                  {currentAddress.house_number}, {currentAddress.address},{' '}
                  {currentAddress.landmark} {currentAddress.city}{' '}
                  {currentAddress.state} {currentAddress.country}{' '}
                  {currentAddress.zipCode}
                </Text>
              ) : (
                <Text style={styles.addressText}>
                  {t(i18nKey.TEXTS.NOADDRESS)}
                </Text>
              )}
              <Icon name="chevron-down" size={16} color={COLORS.ICON_BLACK} />
            </TouchableOpacity>
          </View>
        )}
      </View>

      <View style={styles.headerIcons}>
        <TouchableOpacity style={styles.iconBtn}>
          <Icon
            name="notifications-outline"
            size={METRICS.moderateScale(24)}
            color={COLORS.ICON_BLACK}
          />
          <View style={styles.notificationDot} />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.iconBtn, styles.spaceLeft]}>
          <Icon name="grid-outline" size={22} color={COLORS.ICON_BLACK} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.lngBtn} onPress={toggleLng}>
          <Icon
            name="language"
            size={METRICS.moderateScale(24)}
            color={COLORS.BLACK}
          />
        </TouchableOpacity>
      </View>
      {modalShow && (
        <NoAddressModal
          visible={visible}
          onClose={onClose}
          onManage={onManage}
        />
      )}
    </View>
  );
};

export default HomeHeader;

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: METRICS.verticalScale(15),
    marginBottom: METRICS.verticalScale(20),
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  profileCircle: {
    width: METRICS.scale(44),
    height: METRICS.scale(44),
    borderRadius: METRICS.scale(22),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: METRICS.scale(12),
  },
  logoText: {
    color: COLORS.WHITE,
    fontSize: METRICS.moderateScale(22),
    fontWeight: '800',
    fontStyle: 'italic',
  },
  addressContainer: {
    flex: 1,
  },
  deliverText: {
    fontSize: METRICS.moderateScale(12),
    color: COLORS.GRAY_600,
    fontWeight: '500',
  },
  addressArrow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: METRICS.verticalScale(2),
  },
  addressText: {
    fontSize: METRICS.moderateScale(14),
    fontWeight: '700',
    color: COLORS.TITLE,
    marginRight: METRICS.scale(4),
    maxWidth: '85%',
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBtn: {
    width: METRICS.scale(40),
    height: METRICS.scale(40),
    borderRadius: METRICS.scale(20),
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationDot: {
    position: 'absolute',
    top: METRICS.verticalScale(10),
    right: METRICS.scale(11),
    width: METRICS.scale(7),
    height: METRICS.scale(7),
    borderRadius: METRICS.scale(3.5),
    backgroundColor: COLORS.GOOGLE_ICON,
  },
  spaceLeft: {
    marginLeft: METRICS.scale(20),
  },
  guestStyle: {
    flex: 1,
  },
});
