import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { Button, Header, LoadingIndicator } from '../../Components/Common';
import { withGradientBG } from '../../Components/HOC';
import { apiService } from '../../Helpers';
import { METRICS, COLORS } from '../../Config/AppStyling';
import { CONSTANTS } from '../../Config/Constants';
import { goBack, navigate, replace } from '../../Helpers/Navigation';
import { useSelector } from 'react-redux';
import { LoaderModal } from '../../Components/Modals';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../i18n/locales/keys';

const ProductOffers = ({ navigation }) => {
  const { t } = useTranslation();
  const { offer } = useSelector(state => state.product.form);
  //console.log('Offer: ', offer);
  const [offers, setOffers] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setLoading(true);
    if (offer) {
      setSelectedId(offer.id);
    }
    const fetchOffers = async () => {
      try {
        const response = await apiService.fetchMasterDetails();
        console.log(
          'Response from master API: ',
          response.Master.product_discount,
        );
        const allOffers = response.Master.product_discount;
        setOffers(allOffers);
      } catch (error) {
        Alert.alert(t(i18nKey.ALERTS.ERROR), t(i18nKey.ALERTS.OFFERERR));
        console.log('Error for conditions: ', error);
      }
    };
    fetchOffers();
    setLoading(false);
  }, [offer]);

  const handleContinue = () => {
    setVisible(true);
    const selectedOffer = offers.find(item => item.id === selectedId);

    setTimeout(() => {
      setVisible(false);
      replace(CONSTANTS.NAV.ADD_PRODUCT, {
        prodId: selectedOffer.id,
        prodLabel: selectedOffer.discount_text_en,
      });
    }, 1000);
  };

  const renderOfferItem = useCallback(
    ({ item }) => {
      const isSelected = item.id === selectedId;

      return (
        <TouchableOpacity
          style={styles.itemContainer}
          activeOpacity={0.8}
          onPress={() => setSelectedId(item.id)}
        >
          <View style={styles.textContainer}>
            <Text style={styles.itemTitle}>{item.discount_text_en}</Text>
          </View>

          <View style={styles.radioContainer}>
            <View
              style={[
                styles.outerCircle,
                isSelected && styles.outerCircleSelected,
              ]}
            >
              {isSelected && <View style={styles.innerCircleCheck} />}
            </View>
          </View>
        </TouchableOpacity>
      );
    },
    [selectedId],
  );
  return loading ? (
    <LoadingIndicator />
  ) : (
    <>
      <Header
        title={CONSTANTS.TITLES.OFFER}
        styleForBottom={{ marginBottom: 0 }}
        back={goBack}
      />
      <FlatList
        showsVerticalScrollIndicator={false}
        data={offers}
        keyExtractor={item => item.id}
        renderItem={renderOfferItem}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.listPadding}
      />
      <View style={styles.btnPadding}>
        <Button text={CONSTANTS.CONTINUE} onPress={handleContinue} />
      </View>
      <LoaderModal visible={visible} message={t(i18nKey.LOADERMSG.OFFER)} />
    </>
  );
};

export default withGradientBG(ProductOffers);

const styles = StyleSheet.create({
  itemContainer: {
    flexDirection: 'row',
    paddingHorizontal: METRICS.scale(20),
    paddingVertical: METRICS.verticalScale(16),
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  textContainer: {
    flex: 1,
    paddingRight: METRICS.scale(16),
  },
  itemTitle: {
    fontSize: METRICS.moderateScale(16),
    fontWeight: '600',
    color: COLORS.PURPLE_TEXT,
    marginBottom: METRICS.verticalScale(6),
  },
  itemDescription: {
    fontSize: METRICS.moderateScale(13),
    color: COLORS.GRAY_800,
    lineHeight: METRICS.verticalScale(16),
  },
  radioContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  outerCircle: {
    height: METRICS.scale(22),
    width: METRICS.verticalScale(22),
    borderRadius: METRICS.moderateScale(11),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  outerCircleSelected: {
    borderColor: COLORS.PINK_80,
    backgroundColor: COLORS.PINK_80,
  },
  innerCircleCheck: {
    width: METRICS.scale(8),
    height: METRICS.verticalScale(8),
    borderRadius: METRICS.moderateScale(4),
    backgroundColor: COLORS.WHITE,
  },
  separator: {
    height: METRICS.verticalScale(1),
    backgroundColor: COLORS.BLUE,
  },
  btnPadding: {
    paddingHorizontal: METRICS.scale(20),
  },
});
