import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { memo } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS, METRICS, Typography } from '../../Config/AppStyling';
import { CONSTANTS } from '../../Config/Constants';
import { navigate } from '../../Helpers/Navigation';
import { app_svgs } from '../../Config/Icons';

const TABS = [
  {
    name: CONSTANTS.DASHBOARD,
    icon: app_svgs.HOMETABBLACK,
    activeIcon: app_svgs.HOMETABFILLED,
  },
  {
    name: CONSTANTS.NAV.CART,
    icon: app_svgs.CARTTABBLACK,
    activeIcon: app_svgs.CARTTABFILLED,
  },
  {
    name: CONSTANTS.NAV.PRODUCTS,
    icon: app_svgs.PRODUCTBLACK,
    activeIcon: app_svgs.PRODUCTTABFILLED,
  },
  {
    name: CONSTANTS.NAV.STORE,
    icon: app_svgs.STORETABBLACK,
    activeIcon: app_svgs.STORETABFILLED,
  },
  {
    name: CONSTANTS.NAV.PROFILE,
    icon: app_svgs.PROFILETABBLACK,
    activeIcon: app_svgs.PROFILETABFILLED,
  },
];
const FloatingBottomNavBar = ({ state, navigation }) => {
  const iconSize = METRICS.moderateScale(22);
  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        {state.routes.map((route, index) => {
          const isSelected = state.index === index;
          const tabs = TABS[index];
          const IconComponent = isSelected ? tabs?.activeIcon : tabs?.icon;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isSelected && !event.defaultPrevented) {
              navigate(route.name);
            }
          };
          if (isSelected) {
            return (
              <TouchableOpacity
                key={route.key}
                onPress={onPress}
                style={styles.activeTab}
              >
                <LinearGradient
                  style={styles.activePill}
                  colors={[
                    COLORS.GRADIENT_1,
                    COLORS.GRADIENT_2,
                    COLORS.GRADIENT_3,
                  ]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  {IconComponent && (
                    <IconComponent
                      width={iconSize}
                      height={iconSize}
                      //fill={COLORS.WHITE}
                      color={COLORS.WHITE}
                    />
                  )}
                  <Text style={styles.activePillText}>{tabs.name}</Text>
                </LinearGradient>
              </TouchableOpacity>
            );
          }
          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              style={styles.iconWrapper}
            >
              {IconComponent && (
                <IconComponent
                  width={iconSize}
                  height={iconSize}
                  //fill={COLORS.WHITE}
                  color={COLORS.WHITE}
                />
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default FloatingBottomNavBar;

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: METRICS.verticalScale(40),
    backgroundColor: COLORS.WHITE_OPACITY_10,
    left: METRICS.scale(16),
    right: METRICS.scale(16),
    alignItems: 'center',
    shadowColor: COLORS.SHADOW,
    shadowOpacity: 0.15,
    shadowRadius: 20,
    shadowOffset: { width: 2, height: 4 },
    borderColor: COLORS.WHITE_OPACITY_10,
    borderWidth: 1,
    borderRadius: METRICS.moderateScale(32),
  },
  container: {
    flexDirection: 'row',
    backgroundColor: COLORS.WHITE_OPACITY_10,
    borderRadius: METRICS.moderateScale(32),
    borderWidth: 1,
    borderColor: COLORS.WHITE,
    paddingVertical: METRICS.verticalScale(8),
    paddingHorizontal: METRICS.scale(12),
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    height: METRICS.verticalScale(55),
    elevation: 0,
    shadowColor: COLORS.SHADOW,
    shadowOpacity: 0.15,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
  },
  activePill: {
    flexDirection: 'row',
    width: METRICS.scale(140),
    height: METRICS.verticalScale(46),
    borderRadius: METRICS.moderateScale(23),
    alignItems: 'center',
    justifyContent: 'center',
  },
  activePillText: {
    fontSize: Typography.fontSizes.fs11,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    color: COLORS.WHITE,
    marginLeft: METRICS.scale(8),
  },
  iconWrapper: {
    padding: METRICS.moderateScale(10),
  },
  activeTab: {
    marginHorizontal: METRICS.scale(4),
  },
});
