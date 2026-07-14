import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, METRICS } from '../../Config/AppStyling';

const SocialBtn = ({ onPress }) => {
  return (
    <View style={styles.socialContainer}>
      <TouchableOpacity style={styles.socialBtn} onPress={onPress}>
        <Icon
          name="google"
          size={METRICS.moderateScale(24)}
          color={COLORS.GOOGLE_ICON}
        />
      </TouchableOpacity>
    </View>
  );
};

export default SocialBtn;

const styles = StyleSheet.create({
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: METRICS.moderateScale(20),
    marginBottom: METRICS.verticalScale(30),
  },
  socialBtn: {
    width: METRICS.scale(54),
    height: METRICS.scale(54),
    borderRadius: METRICS.scale(27),
    backgroundColor: COLORS.GRAY_50,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: METRICS.scale(1),
    borderColor: COLORS.GRAY_350,
  },
});
