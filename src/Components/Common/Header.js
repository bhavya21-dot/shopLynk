import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { memo } from 'react';
import Icon from 'react-native-vector-icons/Ionicons';
import { COLORS, METRICS } from '../../Config/AppStyling';
import { useToggleLng } from '../Hooks/useToggleLng';

const Header = ({
  title,
  subtitle,
  back,
  styleForBottom,
  backBtn = true,
  isLng = false,
}) => {
  const toggleLng = useToggleLng();
  return (
    <>
      <View style={styles.header}>
        {backBtn && (
          <TouchableOpacity style={styles.backBtn} onPress={back}>
            <Icon
              name="arrow-back"
              size={METRICS.moderateScale(24)}
              color={COLORS.BLACK}
            />
          </TouchableOpacity>
        )}
        <Text style={styles.title}>{title}</Text>
        {isLng && (
          <TouchableOpacity style={styles.lngBtn} onPress={toggleLng}>
            <Icon
              name="language"
              size={METRICS.moderateScale(24)}
              color={COLORS.BLACK}
            />
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.subtitleContainer}>
        <Text style={[styles.subtitle, styleForBottom]}>{subtitle}</Text>
      </View>
    </>
  );
};

export default Header;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: METRICS.verticalScale(50),
  },
  backBtn: {
    position: 'absolute',
    left: METRICS.scale(8),
    zIndex: 1,
    padding: METRICS.moderateScale(4),
  },
  title: {
    fontSize: METRICS.moderateScale(18),
    fontWeight: '700',
    color: COLORS.TITLE,
    textAlign: 'center',
  },
  subtitleContainer: {
    paddingHorizontal: METRICS.scale(28),
  },
  subtitle: {
    fontSize: METRICS.moderateScale(14),
    color: COLORS.SUBTITLE_LIGHT,
    textAlign: 'center',
    lineHeight: METRICS.verticalScale(20),
    paddingHorizontal: METRICS.scale(16),
    marginBottom: METRICS.verticalScale(50),
  },
  lngBtn: {
    position: 'absolute',
    right: METRICS.scale(8),
    zIndex: 1,
    padding: METRICS.moderateScale(4),
  },
});
