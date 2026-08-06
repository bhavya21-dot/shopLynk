import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS, METRICS } from '../../Config/AppStyling';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../i18n/locales/keys';
import { useDispatch, useSelector } from 'react-redux';
import { CONSTANTS } from '../../Config/Constants';
import { getSizeRequest } from '../../Redux/Slices/productSlice';

const SizeSelector = ({ selectedSize, onSizeChange }) => {
  const dispatch = useDispatch();
  const { sizeRes } = useSelector(state => state.product);
  const { t } = useTranslation();
  const [sizes, setSizes] = useState([]);
  //console.log('Sizes: ', sizes);

  useEffect(() => {
    dispatch(getSizeRequest());
  }, []);

  useEffect(() => {
    if (!sizeRes) return;

    const { status, response } = sizeRes;
    if (
      status == CONSTANTS.RESPONSESTATUS.SUCCESS ||
      status == CONSTANTS.STATUSCODES.SUCCESS
    ) {
      setSizes(response?.Master?.product_size);
    } else {
      //Alert.alert(t(i18nKey.ALERTS.ERROR), t(i18nKey.ALERTS.UNABLE_SIZE));
      console.log('Sizes Error: ', response);
    }
  }, [sizeRes]);

  const renderSizeItem = useCallback(
    ({ item }) => {
      const isSelected = item.id === selectedSize;

      return (
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => onSizeChange(item.id)}
          style={styles.cardTouch}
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
    overflow: 'hidden',
    borderRadius: METRICS.moderateScale(14),
  },
  inactiveCard: {
    width: METRICS.scale(65),
    height: METRICS.verticalScale(45),
    backgroundColor: COLORS.WHITE_OPACITY_99,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.BLACK_14,
    borderRadius: METRICS.moderateScale(18),
  },
  activeCard: {
    width: METRICS.scale(65),
    height: METRICS.verticalScale(45),
    borderRadius: METRICS.moderateScale(18),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: METRICS.moderateScale(8),
    shadowColor: COLORS.GRADIENT_2,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
  inactiveText: {
    fontSize: METRICS.moderateScale(15),
    fontWeight: '600',
    color: COLORS.DARK_BLUE,
  },
  activeText: {
    fontSize: METRICS.moderateScale(16),
    fontWeight: '700',
    color: COLORS.WHITE,
  },
});
