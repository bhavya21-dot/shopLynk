import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { memo } from 'react';
import Icon from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS, METRICS } from '../../Config/AppStyling';
import { CONSTANTS } from '../../Config/Constants';
import { navigate } from '../../Helpers/Navigation';

const TABS = [
  { name: CONSTANTS.DASHBOARD, icon: 'home' },
  { name: CONSTANTS.NAV.CART, icon: 'compass-outline' },
  { name: CONSTANTS.NAV.PRODUCTS, icon: 'cube-outline' },
  { name: CONSTANTS.NAV.STORE, icon: 'bag-outline' },
  { name: CONSTANTS.NAV.PROFILE, icon: 'person' },
];
const FloatingBottomNavBar = ({ state, navigation }) => {
  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        {state.routes.map((route, index) => {
          const isSelected = state.index === index;
          const tabs = TABS[index];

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
                  <Icon
                    name={tabs.icon}
                    size={METRICS.moderateScale(22)}
                    color={COLORS.WHITE}
                  ></Icon>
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
              <Icon
                name={tabs.icon}
                size={METRICS.moderateScale(22)}
                color={COLORS.ICON_COLOR}
              />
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
    bottom: METRICS.verticalScale(30),
    left: METRICS.scale(16),
    right: METRICS.scale(16),
    alignItems: 'center',
  },
  container: {
    flexDirection: 'row',
    backgroundColor: 'transparent',
    borderRadius: METRICS.moderateScale(32),
    borderWidth: 1,
    borderColor: COLORS.FLOATING_CONTAINER_BORDER,
    paddingVertical: METRICS.verticalScale(8),
    paddingHorizontal: METRICS.scale(12),
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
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
    fontWeight: '600',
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
