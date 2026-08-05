import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  FlatList,
  Image,
  Alert,
} from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { withGradientBG } from '../../Components/HOC';
import { LoadingIndicator } from '../../Components/Common';
import { HomeHeader, SearchBar, HomeTitle } from '../../Components/Home';
import {
  NewlyAdded,
  ProductCard,
  CategoryPills,
} from '../../Components/RenderItems';
import { app_icons } from '../../Config/Icons';
import { COLORS, METRICS } from '../../Config/AppStyling';
import { apiService, global } from '../../Helpers';
import { useSelector, useDispatch } from 'react-redux';
import { logout, setGuest } from '../../Redux/Slices/authSlice';
import { VARIABLES } from '../../Config/Variables';
import { CONSTANTS } from '../../Config/Constants';
import { navigate, replace } from '../../Helpers/Navigation';
import { StatusModal } from '../../Components/Modals';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../i18n/locales/keys';
import { categoryRequest, homeRequest } from '../../Redux/Slices/homeSlice';

const HomeScreen = () => {
  const isGuest = useSelector(state => state.auth.isGuest);
  const lng = useSelector(state => state.auth.lng);
  const { homeRes, categoryRes } = useSelector(state => state.home);
  //console.log('isGuest on Home: ', isGuest);
  const dispatch = useDispatch();
  const { t } = useTranslation();
  //console.log('Value of t: ', t(i18nKey.HEADER.CATEGORIES));
  const { token } = useSelector(state => state.auth);
  console.log('Token in Home Screen: ', token);
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [newlyAdded, setNewlyAdded] = useState([]);
  const [userPost, setUserPost] = useState([]);
  const [loading, setLoading] = useState(false);
  //console.log('Home Screen Stack: ', navigation.getParent?.());
  const [categories, setCategories] = useState([]);
  //console.log('Categories on HomeScreen: ', categories);
  const [visible, setVisible] = useState(false);

  const handleLogin = () => {
    replace(CONSTANTS.NAV.AUTH);
    dispatch(setGuest());
  };

  useEffect(() => {
    if (!isGuest) {
      setLoading(true);
      const fetchHomeProducts = async () => {
        try {
          const formData = new FormData();

          formData.append('category_ids', '0');

          dispatch(homeRequest({ category_ids: '0' }));
        } catch (error) {
          if (error.status === 401) {
            dispatch(logout());
            setVisible(true);
            setTimeout(() => {
              setVisible(false);
              replace(CONSTANTS.NAV.AUTH);
            }, 3000);
          } else {
            Alert.alert('Failure', 'Unable to load home products');
            console.log('Error on Home screen: ', error.message);
          }
          return;
        }
      };
      fetchHomeProducts();
    }
  }, [token]);

  useEffect(() => {
    if (!homeRes) return;

    const { status, response } = homeRes;

    if (status === CONSTANTS.RESPONSESTATUS.NULL) {
      setLoading(true);
    } else if (status === CONSTANTS.RESPONSESTATUS.SUCCESS) {
      const trending = response.trending_products;
      setTrendingProducts(trending);

      const newly = response.newly_added;
      setNewlyAdded(newly);

      const user = response.user_post;
      setUserPost(user);
      setLoading(false);
    } else if (status === CONSTANTS.RESPONSESTATUS.FAILED) {
      Alert.alert('Failure', 'Unable to load home products');
      console.log('Error on Home screen: ', response.message);
      setVisible(false);
    }
  }, [homeRes]);

  useEffect(() => {
    if (!categoryRes) return;

    const { status, response } = categoryRes;
    console.log('Response: ', response);

    if (status === CONSTANTS.RESPONSESTATUS.NULL) {
      setLoading(true);
    } else if (
      status === CONSTANTS.RESPONSESTATUS.SUCCESS ||
      CONSTANTS.STATUSCODES.SUCCESS
    ) {
      const categoryArray = response || [];
      console.log('Category Array: ', categoryArray);

      const formattedCategories = categoryArray.map(item => ({
        id: item.id,
        name: item.title_en,
        name_ar: item.title_ar,
        image: `${VARIABLES.BASE_URL}${item.image}`,
      }));
      console.log('Formatted Categories: ', formattedCategories);
      setCategories(formattedCategories);
      setLoading(false);
    } else if (status === CONSTANTS.RESPONSESTATUS.FAILED) {
      Alert.alert('Error', 'Error getting categories from master API');
      console.log('Error for master API: ', response.message);
      setLoading(false);
    }
  }, [categoryRes]);

  useEffect(() => {
    dispatch(categoryRequest({ category_id: '0' }));
  }, [dispatch]);

  const handleFilter = () => {
    if (!isGuest) {
      navigate(CONSTANTS.NAV.FILTER);
    }
  };
  const setLng = () => {
    if (lng === 'en') {
      return false;
    } else {
      return true;
    }
  };

  const renderProductCard = useCallback(
    ({ item }) => {
      return <ProductCard item={item} />;
    },
    [t, setLng],
  );
  const renderNewlyAdded = useCallback(
    ({ item }) => {
      return <NewlyAdded item={item} />;
    },
    [t, setLng],
  );
  const renderPills = useCallback(
    ({ item }) => {
      return <CategoryPills item={item} lng={lng} />;
    },
    [t, setLng],
  );

  const [search, setSearch] = useState('');
  //const username = route.params?.username;

  const renderGuestPlaceholder = useCallback(() => {
    if (isGuest) {
      return (
        <View style={styles.body}>
          <Image
            source={app_icons.emptyHome}
            resizeMode="cover"
            style={styles.emptyImage}
          />
          <Text style={styles.placeholderText}>
            {t(i18nKey.GUEST.PLACEHOLDER3)}
            <Text
              style={[styles.placeholderText, styles.link]}
              onPress={handleLogin}
            >
              {t(i18nKey.GUEST.ADDACC)}
            </Text>{' '}
            {t(i18nKey.GUEST.USEAPP)}
          </Text>
        </View>
      );
    } else {
      return (
        <>
          <HomeTitle
            titleText={t(i18nKey.HEADER.CATEGORIES)}
            onPress={() => navigate(CONSTANTS.NAV.CATEGORIES)}
          />
          <View style={styles.listWrapper}>
            <FlatList
              data={categories}
              keyExtractor={item => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              renderItem={renderPills}
              contentContainerStyle={styles.contentContainerStyle}
            />
          </View>
          <HomeTitle titleText={t(i18nKey.HEADER.TRENDING)} />
          <View style={styles.listWrapper}>
            <FlatList
              data={trendingProducts}
              keyExtractor={item => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              renderItem={renderProductCard}
            />
          </View>

          <HomeTitle titleText={t(i18nKey.HEADER.NEWLYADDED)} />
          <FlatList
            data={newlyAdded}
            keyExtractor={item => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            renderItem={renderNewlyAdded}
          />

          <HomeTitle titleText={t(i18nKey.HEADER.USERPOST)} />
          <FlatList
            data={userPost}
            keyExtractor={item => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            renderItem={renderProductCard}
          />
        </>
      );
    }
  }, [
    isGuest,
    newlyAdded,
    trendingProducts,
    userPost,
    t,
    categories,
    renderPills,
    renderProductCard,
    renderNewlyAdded,
  ]);
  return loading ? (
    <LoadingIndicator />
  ) : (
    <>
      <View style={styles.headerContainer}>
        <HomeHeader isGuest={isGuest} />
        <SearchBar
          search={search}
          setSearch={setSearch}
          onFilter={handleFilter}
        />
      </View>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
        bounces={!isGuest}
      >
        {renderGuestPlaceholder()}
      </ScrollView>
      <StatusModal
        visible={visible}
        message={t(i18nKey.MODAL.SESSION_EXPIRE)}
      />
    </>
  );
};

export default withGradientBG(HomeScreen);

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: METRICS.scale(20),
    paddingBottom: METRICS.verticalScale(110),
  },
  listWrapper: {
    paddingBottom: METRICS.verticalScale(10),
  },
  contentContainerStyle: {
    paddingVertical: METRICS.verticalScale(4),
  },
  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: METRICS.scale(40),
    marginTop: METRICS.verticalScale(60),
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
  floatingWrapper: {
    flex: 1,
    position: 'absolute',
    bottom: METRICS.verticalScale(25),
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  floatongBar: {
    flexDirection: 'row',
    width: '95%',
    height: METRICS.verticalScale(64),
    backgroundColor: COLORS.WHITE,
    borderRadius: METRICS.moderateScale(32),
    paddingHorizontal: METRICS.scale(10),
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: COLORS.SHADOW,
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 16,
    elevation: 8,
  },
  activeTabGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingVertical: METRICS.verticalScale(10),
    paddingHorizontal: METRICS.scale(16),
    borderRadius: METRICS.moderateScale(24),
    height: '95%',
    width: '50%',
  },
  activeTabText: {
    color: COLORS.WHITE,
    fontSize: METRICS.moderateScale(13),
    fontWeight: '700',
    marginLeft: METRICS.scale(6),
    textAlign: 'center',
  },
  inactiveTab: {
    width: METRICS.scale(46),
    height: METRICS.verticalScale(46),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: METRICS.moderateScale(23),
  },
  headerContainer: {
    paddingHorizontal: 20,
  },
  link: {
    color: 'blue',
    textDecorationLine: 'underline',
  },
});
