import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { memo } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS, METRICS, Typography } from '../../Config/AppStyling';

const Button = ({ text, onPress, style, btnHeight, disabled }) => {
  return (
    <TouchableOpacity
      style={[disabled ? styles.disabledBtn : styles.loginButton, style]}
      onPress={onPress}
      activeOpacity={0.8}
      disabled={disabled}
    >
      {disabled ? (
        <View style={styles.disabledBtn}>
          <Text style={styles.disabledText}>{text}</Text>
        </View>
      ) : (
        <LinearGradient
          colors={[COLORS.GRADIENT_1, COLORS.GRADIENT_2, COLORS.GRADIENT_3]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.loginGradient, btnHeight]}
        >
          <Text style={styles.loginText}>{text}</Text>
        </LinearGradient>
      )}
    </TouchableOpacity>
  );
};

export default Button;

const styles = StyleSheet.create({
  loginButton: {
    borderRadius: METRICS.moderateScale(12),
    overflow: 'hidden',
    marginBottom: METRICS.verticalScale(18),
  },
  loginText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs16,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    alignSelf: 'center',
  },
  loginGradient: {
    height: METRICS.verticalScale(60),
    paddingVertical: METRICS.verticalScale(1),
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabledBtn: {
    overflow: 'hidden',
    paddingVertical: METRICS.verticalScale(1),
    height: METRICS.verticalScale(60),
    backgroundColor: COLORS.GRAY_900,
    borderRadius: METRICS.moderateScale(12),
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabledText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs16,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    color: COLORS.WHITE,
    alignSelf: 'center',
  },
});
