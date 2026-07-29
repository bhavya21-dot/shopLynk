import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { memo } from 'react';
import { COLORS, METRICS, Typography } from '../../Config/AppStyling';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../i18n/locales/keys';

const Footer = ({ text, type, onPress, guestBtn }) => {
  const { t } = useTranslation();
  return (
    <View style={styles.footer}>
      <View style={styles.footerRow}>
        <Text style={styles.footerText}>{text} </Text>
        <TouchableOpacity onPress={onPress}>
          <Text style={styles.signUp}>{type}</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.guestBtn} onPress={guestBtn}>
        <Text style={styles.guestText}>{t(i18nKey.TEXTS.GUEST)}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default memo(Footer);

const styles = StyleSheet.create({
  footer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerRow: {
    flexDirection: 'row',
  },
  footerText: {
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.Medium,
    color: COLORS.TEXT_GRAY,
    marginBottom: METRICS.verticalScale(16),
  },
  signUp: {
    alignItems: 'center',
    fontFamily: Typography.fontFamily.Primary.Bold,
    color: COLORS.BLACK_LIGHT,
  },
  guestBtn: {
    paddingVertical: METRICS.verticalScale(4),
  },
  guestText: {
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.Medium,
    color: COLORS.PURPLE,
  },
});
