import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React from 'react';
import { COLORS, METRICS } from '../../Config/AppStyling';

const Footer = ({ text, type, onPress, guestBtn }) => {
  return (
    <View style={styles.footer}>
      <View style={styles.footerRow}>
        <Text style={styles.footerText}>{text} </Text>
        <TouchableOpacity onPress={onPress}>
          <Text style={styles.signUp}>{type}</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.guestBtn} onPress={guestBtn}>
        <Text style={styles.guestText}>Continue as Guest</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Footer;

const styles = StyleSheet.create({
  footer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerRow: {
    flexDirection: 'row',
  },
  footerText: {
    fontSize: METRICS.moderateScale(14),
    color: COLORS.TEXT_GRAY,
    marginBottom: METRICS.verticalScale(16),
  },
  signUp: {
    alignItems: 'center',
    fontWeight: '700',
    color: COLORS.BLACK_LIGHT,
  },
  guestBtn: {
    paddingVertical: METRICS.verticalScale(4),
  },
  guestText: {
    fontSize: METRICS.moderateScale(14),
    fontWeight: '600',
    color: COLORS.PURPLE,
  },
});
