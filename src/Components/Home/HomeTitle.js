import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React from 'react';
import { COLORS, METRICS, Typography } from '../../Config/AppStyling';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../i18n/locales/keys';

const HomeTitle = ({ titleText, onPress }) => {
  const { t } = useTranslation();
  //console.log('Fonts: ', Typography.fontFamily.Primary.Regular);
  return (
    <View style={styles.categoryHeader}>
      <Text style={styles.title}>{titleText}</Text>
      <TouchableOpacity onPress={onPress}>
        <Text style={styles.viewAll}>{t(i18nKey.TEXTS.VIEWALL)}</Text>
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
    marginTop: METRICS.verticalScale(10),
    marginBottom: METRICS.verticalScale(3),
  },
  title: {
    fontSize: Typography.fontSizes.fs15,
    color: COLORS.SUBTITLE,
    fontFamily: Typography.fontFamily.Primary.Bold,
  },
  viewAll: {
    fontSize: Typography.fontSizes.fs12,
    color: COLORS.BLACK,
    fontFamily: Typography.fontFamily.Primary.Medium,
  },
});
