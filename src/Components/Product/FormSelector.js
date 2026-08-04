import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import { COLORS, METRICS, Typography } from '../../Config/AppStyling';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../i18n/locales/keys';
import { app_icons } from '../../Config/Icons';

const FormSelector = ({
  label,
  value,
  placeholder,
  onPress,
  showError = false,
  isMandatory = true,
  style,
}) => {
  const { t } = useTranslation();
  return (
    <>
      <View style={styles.container}>
        {label && (
          <Text style={styles.label}>
            {label} {isMandatory && <Text style={styles.mandate}> *</Text>}
          </Text>
        )}

        <TouchableOpacity
          activeOpacity={0.7}
          style={[styles.selector, style, showError && styles.errorLine]}
          onPress={onPress}
        >
          <Text style={[styles.text, !value && styles.placeholder]}>
            {value ? value : placeholder}
          </Text>

          <Image source={app_icons.SELECTORARROW} resizeMode="contain" />
        </TouchableOpacity>
      </View>
      {showError && (
        <Text style={styles.errorText}>
          {t(i18nKey.TEXTS.SELECTITEM, { item: label || 'option' })}
        </Text>
      )}
    </>
  );
};

export default FormSelector;

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  label: {
    fontSize: Typography.fontSizes.fs13,
    color: COLORS.TITLE,
    fontFamily: Typography.fontFamily.Primary.Medium,
    marginBottom: METRICS.verticalScale(5),
  },
  selector: {
    width: '100%',
    height: METRICS.verticalScale(52),
    borderBottomWidth: METRICS.scale(1),
    borderBottomColor: COLORS.GRAY_320,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: METRICS.verticalScale(20),
  },
  errorLine: {
    borderBottomColor: COLORS.RED,
  },
  text: {
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    color: COLORS.TITLE,
  },
  errorText: {
    color: COLORS.RED,
    fontSize: 12,
    marginTop: METRICS.verticalScale(-15),
    marginBottom: METRICS.verticalScale(15),
  },
  placeholder: {
    color: COLORS.PLACEHOLDER,
  },
  mandate: {
    fontSize: Typography.fontSizes.fs13,
    fontFamily: Typography.fontFamily.Primary.Medium,
    color: COLORS.RED,
  },
});
