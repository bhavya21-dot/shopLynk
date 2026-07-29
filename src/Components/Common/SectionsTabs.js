import React, { memo } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS, METRICS, Typography } from '../../Config/AppStyling';
import { CONSTANTS } from '../../Config/Constants';

const SectionsTabs = ({
  option1 = CONSTANTS.TITLES.FILTER,
  option2 = CONSTANTS.TITLES.SORT,
  activeTab,
  setActiveTab,
  filterCount = 0,
  sortCount = 0,
  icon = true,
}) => {
  return (
    <View style={styles.tabsContainer}>
      <TouchableOpacity
        style={[
          styles.tabButton,
          activeTab === option1 ? styles.activeTab : styles.inactiveTab,
          styles.leftTabRadius,
        ]}
        activeOpacity={0.9}
        onPress={() => setActiveTab(option1)}
      >
        <View style={styles.tabContentRow}>
          {icon === true && (
            <Icon
              name="tune"
              size={METRICS.moderateScale(18)}
              color={
                activeTab === option1 ? COLORS.GRADIENT_2 : COLORS.INACTIVE_ICON
              }
              style={styles.iconSpacing}
            />
          )}
          <Text
            style={[
              styles.tabText,
              activeTab === option1
                ? styles.activeTabText
                : styles.inactiveTabText,
            ]}
          >
            {option1}
          </Text>

          {filterCount > 0 && (
            <LinearGradient
              colors={[COLORS.GRADIENT_1, COLORS.GRADIENT_2, COLORS.GRADIENT_3]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.badgeGradient}
            >
              <Text style={styles.badgeText}>{filterCount}</Text>
            </LinearGradient>
          )}
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.tabButton,
          activeTab === option2 ? styles.activeTab : styles.inactiveTab,
          styles.rightTabRadius,
        ]}
        activeOpacity={0.9}
        onPress={() => setActiveTab(option2)}
      >
        <View style={styles.tabContentRow}>
          {icon === true && (
            <Icon
              name="sort"
              size={METRICS.moderateScale(18)}
              color={
                activeTab === option2 ? COLORS.GRADIENT_2 : COLORS.INACTIVE_ICON
              }
              style={styles.iconSpacing}
            />
          )}
          <Text
            style={[
              styles.tabText,
              activeTab === option2
                ? styles.activeTabText
                : styles.inactiveTabText,
            ]}
          >
            {option2}
          </Text>

          {sortCount > 0 && (
            <LinearGradient
              colors={[COLORS.GRADIENT_1, COLORS.GRADIENT_2, COLORS.GRADIENT_3]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.badgeGradient}
            >
              <Text style={styles.badgeText}>{sortCount}</Text>
            </LinearGradient>
          )}
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default SectionsTabs;

const styles = StyleSheet.create({
  tabsContainer: {
    flexDirection: 'row',
    alignSelf: 'center',
    width: '90%',
    height: METRICS.verticalScale(45),
    backgroundColor: COLORS.GRAY_300,
    borderRadius: METRICS.moderateScale(16),
    padding: METRICS.moderateScale(3),
    marginBottom: METRICS.verticalScale(5),
  },
  tabButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  leftTabRadius: {
    borderTopLeftRadius: METRICS.moderateScale(13),
    borderBottomLeftRadius: METRICS.scale(13),
    borderTopRightRadius: METRICS.moderateScale(13),
    borderBottomRightRadius: METRICS.moderateScale(13),
  },
  rightTabRadius: {
    borderTopRightRadius: METRICS.scale(13),
    borderBottomRightRadius: METRICS.scale(13),
    borderTopLeftRadius: METRICS.scale(13),
    borderBottomLeftRadius: METRICS.scale(13),
  },
  activeTab: {
    backgroundColor: COLORS.WHITE,
    shadowColor: COLORS.SHADOW,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 5,
    elevation: 3,
  },
  inactiveTab: {
    backgroundColor: 'transparent',
  },
  tabContentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconSpacing: {
    marginRight: METRICS.scale(6),
  },
  tabText: {
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    letterSpacing: 0.3,
  },
  activeTabText: {
    color: COLORS.PURPLE,
  },
  inactiveTabText: {
    color: COLORS.BLACK_LIGHT,
  },
  badgeGradient: {
    width: METRICS.scale(18),
    height: METRICS.verticalScale(18),
    borderRadius: METRICS.moderateScale(9),
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: METRICS.scale(6),
  },
  badgeText: {
    color: COLORS.WHITE,
    fontSize: METRICS.moderateScale(11),
    fontWeight: '700',
    lineHeight: METRICS.verticalScale(14),
    textAlign: 'center',
  },
});
