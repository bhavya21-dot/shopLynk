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

const Product = ({ navigation }) => {
  const dispatch = useDispatch();
  const { token, isGuest } = useSelector(state => state.auth);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('Active');
  {
    !isGuest &&
      useEffect(() => {
        const fetchProducts = async () => {
          try {
            const formData = new FormData();

            formData.append('product_type', '0');
            formData.append('page', '1');
            const response = await apiService.fetchSellerProducts(
              formData,
              token,
            );
            console.log('Seller Products: ', response.product);
            setProducts(response.product);
            setLoading(false);
            return response.data;
          } catch (error) {
            if (
              error.status === 404 &&
              error.message === 'No data was found.'
            ) {
              setLoading(false);
              return (
                <View style={styles.emptyContainer}>
                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: '600',
                      textAlign: 'center',
                    }}
                  >
                    No Products Found
                  </Text>
                </View>
              );
            }
            Alert.alert('Failure', 'Unable to fetch seller products list');
            console.log('Error fetching seller list: ', error);
            return;
          }
        };
        fetchProducts();
      }, []);
  }

  const toggleSection = section => {
    setActiveTab(prev => ({ ...prev, [section]: !prev[section] }));
  };
  const handleSection = () => {
    if (activeTab === 'Active') {
      setActiveTab('Sold');
    } else if (activeTab === 'Sold') {
      setActiveTab('Active');
    }
  };
  const handleNav = () => {
    navigation.navigate('AddProduct');
  };
  const handleLogin = () => {
    dispatch(setGuest());
    navigation.replace('Auth');
  };
  return (
    <View style={styles.screenWrapper}>
      <GlobalHeader title="Product" isSearch={true} isGrid={true} />
      <SectionsTabs
        option1="Active"
        option2="Sold"
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        icon={false}
      />

      {isGuest ? (
        <View style={styles.body}>
          <Image
            source={app_icons.emptyHome}
            resizeMode="cover"
            style={styles.emptyImage}
          />
          <Text style={styles.placeholderText}>
            Oops! Looks like you are not logged in. Please{' '}
            <Text
              style={[
                styles.placeholderText,
                { color: 'blue', textDecorationLine: 'underline' },
              ]}
              onPress={handleLogin}
            >
              Login
            </Text>{' '}
            to browse your products.
          </Text>
        </View>
      ) : loading ? (
        <LoadingIndicator size="large" />
      ) : (
        <>
          <FlatList
            bounces={false}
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
        </>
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
});
