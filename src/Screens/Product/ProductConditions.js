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
import { COLORS, METRICS } from '../../Config/AppStyling';
import { CONSTANTS } from '../../Config/Constants';
import { goBack, navigate, replace } from '../../Helpers/Navigation';
import { useSelector } from 'react-redux';
import { LoaderModal } from '../../Components/Modals';
import { i18nKey } from '../../i18n/locales/keys';
import { useTranslation } from 'react-i18next';

const ProductConditions = ({ navigation }) => {
  const { t } = useTranslation();
  const { condition } = useSelector(state => state.product.form);
  const { lng } = useSelector(state => state.auth);
  //console.log('Condition: ', condition);
  const [conditions, setConditions] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setLoading(true);
    if (condition) {
      setSelectedId(condition.id);
    }
    const fetchConditions = async () => {
      try {
        const response = await apiService.fetchMasterDetails();
        // console.log(
        //   'Response from master API: ',
        //   response.Master.product_conditions,
        // );
        const allConditions = response.Master.product_conditions;
        setConditions(allConditions);
        setLoading(false);
      } catch (error) {
        setLoading(false);
        Alert.alert(t(i18nKey.ALERTS.ERROR), t(i18nKey.ALERTS.CONDITIONERR));
        console.log('Error for conditions: ', error);
      }
    };
    fetchConditions();
  }, []);

  const handleContinue = () => {
    setVisible(true);
    const selectedCondition = conditions.find(item => item.id === selectedId);
    if (!selectedCondition) {
      Alert.alert(t(i18nKey.ALERTS.NOCONDITION), t(i18nKey.ALERTS.CONDITION));
      setVisible(false);
      return;
    } else {
      setTimeout(() => {
        setVisible(false);
        navigate(CONSTANTS.NAV.ADD_PRODUCT, {
          id: selectedCondition.id,
          label: selectedCondition.title_en,
          label_ar: selectedCondition.title_ar,
        });
      }, 1000);
    }
  };

  const setLng = () => {
    if (lng === 'en') {
      return false;
    } else {
      return true;
    }
  };

  const renderConditionItem = useCallback(
    ({ item }) => {
      const isSelected = item.id === selectedId;

      return (
        <TouchableOpacity
          style={styles.itemContainer}
          activeOpacity={0.8}
          onPress={() => setSelectedId(item.id)}
        >
          <View style={styles.textContainer}>
            <Text style={styles.itemTitle}>
              {setLng ? item.title_ar : item.title_en}
            </Text>
            <Text style={styles.itemDescription}>
              {setLng ? item.description_ar : item.description_en}
            </Text>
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
        title={CONSTANTS.TITLES.CONDITIONS}
        styleForBottom={{ marginBottom: 0 }}
        back={goBack}
      />
      <FlatList
        showsVerticalScrollIndicator={false}
        data={conditions}
        keyExtractor={item => item.id}
        renderItem={renderConditionItem}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.listPadding}
      />
      <View style={styles.btnPadding}>
        <Button text={CONSTANTS.CONTINUE} onPress={handleContinue} />
      </View>
      <LoaderModal visible={visible} message={t(i18nKey.LOADERMSG.CONDITION)} />
    </>
  );
};

export default withGradientBG(ProductConditions);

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
    width: METRICS.scale(22),
    borderRadius: METRICS.scale(11),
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
