import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
  Alert,
  Image,
} from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { withGradientBG } from '../../Components/HOC';
import { Header, LoadingIndicator } from '../../Components/Common';
import { METRICS } from '../../Config/AppStyling/Metrics';
import { CATEGORIES_DATA } from '../../Data/CATEGORY_DATA';
import { apiService } from '../../Helpers';
import { VARIABLES } from '../../Config/Variables';
import { COLORS } from '../../Config/AppStyling';
import { CONSTANTS } from '../../Config/Constants';
import { goBack, replace } from '../../Helpers/Navigation';
import { useSelector } from 'react-redux';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { GradientIcon } from '../../Components/Common';
import { LoaderModal } from '../../Components/Modals';
import { i18nKey } from '../../i18n/locales/keys';
import { useTranslation } from 'react-i18next';
import { app_icons } from '../../Config/Icons';

const CategoriesScreen = ({ route }) => {
  const { t } = useTranslation();
  const { selectedCategory } = useSelector(state => state.product.form);
  const { lng } = useSelector(state => state.auth);
  const isArabic = lng === 'ar';
  const fromScreen = route.params?.from;
  const multiSelect = fromScreen === 'Filter';

  const [selectedCategoryId, setSelectedCategoryId] = useState(
    multiSelect ? [] : null,
  );
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [visible, setVisible] = useState(false);

  const handleSelectedCategory = useCallback(
    id => {
      if (multiSelect) {
        setSelectedCategoryId(prev => {
          if (prev.includes(id)) {
            return prev.filter(item => item !== id);
          } else {
            return [...prev, id];
          }
        });
      } else {
        setSelectedCategoryId(id);
      }
    },
    [multiSelect],
  );

  useEffect(() => {
    setLoading(true);
    if (selectedCategory) {
      setSelectedCategoryId(selectedCategory.id);
    }
    const fetchCategories = async () => {
      try {
        const formData = new FormData();
        formData.append('category_id', 0);
        const response = await apiService.fetchCategories(formData);
        const categoryArray = response?.Category || [];

        const formattedCategories = categoryArray.map(item => ({
          id: item.id,
          name: item.title_en,
          name_ar: item.title_ar,
          image: `${VARIABLES.BASE_URL}${item.image}`,
        }));
        setCategories(formattedCategories);
        setLoading(false);
      } catch (error) {
        Alert.alert(
          t(i18nKey.ALERTS.ERROR),
          'Error getting categories from master API',
        );
        goBack();
        console.log('Error for master API: ', error.message);
      }
    };
    fetchCategories();
  }, [isArabic]);

  const handleContinue = () => {
    setVisible(true);
    if (multiSelect ? selectedCategoryId.length === 0 : !selectedCategoryId) {
      Alert.alert('Please select a category');
      setVisible(false);
      return;
    }
    if (multiSelect) {
      const selectedCategories = CATEGORIES_DATA.filter(category =>
        selectedCategoryId.includes(category.id),
      );
      replace(
        CONSTANTS.NAV.FILTER,
        { chosenCategory: selectedCategories },
        { merge: true },
      );
    } else {
      setVisible(true);
      const selectedCategoryObj = categories.find(
        category => category.id === selectedCategoryId,
      );
      replace(CONSTANTS.NAV.ADD_PRODUCT, {
        chosenCategory: selectedCategoryObj,
        chosenCategoryId: selectedCategoryId,
        from: 'AddProduct',
      });
      setVisible(false);
    }
  };

  const renderItem = useCallback(
    ({ item, index }) => {
      const isSelected = multiSelect
        ? selectedCategoryId.includes(item.id)
        : item.id === selectedCategoryId;

      const columnCount = METRICS.CATEGORY_COLUMN_COUNT || 3;
      const isLastColumn = (index + 1) % columnCount === 0;

      return (
        <View style={styles.cellWrapper}>
          <TouchableOpacity
            style={styles.cardContainer}
            activeOpacity={0.8}
            onPress={() => handleSelectedCategory(item.id)}
          >
            <View style={styles.card}>
              <View style={[styles.icon, isSelected && styles.selectedIcon]}>
                <GradientIcon name="category" size={40} Library={Icon} />

                {isSelected && (
                  <View style={styles.checkmarkBadge}>
                    <Text style={styles.checkmarkText}>✓</Text>
                  </View>
                )}
              </View>
              <Text
                style={[
                  styles.categoryLabel,
                  isSelected && styles.labelSelected,
                ]}
                numberOfLines={2}
              >
                {isArabic ? item.name_ar : item.name}
              </Text>
            </View>

            {/* Vertical Divider Image */}
            {!isLastColumn && (
              <Image
                source={app_icons.VERTICALSEPARATOR}
                resizeMode="stretch"
                style={styles.verticalSeparator}
              />
            )}
          </TouchableOpacity>

          <Image
            source={app_icons.HORIZONTALSEPARATOR}
            resizeMode="stretch"
            style={styles.cellHorizontalSeparator}
          />
        </View>
      );
    },
    [selectedCategoryId, isArabic, multiSelect, handleSelectedCategory],
  );

  return (
    <>
      <Header title={CONSTANTS.TITLES.CATEGORIES} back={goBack} />
      {loading ? (
        <LoadingIndicator />
      ) : (
        <FlatList
          data={categories}
          keyExtractor={item => item.id.toString()}
          renderItem={renderItem}
          numColumns={METRICS.CATEGORY_COLUMN_COUNT}
          // ItemSeparatorComponent={() => (
          //   <View style={styles.separator}>
          //     <Image
          //       source={app_icons.HORIZONTALSEPARATOR}
          //       resizeMode="contain"
          //       style={styles.separatorStyle}
          //     />
          //   </View>
          // )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      )}
      <View style={styles.footerContainer}>
        <TouchableOpacity
          style={styles.continueBtn}
          onPress={handleContinue}
          activeOpacity={0.9}
        >
          <Text style={styles.continueBtnText}>{CONSTANTS.CONTINUE}</Text>
        </TouchableOpacity>
        <LoaderModal
          visible={visible}
          message={t(i18nKey.LOADERMSG.CATEGORIES)}
        />
      </View>
    </>
  );
};

export default withGradientBG(CategoriesScreen);

const styles = StyleSheet.create({
  cellWrapper: {
    flex: 1,
  },
  cardContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: METRICS.verticalScale(16),
    position: 'relative',
  },
  card: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  icon: {
    width: METRICS.scale(70),
    height: METRICS.verticalScale(70),
    borderRadius: 20,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: METRICS.verticalScale(8),
    alignSelf: 'center',
  },
  selectedIcon: {
    shadowColor: COLORS.GRADIENT_2,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 0,
  },
  checkmarkBadge: {
    position: 'absolute',
    top: METRICS.verticalScale(-4),
    right: METRICS.scale(-4),
    backgroundColor: COLORS.GREEN,
    width: METRICS.scale(22),
    height: METRICS.scale(22),
    borderRadius: METRICS.scale(11),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.WHITE,
  },
  checkmarkText: {
    color: COLORS.WHITE,
    fontSize: METRICS.moderateScale(11),
    fontWeight: '900',
  },
  categoryLabel: {
    fontSize: METRICS.moderateScale(12),
    fontWeight: '500',
    color: '#8e96a3',
    textAlign: 'center',
    lineHeight: METRICS.verticalScale(15),
    paddingHorizontal: METRICS.scale(4),
  },
  labelSelected: {
    color: COLORS.ICON_BLACK,
    fontWeight: '700',
  },
  verticalSeparator: {
    position: 'absolute',
    right: 0,
    top: '10%',
    height: '80%',
    width: 2,
  },
  separator: {
    width: '130%',
    alignItems: 'flex-start',
    marginVertical: METRICS.verticalScale(4),
  },
  separatorStyle: {
    width: '100%',
    height: 1,
  },
  listContent: {
    paddingVertical: METRICS.verticalScale(10),
    paddingBottom: METRICS.verticalScale(90), // Spacing to avoid bottom fixed button overlap
  },
  footerContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: METRICS.scale(24),
    paddingVertical: METRICS.verticalScale(20),
    backgroundColor: 'transparent',
  },
  continueBtn: {
    backgroundColor: COLORS.GRADIENT_2,
    borderRadius: METRICS.moderateScale(25),
    height: METRICS.verticalScale(52),
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.GRADIENT_2,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  continueBtnText: {
    color: COLORS.WHITE,
    fontSize: METRICS.moderateScale(16),
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  cellHorizontalSeparator: {
    width: '100%',
    height: 2,
  },
});
