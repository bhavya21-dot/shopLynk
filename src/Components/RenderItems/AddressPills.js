import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import React, { memo, useRef } from 'react';
import { COLORS, METRICS } from '../../Config/AppStyling';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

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
          <View
            style={[styles.cardContainer, isSelected && styles.selectedBorder]}
          >
            <TouchableOpacity
              style={styles.radioClickZone}
              onPress={() => handleSelectedAddress(item.id)}
              activeOpacity={0.7}
            >
              {isSelected ? (
                <LinearGradient
                  colors={[
                    COLORS.GRADIENT_1,
                    COLORS.GRADIENT_2,
                    COLORS.GRADIENT_3,
                  ]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.gradient}
                >
                  <Icon
                    name="check"
                    size={METRICS.moderateScale(22)}
                    color={COLORS.WHITE}
                    style={styles.checkmark}
                  />
                </LinearGradient>
              ) : (
                <View style={styles.emptyCircle}>
                  <Icon
                    name="check"
                    size={METRICS.moderateScale(22)}
                    color={COLORS.GRAY_800}
                    style={styles.checkmark}
                  />
                </View>
              )}
            </TouchableOpacity>
            <View style={styles.addressInfoWrapper}>
              <Text style={styles.nameText} numberOfLines={1}>
                {item.full_name}
              </Text>
              <Text style={styles.subText} numberOfLines={1}>
                {item.house_number}, {item.address}, {item.landmark}
              </Text>
              <Text style={styles.subText} numberOfLines={2}>
                {item.city}, {item.state}, {item.zipCode}, {item.country}
              </Text>
            </View>
            <View style={styles.actionButtonsColumn}>
              <LinearGradient
                colors={[
                  COLORS.GRADIENT_1,
                  COLORS.GRADIENT_2,
                  COLORS.GRADIENT_3,
                ]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.gradient}
              >
                <TouchableOpacity
                  style={styles.circleButton}
                  onPress={() => handleEditAddress(item)}
                  activeOpacity={0.7}
                >
                  <Icon
                    name="edit"
                    size={METRICS.moderateScale(20)}
                    color={COLORS.WHITE}
                  />
                </TouchableOpacity>
              </LinearGradient>
              <LinearGradient
                colors={[
                  COLORS.GRADIENT_1,
                  COLORS.GRADIENT_2,
                  COLORS.GRADIENT_3,
                ]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.gradient}
              >
                <TouchableOpacity
                  style={styles.circleButton}
                  onPress={opneMaps}
                  activeOpacity={0.7}
                >
                  <Icon
                    name="navigation"
                    size={METRICS.moderateScale(20)}
                    color={COLORS.WHITE}
                  />
                </TouchableOpacity>
              </LinearGradient>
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
    paddingVertical: METRICS.verticalScale(16),
    paddingHorizontal: METRICS.scale(8),
    width: METRICS.scale(METRICS.WIDTH - 24),
    marginBottom: METRICS.verticalScale(14),
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BLUE_50,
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
    fontSize: METRICS.moderateScale(16),
    fontWeight: '600',
    color: COLORS.ICON_BLACK,
    marginBottom: METRICS.verticalScale(4),
  },
  subText: {
    fontSize: METRICS.moderateScale(13),
    color: COLORS.BLUE_100,
    lineHeight: METRICS.verticalScale(18),
  },
  actionButtonsColumn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: METRICS.moderateScale(8),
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
});
