import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  FlatList,
  Image,
  Alert,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { withGradientBG } from '../../Components/HOC';
import { LoadingIndicator } from '../../Components/Common';
import { HomeHeader, SearchBar, HomeTitle } from '../../Components/Home';
import CategoryPills from '../../Components/RenderItems/CategoryPills';
import ProductCard from '../../Components/RenderItems/ProductCard';
import NewlyAdded from '../../Components/RenderItems/NewlyAdded';
import { app_logos } from '../../Assets/Icons';
import { COLORS, METRICS } from '../../Config/AppStyling';
import { authService } from '../../Helpers';
import { useSelector, useDispatch } from 'react-redux';
import { logout, setGuest } from '../../Redux/Slices/authSlice';
import { VARIABLES } from '../../Config/Variables';

const CATEGORIES = [
  { id: '1', name: 'All', icon: 'apps-outline', type: 'ion' },
  {
    id: '2',
    name: 'Apparel &\nAccessories',
    icon: 'shirt',
    type: 'ion',
  },
  {
    id: '3',
    name: 'Arts, Crafts\n& Sewing',
    icon: 'brush',
    type: 'ion',
  },
  { id: '4', name: 'Automotive', icon: 'car', type: 'ion' },
];

const HomeScreen = ({ navigation }) => {
  const isGuest = useSelector(state => state.auth.isGuest);
  console.log('isGuest on Home: ', isGuest);
  const dispatch = useDispatch();
  const { token } = useSelector(state => state.auth);
  console.log('Token in Home Screen: ', token);
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [newlyAdded, setNewlyAdded] = useState([]);
  const [userPost, setUserPost] = useState([]);
  const [loading, setLoading] = useState(false);
  //console.log('Home Screen Stack: ', navigation.getParent?.());
  const [categories, setCategories] = useState([]);
  console.log('Categories on HomeScreen: ', categories);

  const handleLogin = () => {
    navigation.replace('Auth');
    dispatch(setGuest());
  };

  {
    !isGuest &&
      useEffect(() => {
        setLoading(true);
        const fetchHomeProducts = async () => {
          try {
            const formData = new FormData();

            formData.append('category_ids', '0');

            const response = await authService.fetchHomeProducts(
              formData,
              token,
            );
            // console.log(
            //   'Response for Home Products: ',
            //   response.home.trending_products,
            // );
            const trending = response.home.trending_products;
            setTrendingProducts(trending);

            const newly = response.home.newlyAdded_products;
            setNewlyAdded(newly);

            const user = response.home.post_user;
            setUserPost(user);
            setLoading(false);
            return response;
          } catch (error) {
            if (error.status === 401) {
              dispatch(logout());
            } else {
              Alert.alert('Failure', 'Unable to load home products');
              console.log('Error on Home screen: ', error.message);
            }
            return;
          }
        };
        fetchHomeProducts();
      }, [token]);

    useEffect(() => {
      const fetchCategories = async () => {
        try {
          const formData = new FormData();
          formData.append('category_id', 0);
          const response = await authService.fetchCategories(formData);
          console.log('Response for master category: ', response?.Category);
          const categoryArray = response?.Category || [];

          const formattedCategories = categoryArray.map(item => ({
            id: item.id,
            name: item.title_en,
            image: `${VARIABLES.BASE_URL}${item.image}`,
          }));
          setCategories(formattedCategories);
        } catch (error) {
          Alert.alert('Error', 'Error getting categories from master API');
          console.log('Error for master API: ', error.message);
        }
      };
      fetchCategories();
    }, []);
  }
  const [search, setSearch] = useState('');
  //const username = route.params?.username;

  const renderGuestPlaceholder = () => {
    if (isGuest) {
      return (
        <View style={styles.body}>
          <Image
            source={app_logos.emptyHome}
            resizeMode="cover"
            style={styles.emptyImage}
          />
          <Text style={styles.placeholderText}>
            Data not shown as you are not logged in. Please{' '}
            <Text
              style={[
                styles.placeholderText,
                { color: 'blue', textDecorationLine: 'underline' },
              ]}
              onPress={handleLogin}
            >
              add an account
            </Text>{' '}
            to use the app
          </Text>
        </View>
      );
    } else {
      return (
        <>
          <HomeTitle titleText="What's Trending" />
          <View style={styles.listWrapper}>
            <FlatList
              data={trendingProducts}
              keyExtractor={item => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              renderItem={({ item }) => <ProductCard item={item} />}
            />
          </View>

          <HomeTitle titleText="Newly Added" />
          <FlatList
            data={newlyAdded}
            keyExtractor={item => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => <NewlyAdded item={item} />}
          />

          <HomeTitle titleText="Post from Users " />
          <FlatList
            data={userPost}
            keyExtractor={item => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => <ProductCard item={item} />}
          />
        </>
      );
    }
  };
  return loading ? (
    <LoadingIndicator size="large" />
  ) : (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
      bounces={!isGuest}
    >
      <HomeHeader isGuest={isGuest} />
      <SearchBar
        search={search}
        setSearch={setSearch}
        onFilter={() => navigation.navigate('Filter')}
      />
      <HomeTitle titleText="Categories" />
      <View style={styles.listWrapper}>
        <FlatList
          data={categories}
          keyExtractor={item => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => <CategoryPills item={item} />}
          contentContainerStyle={styles.contentContainerStyle}
        />
      </View>
      {renderGuestPlaceholder()}
    </ScrollView>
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
});
