import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { apiService } from '../../Helpers';
import { Header, Button, LoadingIndicator } from '../../Components/Common/';
import { LoaderModal } from '../../Components/Modals';
import { withGradientBG } from '../../Components/HOC';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS, METRICS } from '../../Config/AppStyling';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useSelector } from 'react-redux';
import { CONSTANTS } from '../../Config/Constants';
import { goBack, replace } from '../../Helpers/Navigation';
import { i18nKey } from '../../i18n/locales/keys';
import { useTranslation } from 'react-i18next';

const SubCategory = ({ route }) => {
  const { t } = useTranslation();
  const { selectedSubCategory, selectedCategory } = useSelector(
    state => state.product.form,
  );
  const { lng } = useSelector(state => state.auth);
  //console.log('Sub Cat from Redux: ', selectedSubCategory);
  // console.log(
  //   'Selected category in Sub Category screen: ',
  //   selectedCategory.id,
  // );
  const categoryId = route.params?.categoryId || selectedCategory.id;

  const [subCategories, setSubCategories] = useState([]);
  const [selectedSubCatId, setSelectedSubCatId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setLoading(true);
    if (selectedSubCategory) {
      setSelectedSubCatId(selectedSubCategory.id);
    }
    const fetchSubCAt = async () => {
      if (!categoryId) {
        Alert.alert(
          'Error',
          "No category ID found. Please make sure that you've selected a category",
        );
        console.log('Category ID: ', categoryId);
        return;
      }
      try {
        const formData = new FormData();
        formData.append('category_id', categoryId);

        const response = await apiService.fetchCategories(formData);
        const subCategories = response?.Category || response?.data;

        // console.log(
        //   'Response from master category: ',
        //   response.Category || response.data,
        // );

        const subCatList = subCategories.map(subCat => ({
          id: subCat.id,
          name: subCat.title_en,
          name_ar: subCat.title_ar,
          image: subCat.image,
        }));
        setSubCategories(subCatList);
        setLoading(false);
      } catch (error) {
        console.log('Error getting saub categories: ', error);
        Alert.alert('Error', 'Unable to fetch sub categories for the category');
      }
    };
    fetchSubCAt();
    setLoading(false);
  }, [categoryId]);

  const handleSelect = id => {
    setSelectedSubCatId(id);
  };

  const setLng = () => {
    if (lng === 'en') {
      return false;
    } else {
      return true;
    }
  };

  const handleContinue = () => {
    if (!selectedSubCatId) {
      Alert.alert('Missing', 'Please Select a sub category');
      return;
    }
    setVisible(true);
    const chosenSubCat = subCategories.find(
      subCat => subCat.id === selectedSubCatId,
    );
    console.log('Chosen Sub category: ', chosenSubCat);
    replace(
      CONSTANTS.NAV.ADD_PRODUCT,
      { chosenSubCat: chosenSubCat },
      { merge: true },
    );
    setVisible(false);
  };

  const renderItem = useCallback(
    ({ item }) => {
      const isSelected = item.id === selectedSubCatId;
      return (
        <TouchableOpacity
          style={styles.rowItem}
          activeOpacity={0.7}
          onPress={() => handleSelect(item.id)}
        >
          <Text style={[styles.rowText, isSelected && styles.selectedRowText]}>
            {setLng ? item.name_ar : item.name}
          </Text>
          {isSelected ? (
            <LinearGradient
              colors={[COLORS.GRADIENT_1, COLORS.GRADIENT_2, COLORS.GRADIENT_3]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.circleSelected}
            >
              <Icon
                name="check"
                size={METRICS.moderateScale(22)}
                color={COLORS.WHITE}
              />
            </LinearGradient>
          ) : (
            <View style={styles.circle} />
          )}
        </TouchableOpacity>
      );
    },
    [selectedSubCatId],
  );
  return (
    <>
      <Header
        title={CONSTANTS.TITLES.SUB_CATEGORY}
        back={goBack}
        styleForBottom={{ marginBottom: 0 }}
      />
      {loading ? (
        <LoadingIndicator />
      ) : (
        <>
          <FlatList
            data={subCategories}
            keyExtractor={item => String(item.id)}
            renderItem={renderItem}
            contentContainerStyle={styles.listContainer}
            ListEmptyComponent={
              <View style={styles.centered}>
                <Text style={styles.emptyText}>
                  No sub-categories found for this division.
                </Text>
              </View>
            }
          />
          <View style={styles.horizontal}>
            <Button text={CONSTANTS.CONTINUE} onPress={handleContinue} />
          </View>
          <LoaderModal
            visible={visible}
            message={t(i18nKey.LOADERMSG.SUB_CATEGORIES)}
          />
        </>
      )}
    </>
  );
};

export default withGradientBG(SubCategory);

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: METRICS.moderateScale(20),
  },
  listContainer: {
    paddingVertical: METRICS.verticalScale(10),
  },
  rowItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: METRICS.verticalScale(16),
    paddingHorizontal: METRICS.scale(20),
    borderBottomWidth: METRICS.verticalScale(1),
    borderBottomColor: COLORS.GRAY_30,
  },
  rowText: {
    fontSize: METRICS.moderateScale(15),
    color: COLORS.ICON_BLACK,
    fontWeight: '400',
  },
  selectedRowText: {
    color: COLORS.GRADIENT_2,
    fontWeight: '600',
  },
  circle: {
    width: METRICS.scale(26),
    height: METRICS.scale(26),
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: METRICS.scale(13),
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleSelected: {
    width: METRICS.scale(26),
    height: METRICS.scale(26),
    borderRadius: METRICS.scale(13),
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: COLORS.INACTIVE_ICON,
    fontSize: METRICS.moderateScale(14),
  },
  horizontal: {
    paddingHorizontal: METRICS.scale(30),
  },
});
