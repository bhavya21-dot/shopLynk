import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React from 'react';
import { COLORS, METRICS } from '../../Config/AppStyling';
import { CONSTANTS } from '../../Config/Constants';

const HomeTitle = ({ titleText, onPress }) => {
  return (
    <View style={styles.categoryHeader}>
      <Text style={styles.title}>{titleText}</Text>
      <TouchableOpacity onPress={onPress}>
        <Text style={styles.viewAll}>{CONSTANTS.VIEW_ALL}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default HomeTitle;

const styles = StyleSheet.create({
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: METRICS.verticalScale(15),
  },
  title: {
    fontSize: METRICS.moderateScale(16),
    fontWeight: '700',
    color: COLORS.SUBTITLE,
  },
  viewAll: {
    fontSize: METRICS.moderateScale(13),
    color: COLORS.TEXT_LIGHT,
    fontWeight: '600',
  },
});
