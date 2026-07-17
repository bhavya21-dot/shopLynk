import { StyleSheet, Text, View } from 'react-native';
import React, { memo } from 'react';
import { COLORS, METRICS } from '../../Config/AppStyling';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../i18n/locales/keys';

const Divider = () => {
  const { t } = useTranslation();
  // TODO: Add Linear Gradient to lines, fading at the end
  return (
    <View style={styles.dividerContainer}>
      <View style={styles.dividerLine} />
      <Text style={styles.dividerText}>{t(i18nKey.TEXTS.OR)}</Text>
      <View style={styles.dividerLine} />
    </View>
  );
};

export default Divider;

const styles = StyleSheet.create({
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: METRICS.verticalScale(32),
  },
  dividerLine: {
    flex: 0.2,
    height: METRICS.verticalScale(1),
    backgroundColor: COLORS.DIVIDER,
  },
  dividerText: {
    marginHorizontal: METRICS.scale(12),
    fontSize: METRICS.moderateScale(12),
    fontWeight: '700',
    color: COLORS.PURPLE_TEXT,
  },
});
