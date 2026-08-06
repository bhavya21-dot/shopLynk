import {
  StyleSheet,
  View,
  FlatList,
  TouchableOpacity,
  Alert,
  Image,
  Text,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {
  GlobalHeader,
  LoadingIndicator,
  SectionsTabs,
} from '../../Components/Common';
import { withGradientBG } from '../../Components/HOC';
import { ProductCard } from '../../Components/RenderItems';
import { METRICS, COLORS } from '../../Config/AppStyling';
import Icon from 'react-native-vector-icons/Ionicons';
import { apiService } from '../../Helpers';
import { useSelector, useDispatch } from 'react-redux';
import { app_icons } from '../../Config/Icons';
import { setGuest } from '../../Redux/Slices/authSlice';
import { CONSTANTS } from '../../Config/Constants';
import { navigate, replace } from '../../Helpers/Navigation';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../i18n/locales/keys';
import { getProductsRequest } from '../../Redux/Slices/productSlice';

const Product = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { token, isGuest } = useSelector(state => state.auth);
  const { productRes } = useSelector(state => state.product);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(t(i18nKey.RADIOOPTIONS.ACTIVE));
  const [empty, setEmpty] = useState(false);

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>{t(i18nKey.GUEST.PROD_PLACEHOLDER)}</Text>
    </View>
  );
  useEffect(() => {
    if (!isGuest) {
      const formData = new FormData();

      formData.append('product_type', '0');
      formData.append('page', '1');
      dispatch(getProductsRequest(formData));
      //console.log('Seller Products: ', response.product);
    }
  }, [token]);

  useEffect(() => {
    if (!productRes) return;

    const { status, response } = productRes;

    if (status === CONSTANTS.RESPONSESTATUS.NULL) {
      setLoading(true);
    } else if (
      status === CONSTANTS.RESPONSESTATUS.SUCCESS ||
      CONSTANTS.STATUSCODES.SUCCESS
    ) {
      setProducts(response.product);
      setLoading(false);
    } else if (status !== CONSTANTS.RESPONSESTATUS.SUCCESS) {
      if (
        status == CONSTANTS.STATUSCODES.NODATA &&
        response?.message == 'No data was found.'
      ) {
        setEmpty(true);
        setLoading(false);
      }
      console.log('Error fetching seller list: ', error);
      return;
    }
  }, [productRes]);

  const handleNav = () => {
    navigate(CONSTANTS.NAV.ADD_PRODUCT);
  };
  const handleLogin = () => {
    dispatch(setGuest());
    replace(CONSTANTS.NAV.AUTH);
  };
  return (
    <View style={styles.screenWrapper}>
      <GlobalHeader
        title={t(i18nKey.HEADER.PRODUCT)}
        isSearch={true}
        isGrid={true}
      />
      {isGuest ? (
        <View style={styles.body}>
          <Image
            source={app_icons.emptyHome}
            resizeMode="cover"
            style={styles.emptyImage}
          />
          <Text style={styles.placeholderText}>
            {t(i18nKey.GUEST.PLACEHOLDER1)}
            <Text
              style={[styles.placeholderText, styles.link]}
              onPress={handleLogin}
            >
              {t(i18nKey.BUTTONS.LOGIN)}
            </Text>{' '}
            {t(i18nKey.GUEST.USEAPP)}
          </Text>
        </View>
      ) : loading ? (
        <LoadingIndicator />
      ) : empty ? (
        renderEmpty()
      ) : (
        <>
          <SectionsTabs
            option1={t(i18nKey.RADIOOPTIONS.ACTIVE)}
            option2={t(i18nKey.RADIOOPTIONS.SOLD)}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            icon={false}
          />
          <FlatList
            numColumns={2}
            columnWrapperStyle={styles.rowWrapper}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
            data={products}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <View
                style={{
                  width: METRICS.TARGET_CARD_WIDTH,
                  height: METRICS.TARGET_CARD_HEIGHT + 50,
                }}
              >
                <ProductCard
                  item={item}
                  style={styles.productCard}
                  isProductScreen={true}
                  favouriteCount={item.interested_people}
                />
              </View>
            )}
          />
        </>
      )}
      {!isGuest && (
        <TouchableOpacity
          style={styles.floatingBtn}
          activeOpacity={0.8}
          onPress={handleNav}
        >
          <LinearGradient
            colors={[COLORS.GRADIENT_1, COLORS.GRADIENT_2, COLORS.GRADIENT_3]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.btnGradient}
          >
            <Icon
              name="add"
              size={METRICS.moderateScale(28)}
              color={COLORS.WHITE}
            />
          </LinearGradient>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default withGradientBG(Product);

const styles = StyleSheet.create({
  screenWrapper: {
    flex: 1,
  },
  list: {
    paddingHorizontal: METRICS.scale(20),
    paddingTop: METRICS.verticalScale(12),
    paddingBottom: METRICS.verticalScale(100),
  },
  rowWrapper: {
    justifyContent: 'space-between',
    marginBottom: METRICS.verticalScale(16),
  },
  floatingBtn: {
    position: 'absolute',
    bottom: METRICS.verticalScale(80),
    right: METRICS.scale(30),
    height: METRICS.scale(50),
    width: METRICS.scale(50),
    borderColor: COLORS.RED_DARK,
    borderRadius: METRICS.scale(25),
    shadowColor: COLORS.SHADOW,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 4,
  },
  btnGradient: {
    width: METRICS.scale(50),
    height: METRICS.scale(50),
    borderRadius: METRICS.scale(25),
    paddingVertical: METRICS.verticalScale(1),
    alignItems: 'center',
    justifyContent: 'center',
  },
  productCard: {
    height: '100%',
    width: '100%',
  },
  emptyImage: {
    //TODO: Implement flexbox layout instead of hardcoded pixels
    width: METRICS.scale(330),
    height: METRICS.verticalScale(300),
  },
  placeholderText: {
    fontSize: METRICS.moderateScale(13),
    color: COLORS.PLACEHOLDER,
    textAlign: 'center',
    lineHeight: METRICS.verticalScale(18),
    marginTop: METRICS.verticalScale(14),
  },
  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: METRICS.scale(40),
    marginTop: METRICS.verticalScale(60),
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
  link: {
    color: COLORS.BLUE,
    textDecorationLine: 'underline',
  },
});
