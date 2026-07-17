import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import React, { memo } from 'react';
import { COLORS, METRICS } from '../../Config/AppStyling';
import { GradientIcon } from '../Common';
import Icon from 'react-native-vector-icons/MaterialIcons';

export const CategoryPills = memo(({ item, lng }) => {
  return (
    <TouchableOpacity activeOpacity={0.8} style={[styles.categoryPill]}>
      <View style={styles.pillContainer}>
        <GradientIcon name="category" size={25} Library={Icon} />
      </View>
      <Text style={styles.categoryText} numberOfLines={2}>
        {lng == 'arabic' ? item.name_ar : item.name}
      </Text>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  categoryPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.PINK_1,
    paddingLeft: METRICS.scale(8),
    paddingRight: METRICS.scale(16),
    paddingVertical: METRICS.verticalScale(8),
    borderRadius: METRICS.moderateScale(12),
    marginRight: METRICS.scale(10),
    shadowColor: COLORS.SHADOW,
    shadowOpacity: 0.03,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 1,
    height: METRICS.verticalScale(52),
  },
  pillContainer: {
    width: METRICS.scale(36),
    height: METRICS.verticalScale(36),
    borderRadius: METRICS.moderateScale(8),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: METRICS.scale(10),
  },
  categoryText: {
    fontSize: METRICS.moderateScale(12),
    fontWeight: '600',
    color: COLORS.SUBTITLE_LIGHT,
    lineHeight: METRICS.verticalScale(15),
  },
});
