import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import React, { useCallback } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS, METRICS, Typography } from '../../Config/AppStyling';

const SizeSelector = ({ sizes, selectedSize, onSizeChange }) => {
  const renderSizeItem = useCallback(
    ({ item }) => {
      const isSelected = item.id === selectedSize;

      return (
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => onSizeChange(item.id)}
          style={styles.cardTouchTarget}
        >
          {isSelected ? (
            <LinearGradient
              colors={[COLORS.GRADIENT_1, COLORS.GRADIENT_2, COLORS.GRADIENT_3]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.activeCard}
            >
              <Text style={styles.activeText}>{item.size_text_en}</Text>
            </LinearGradient>
          ) : (
            <View style={styles.inactiveCard}>
              <Text style={styles.inactiveText}>{item.size_text_en}</Text>
            </View>
          )}
        </TouchableOpacity>
      );
    },
    [selectedSize],
  );
  return (
    <View style={styles.container}>
      <FlatList
        data={sizes}
        keyExtractor={item => item.id}
        renderItem={renderSizeItem}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listPadding}
      />
    </View>
  );
};

export default SizeSelector;

const styles = StyleSheet.create({
  container: {
    paddingVertical: METRICS.verticalScale(10),
    width: '100%',
  },
  listPadding: {
    gap: METRICS.moderateScale(12),
  },
  cardTouchTarget: {
    borderRadius: METRICS.moderateScale(14),
  },
  inactiveCard: {
    width: METRICS.scale(45),
    height: METRICS.verticalScale(41),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0.2,
    borderColor: COLORS.BLACK_OPAC,
    borderRadius: METRICS.moderateScale(10),
  },
  activeCard: {
    width: METRICS.scale(45),
    height: METRICS.verticalScale(41),
    borderRadius: METRICS.moderateScale(6),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: METRICS.moderateScale(10),
    shadowColor: COLORS.GRADIENT_2,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
  inactiveText: {
    fontSize: Typography.fontSizes.fs16,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    color: COLORS.DARK_BLUE,
  },
  activeText: {
    fontSize: Typography.fontSizes.fs16,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    color: COLORS.WHITE,
  },
});
