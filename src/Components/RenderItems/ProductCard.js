import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import React, { memo } from 'react';
import Icon from 'react-native-vector-icons/Ionicons';
import { COLORS, METRICS } from '../../Config/AppStyling';
import { VARIABLES } from '../../Config/Variables';

export const ProductCard = memo(
  ({
    item,
    onFavourite,
    onStar,
    onPress,
    style,
    isProductScreen = false,
    favouriteCount = 10,
  }) => {
    const IMAGE_URI = `${VARIABLES.BASE_URL}upload/product_cover/`;
    //console.log('Home Uri: ', IMAGE_URI);
    return (
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={onPress}
        style={[styles.cardContainer, style]}
      >
        <Image
          source={{
            uri: `${IMAGE_URI}${item.product_cover_image}`,
          }}
          style={styles.image}
          resizeMode="cover"
        />
        {isProductScreen ? (
          <View style={styles.topBadges}>
            <TouchableOpacity
              style={[styles.icon, styles.favIcon]}
              onPress={onStar}
              activeOpacity={0.7}
            >
              <Icon
                name="star-outline"
                size={METRICS.moderateScale(16)}
                color={COLORS.WHITE}
              />
              <Text style={styles.favouriteText}>{favouriteCount}</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.topBadges}>
            <TouchableOpacity
              style={styles.icon}
              onPress={onStar}
              activeOpacity={0.7}
            >
              <Icon
                name="star-outline"
                size={METRICS.moderateScale(16)}
                color={COLORS.WHITE}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.icon, onFavourite && styles.heartBadge]}
              onPress={onFavourite}
              activeOpacity={0.7}
            >
              <Icon
                name={onFavourite ? 'heart' : 'heart-outline'}
                size={METRICS.moderateScale(16)}
                color={onFavourite ? COLORS.RED : COLORS.WHITE}
              />
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.bottom}>
          {/* <View style={styles.timerContainer}>
            <View style={styles.timerPill}>
              <Text style={styles.timerText}>{item.countdown}</Text>
            </View>
            <View style={styles.progressLine} />
          </View> */}
          <Text style={styles.title} numberOfLines={1}>
            {item.product_title}
          </Text>
          <Text style={styles.categoryText}>{item.category_title}</Text>
        </View>
      </TouchableOpacity>
    );
  },
);

const styles = StyleSheet.create({
  cardContainer: {
    width: METRICS.PRODUCT_CARD_WIDTH,
    height: METRICS.PRODUCT_CARD_WIDTH,
    borderRadius: METRICS.moderateScale(24),
    overflow: 'hidden',
    backgroundColor: COLORS.GRAY_320,
    position: 'relative',
    marginVertical: METRICS.verticalScale(8),
    marginLeft: METRICS.scale(1),
    marginRight: METRICS.scale(16),
    marginBottom: METRICS.verticalScale(10),
    shadowColor: COLORS.SHADOW,
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  topBadges: {
    position: 'absolute',
    top: METRICS.verticalScale(12),
    right: METRICS.scale(12),
    flexDirection: 'row',
    alignItems: 'center',
    gap: METRICS.moderateScale(8),
    zIndex: 2,
  },
  icon: {
    width: METRICS.scale(28),
    height: METRICS.verticalScale(28),
    borderRadius: METRICS.moderateScale(8),
    backgroundColor: COLORS.DARK_GRAY,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: COLORS.WHITE_OPACITY_66,
  },
  favIcon: {
    width: METRICS.scale(56),
    height: METRICS.verticalScale(36),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: METRICS.scale(4),
  },
  heartBadge: {
    backgroundColor: COLORS.DARK_GRAY,
    borderColor: 'transparent',
  },
  bottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: METRICS.scale(1),
    paddingBottom: METRICS.verticalScale(12),
    alignItems: 'center',
  },
  timerContainer: {
    flex: 1,
    alignSelf: 'center',
    width: '50%',
    marginBottom: METRICS.verticalScale(10),
    borderRadius: METRICS.moderateScale(10),
    overflow: 'hidden',
  },
  timerPill: {
    backgroundColor: COLORS.OPAC_SUBTITILE,
    paddingVertical: METRICS.verticalScale(5),
    alignItems: 'center',
    justifyContent: 'center',
  },
  timerText: {
    color: COLORS.WHITE,
    fontSize: METRICS.moderateScale(11),
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  progressLine: {
    height: METRICS.verticalScale(2),
    backgroundColor: COLORS.ORANGE,
    width: '75%',
  },
  title: {
    color: COLORS.TITLE,
    fontSize: METRICS.moderateScale(14),
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 0.2,
    marginBottom: METRICS.verticalScale(2),
  },
  categoryText: {
    color: COLORS.BLACK,
    fontSize: METRICS.moderateScale(12),
    fontWeight: '500',
    textAlign: 'center',
  },
  favouriteText: {
    color: COLORS.WHITE,
    fontWeight: 'bold',
    fontSize: METRICS.moderateScale(14),
    marginRight: METRICS.scale(3),
  },
});
