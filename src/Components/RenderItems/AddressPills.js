import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import React, { memo, useRef } from 'react';
import { COLORS, METRICS, Typography } from '../../Config/AppStyling';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { app_icons, app_svgs } from '../../Config/Icons';

export const AddressPills = memo(
  ({
    item,
    selectedAddressId,
    handleSelectedAddress,
    handleEditAddress,
    handleDeleteAddress,
    opneMaps,
  }) => {
    const isSelected = item.id === selectedAddressId;
    const EditIcon = app_svgs.EDITADDRESS;
    const NavigateIcon = app_svgs.NAVIGATEADDRESS;

    const scrollRef = useRef(null);
    return (
      <View style={styles.swipeContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          ref={scrollRef}
          bounces={true}
          contentContainerStyle={{
            width: METRICS.WIDTH + METRICS.BUTTON_WIDTH,
          }}
        >
          <View style={styles.cardContainer}>
            <TouchableOpacity
              style={styles.radioClickZone}
              onPress={() => handleSelectedAddress(item.id)}
              activeOpacity={0.7}
            >
              {isSelected ? (
                <Image source={app_icons.ADDRESSSELECT} resizeMode="contain" />
              ) : (
                <Image
                  source={app_icons.ADDRESSUNSELECT}
                  resizeMode="contain"
                />
              )}
            </TouchableOpacity>
            <View style={styles.addressInfoWrapper}>
              <Text style={styles.nameText} numberOfLines={1}>
                {item.full_name}
              </Text>
              <Text style={styles.subText}>
                {item.house_number}, {item.address}
              </Text>
              <Text style={styles.subText}>
                {item.landmark}, {item.city}, {item.state}, {item.zipCode},{' '}
                {item.country}
              </Text>
            </View>
            <View style={styles.actionButtonsColumn}>
              <TouchableOpacity
                style={styles.circleButton}
                onPress={() => handleEditAddress(item)}
                activeOpacity={0.7}
                hitSlop={styles.hitslop}
              >
                <EditIcon
                  width={METRICS.scale(30)}
                  height={METRICS.verticalScale(30)}
                />
                {/* <Image source={app_icons.ADDRESSEDIT} resizeMode="contain" /> */}
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.circleButton}
                onPress={opneMaps}
                activeOpacity={0.7}
                hitslop={styles.hitslop}
              >
                <NavigateIcon
                  width={METRICS.scale(28)}
                  height={METRICS.verticalScale(28)}
                />
                {/* <Image
                  source={app_icons.ADDRESSNAVIGATE}
                  resizeMode="contain"
                /> */}
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            style={styles.swipeDelete}
            activeOpacity={0.8}
            onPress={() => {
              scrollRef?.current?.scrollTo({ x: 0, animated: true });
              handleDeleteAddress(item.id);
            }}
          >
            <Icon name="delete" size={30} color={COLORS.RED} />
            {/* <Text style={styles.deleteSubLabel}>{CONSTANTS.DELETE}</Text> */}
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  },
);

const styles = StyleSheet.create({
  swipeContainer: {
    marginBottom: METRICS.verticalScale(4),
    alignItems: 'center',
    overflow: 'hidden',
  },
  container: {
    flex: 1,
  },
  list: {
    paddingHorizontal: METRICS.scale(1),
    paddingTop: METRICS.verticalScale(12),
    paddingBottom: METRICS.verticalScale(100),
  },
  cardContainer: {
    flexDirection: 'row',
    borderRadius: METRICS.moderateScale(20),
    paddingTop: METRICS.moderateScale(15),
    paddingBottom: METRICS.verticalScale(1),
    paddingHorizontal: METRICS.scale(8),
    width: METRICS.scale(METRICS.WIDTH - 24),
    marginBottom: METRICS.verticalScale(14),
    alignItems: 'center',
    shadowColor: COLORS.BLUE_50,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 1,
  },
  selectedBorder: {
    borderBottomWidth: 0.5,
  },
  radioClickZone: {
    paddingRight: METRICS.scale(12),
    justifyContent: 'center',
    alignItems: 'center',
  },
  addressInfoWrapper: {
    flex: 1,
    justifyContent: 'center',
    paddingRight: METRICS.scale(8),
  },
  nameText: {
    fontSize: Typography.fontSizes.fs15,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    color: COLORS.ICON_BLACK,
    marginBottom: METRICS.verticalScale(4),
  },
  subText: {
    fontSize: Typography.fontSizes.fs13,
    fontFamily: Typography.fontFamily.Primary.Medium,
    color: COLORS.TITLE,
    lineHeight: METRICS.verticalScale(18),
  },
  actionButtonsColumn: {
    position: 'absolute',
    right: 0,
    top: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: METRICS.moderateScale(6),
  },
  circleButton: {
    width: METRICS.scale(32),
    height: METRICS.verticalScale(32),
    borderRadius: METRICS.moderateScale(16),
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 0,
  },
  btnIconText: {
    color: COLORS.WHITE,
    fontSize: METRICS.moderateScale(14),
    fontWeight: 'bold',
  },
  swipeDelete: {
    width: METRICS.scale(METRICS.BUTTON_WIDTH),
    height: METRICS.verticalScale(80),
    borderRadius: METRICS.moderateScale(20),
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: METRICS.scale(4),
  },
  checkmark: {
    alignSelf: 'center',
  },
  gradient: {
    width: METRICS.scale(24),
    height: METRICS.verticalScale(24),
    borderRadius: METRICS.moderateScale(12),
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyCircle: {
    width: METRICS.scale(24),
    height: METRICS.verticalScale(24),
    borderRadius: METRICS.moderateScale(12),
    borderWidth: StyleSheet.hairlineWidth,
    backgroundColor: COLORS.GRAY_350,
  },
  deleteSubLabel: {
    fontWeight: '500',
    color: COLORS.TITLE,
  },
  hitslop: {
    right: 10,
    left: 10,
    top: 10,
    bottom: 10,
  },
});
