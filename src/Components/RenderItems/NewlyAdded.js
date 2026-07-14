import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/Ionicons';
import { METRICS, COLORS } from '../../Config/AppStyling';
import { VARIABLES } from '../../Config/Variables';
import { CONSTANTS } from '../../Config/Constants';

const NewlyAdded = ({ item, isOutOfStock = true }) => {
  const IMAGE_URI = `${VARIABLES.BASE_URL}upload/product_cover/`;
  //console.log('Newly Added: ', IMAGE_URI);
  return (
    <TouchableOpacity activeOpacity={0.9} style={styles.container}>
      <Image
        source={{
          uri: `${IMAGE_URI}${item.product_cover_image}`,
        }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.details}>
        <Text style={styles.title} numberOfLines={1}>
          {item.product_title}
        </Text>
        <Text style={styles.categoryText} numberOfLines={1}>
          {item.category_title}
        </Text>
        <Text style={styles.timerText}></Text>
      </View>

      <View style={styles.buttons}>
        <TouchableOpacity activeOpacity={0.9} style={styles.heartIcon}>
          <Icon
            name="heart"
            size={METRICS.moderateScale(16)}
            color={COLORS.RED}
          />
        </TouchableOpacity>
        {isOutOfStock && (
          <View style={styles.outOfStock}>
            <Text style={styles.outOfStockText}>{CONSTANTS.OUT_OF_STOCK}</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default NewlyAdded;

const styles = StyleSheet.create({
  container: {
    width: METRICS.scale(METRICS.WIDTH - 40),
    height: METRICS.verticalScale(94),
    backgroundColor: COLORS.WHITE,
    borderRadius: METRICS.moderateScale(20),
    flexDirection: 'row',
    alignItems: 'center',
    padding: METRICS.moderateScale(12),
    marginVertical: METRICS.verticalScale(8),
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: COLORS.RED_DARK_20,
    shadowColor: COLORS.SHADOW,
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 2,
    elevation: 2,
  },
  image: {
    width: METRICS.scale(70),
    height: METRICS.verticalScale(70),
    borderRadius: METRICS.moderateScale(14),
    backgroundColor: COLORS.GRAY_30,
  },
  details: {
    paddingHorizontal: METRICS.scale(14),
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: METRICS.moderateScale(13),
    fontWeight: '700',
    color: COLORS.TITLE,
    letterSpacing: 0.1,
    marginBottom: METRICS.verticalScale(4),
  },
  categoryText: {
    fontSize: METRICS.moderateScale(12),
    fontWeight: '500',
    color: COLORS.GRAY_800,
    marginBottom: METRICS.verticalScale(6),
  },
  timerText: {
    fontSize: METRICS.moderateScale(12),
    fontWeight: '700',
    color: COLORS.PURPLE,
  },
  buttons: {
    height: '100%',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  heartIcon: {
    width: METRICS.scale(28),
    height: METRICS.verticalScale(28),
    borderRadius: 14,
    backgroundColor: COLORS.WHITE,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.BLACK,
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 0,
  },
  outOfStock: {
    backgroundColor: COLORS.RED,
    paddingHorizontal: METRICS.scale(12),
    paddingVertical: METRICS.verticalScale(6),
    borderRadius: METRICS.moderateScale(12),
  },
  outOfStockText: {
    color: COLORS.WHITE,
    fontSize: METRICS.moderateScale(10),
    fontWeight: '700',
    letterSpacing: 0.1,
  },
});
