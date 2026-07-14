import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS, METRICS } from '../../Config/AppStyling';

const FilterSection = ({
  onToggle,
  title,
  isActive,
  children,
  onPress,
  hasSelection,
}) => {
  const [selectedCategory, setSelectedCategory] = useState(false);
  const handlePress = () => {
    if (onPress) {
      onPress();
      setSelectedCategory(!selectedCategory);
    } else {
      onToggle();
    }
  };
  return (
    <View style={styles.sectionWrapper}>
      <TouchableOpacity
        style={styles.headerRow}
        activeOpacity={0.8}
        onPress={handlePress}
      >
        <Text style={styles.title}>{title}</Text>

        {hasSelection || isActive ? (
          <LinearGradient
            colors={[COLORS.GRADIENT_1, COLORS.GRADIENT_2, COLORS.GRADIENT_3]}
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
          <View style={styles.checkbox} />
        )}
      </TouchableOpacity>

      {isActive && !onPress && (
        <View style={styles.contentContainer}>{children}</View>
      )}
      <View style={styles.divider} />
    </View>
  );
};

export default FilterSection;

const styles = StyleSheet.create({
  sectionWrapper: {
    width: '100%',
    backgroundColor: 'transparent',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: METRICS.verticalScale(16),
    paddingHorizontal: METRICS.scale(20),
  },
  title: {
    fontSize: METRICS.moderateScale(16),
    fontWeight: '500',
    color: COLORS.TITLE,
    marginBottom: METRICS.verticalScale(5),
  },
  checkbox: {
    width: METRICS.scale(24),
    height: METRICS.verticalScale(24),
    borderRadius: 6,
    borderWidth: METRICS.scale(2),
    borderColor: COLORS.BLUE_GRAY_450,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  contentContainer: {
    paddingHorizontal: METRICS.scale(20),
    paddingBottom: METRICS.verticalScale(16),
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.BLACK,
    marginHorizontal: METRICS.scale(20),
  },
  gradient: {
    width: METRICS.scale(24),
    height: METRICS.verticalScale(24),
    borderRadius: 6,
  },
  gradientBorder: { borderRadius: 6, backgroundColor: 'transparent' },
  checkmark: {
    alignSelf: 'center',
  },
});
