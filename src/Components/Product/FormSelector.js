import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/Ionicons';
import { COLORS, METRICS } from '../../Config/AppStyling';
import { CONSTANTS } from '../../Config/Constants';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../i18n/locales/keys';

const FormSelector = ({
  label,
  value,
  placeholder,
  onPress,
  showError = false,
}) => {
  const { t } = useTranslation();
  return (
    <>
      <View style={styles.container}>
        {label && <Text style={styles.label}>{label}</Text>}

        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.selector}
          onPress={onPress}
        >
          <Text style={[styles.text, !value && styles.placeholder]}>
            {value ? value : placeholder}
          </Text>

          <Icon
            name="chevron-forward"
            size={METRICS.moderateScale(18)}
            color={COLORS.GRAY_800}
          />
        </TouchableOpacity>
      </View>
      {showError && (
        <Text style={styles.errorText}>{t(i18nKey.TEXTS.SELECTITEM)}</Text>
      )}
    </>
  );
};

export default FormSelector;

const styles = StyleSheet.create({
  container: {
    marginVertical: METRICS.verticalScale(10),
    width: '100%',
  },
  label: {
    fontSize: METRICS.moderateScale(12),
    color: COLORS.TEXT_LIGHT,
    marginBottom: METRICS.verticalScale(14),
  },
  selector: {
    width: '100%',
    height: METRICS.verticalScale(52),
    backgroundColor: 'transparent',
    borderRadius: METRICS.moderateScale(12),
    borderBottomWidth: METRICS.scale(1),
    borderBottomColor: COLORS.GRAY_320,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: METRICS.verticalScale(20),
  },
  text: {
    fontSize: METRICS.moderateScale(15),
    color: COLORS.TITLE,
    fontWeight: '500',
  },
  errorText: {
    color: COLORS.RED,
    fontSize: 12,
    marginTop: METRICS.verticalScale(-18),
    marginBottom: METRICS.verticalScale(15),
  },
  placeholder: {
    color: COLORS.PLACEHOLDER,
  },
});
