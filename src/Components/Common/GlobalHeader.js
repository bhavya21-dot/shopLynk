import React, { memo } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import MDIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, METRICS } from '../../Config/AppStyling';
import { CONSTANTS } from '../../Config/Constants';
import { useToggleLng } from '../Hooks/useToggleLng';

const GlobalHeader = ({
  title,
  showLogo = false,
  isSearch = false,
  isFilter = false,
  isGrid = false,
  isNotification = false,
  onSearchPress,
  onFilterPress,
  onGridPress,
  isLng = false,
  onNotificationPress,
}) => {
  const toggleLng = useToggleLng();
  return (
    <View style={styles.headerContainer}>
      <View style={styles.leftRow}>
        {showLogo ? (
          <Text style={styles.logoText}>{CONSTANTS.SHOPLYNK}</Text>
        ) : (
          title && <Text style={styles.titleText}>{title}</Text>
        )}
      </View>
      <View style={styles.actionsRow}>
        {isSearch && (
          <TouchableOpacity onPress={onSearchPress} style={styles.iconPadding}>
            <Icon
              name="search-outline"
              size={METRICS.moderateScale(24)}
              color={COLORS.ICON_BLACK}
            />
          </TouchableOpacity>
        )}

        {isFilter && (
          <TouchableOpacity onPress={onFilterPress} style={styles.iconPadding}>
            <MDIcon
              name="tune-variant"
              size={METRICS.moderateScale(24)}
              color={COLORS.ICON_BLACK}
            />
          </TouchableOpacity>
        )}

        {isGrid && (
          <TouchableOpacity onPress={onGridPress} style={styles.iconPadding}>
            <Icon
              name="grid-outline"
              size={METRICS.moderateScale(24)}
              color={COLORS.ICON_BLACK}
            />
          </TouchableOpacity>
        )}

        {isNotification && (
          <TouchableOpacity
            onPress={onNotificationPress}
            style={styles.iconPadding}
          >
            <Icon
              name="notifications-outline"
              size={METRICS.moderateScale(18)}
              color={COLORS.ICON_BLACK}
            />
          </TouchableOpacity>
        )}
        {isLng && (
          <TouchableOpacity style={styles.langBtn} onPress={toggleLng}>
            <Icon
              name="language"
              size={METRICS.moderateScale(24)}
              color={COLORS.BLACK}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default GlobalHeader;

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    height: METRICS.verticalScale(60),
    paddingHorizontal: METRICS.scale(16),
    backgroundColor: 'transparent',
  },
  leftRow: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleText: {
    fontSize: METRICS.moderateScale(20),
    fontWeight: '700',
    color: COLORS.TITLE,
  },
  logoText: {
    fontSize: METRICS.moderateScale(22),
    fontWeight: 'bold',
    fontStyle: 'italic',
    color: COLORS.PINK_10,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  iconPadding: {
    padding: METRICS.moderateScale(6),
    marginLeft: METRICS.scale(10),
  },
  langBtn: {
    padding: METRICS.moderateScale(4),
  },
});
