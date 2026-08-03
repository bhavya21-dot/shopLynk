import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import {
  LoginScreen,
  ForgotPassword,
  SignUpScreen,
  PhoneNumberScreen,
  OtpScreen,
} from './Screens/Authentication';
import { HomeScreen, FilterSettings } from './Screens/Home';
import { ProfileScreen, UpdateProfile } from './Screens/Profile';
import {
  AddProduct,
  CategoriesScreen,
  Product,
  ProductConditions,
  SubCategory,
  ProductOffers,
} from './Screens/Product';
import { AddAddressScreen, ManageAddressScreen } from './Screens/Address';
import Placeholder from './Screens/Placeholder';
import { FloatingBottomNavBar } from './Components/Common';
import { useEffect, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';
import { setAuthData, setLng } from './Redux/Slices/authSlice';
import { apiService, StoreToken } from './Helpers';
import { setAddresses } from './Redux/Slices/addressSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LoadingIndicator } from './Components/Common';
import { CONSTANTS } from './Config/Constants';
import { navigationRef } from './Helpers/Navigation';
import i18next from 'i18next';
import Splash from './Screens/Splash';

const Stack = createNativeStackNavigator();
const Root = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const AuthStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={CONSTANTS.NAV.LOGIN} component={LoginScreen} />
      <Stack.Screen name={CONSTANTS.NAV.SIGNUP} component={SignUpScreen} />
      <Stack.Screen name={CONSTANTS.NAV.OTP} component={OtpScreen} />
      <Stack.Screen
        name={CONSTANTS.NAV.FORGOT_PASS}
        component={ForgotPassword}
      />
      <Stack.Screen name={CONSTANTS.NAV.PHONE} component={PhoneNumberScreen} />
    </Stack.Navigator>
  );
};

const TabStack = () => {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={props => <FloatingBottomNavBar {...props} />}
    >
      <Tab.Screen name={CONSTANTS.NAV.HOME} component={HomeScreen} />
      <Tab.Screen name={CONSTANTS.NAV.CART} component={Placeholder} />
      <Tab.Screen name={CONSTANTS.NAV.PRODUCTS} component={Product} />
      <Tab.Screen name={CONSTANTS.NAV.STORE} component={Placeholder} />
      <Tab.Screen name={CONSTANTS.NAV.PROFILE} component={ProfileScreen} />
    </Tab.Navigator>
  );
};

const Routes = () => {
  const dispatch = useDispatch();
  const { token } = useSelector(state => state.auth);
  const [isGuest, setIsGuest] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showSplash, setShowSplash] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [addressLoaded, setAddressLoaded] = useState(false);
  const access = !!token || isGuest;
  console.log('Is access granted: ', access);

  useEffect(() => {
    const checkToken = async () => {
      try {
        const savedToken = await StoreToken.getToken();
        if (!savedToken) {
          setIsGuest(false);
          setLoading(false);
        }
        const savedLng = await AsyncStorage.getItem('user-language');
        if (savedLng) {
          i18next.changeLanguage(savedLng);
          dispatch(setLng(savedLng));
        }
        if (savedToken) {
          setIsGuest(false);
          dispatch(
            setAuthData({
              token: savedToken,
              user: {
                id: '',
                name: '',
                email: '',
                phone: '',
                gender: '',
                balance: '',
                dob: '',
              },
            }),
          );
        }
      } catch (error) {
        console.log('Error verifying token: ', error);
      } finally {
        setLoaded(true);
        setLoading(false);
        setShowSplash(false);
      }
    };
    checkToken();
  }, [dispatch]);

  useEffect(() => {
    const fetchAddress = async () => {
      if (!token) {
        setAddressLoaded(true);
        setIsGuest(false);
        return;
      }
      try {
        const response = await apiService.getUserAddress(token);
        console.log('');
        const addressData = response?.user_address || response || [];
        console.log('Address Data: ', addressData);

        const formattedAddress = addressData.map(addr => ({
          id: addr.id,
          full_name: addr.full_name || '',
          house_number: addr.house_number || '',
          address: addr.address || '',
          landmark: addr.landmark || '',
          city: addr.city || '',
          state: addr.state || '',
          country: addr.country || '',
          zipCode: addr.zipcode || '',
          latitude: Number(addr.latitude) || 0,
          longitude: Number(addr.longitude) || 0,
        }));
        console.log('Formatted Address: ', formattedAddress);
        dispatch(setAddresses(formattedAddress));
        setAddressLoaded(true);
        setLoading(false);
        setShowSplash(false);
      } catch (error) {
        console.log('Error fetching addresses:', error);
        console.log('Error message:', error?.message);
        setAddressLoaded(true);
        setLoading(false);
        setShowSplash(false);
      }
    };
    fetchAddress();
  }, [dispatch, token]);

  if (showSplash || !loaded) {
    return <Splash onFinish={() => setShowSplash(false)} />;
  }
  return (
    <>
      <NavigationContainer ref={navigationRef}>
        {loading && !addressLoaded ? (
          <LoadingIndicator />
        ) : (
          <Root.Navigator
            screenOptions={{ headerShown: false }}
            initialRouteName={access ? CONSTANTS.NAV.MAIN : CONSTANTS.NAV.AUTH}
          >
            <Root.Screen name={CONSTANTS.NAV.MAIN} component={TabStack} />
            <Root.Screen
              name={CONSTANTS.NAV.UPDATE_PROFILE}
              component={UpdateProfile}
            />
            <Root.Screen
              name={CONSTANTS.NAV.PROFILE_OTP}
              component={OtpScreen}
            />
            <Root.Screen
              name={CONSTANTS.NAV.ADD_ADDRESS}
              component={AddAddressScreen}
            />
            <Root.Screen
              name={CONSTANTS.NAV.MANAGE_ADDRESS}
              component={ManageAddressScreen}
            />
            <Root.Screen
              name={CONSTANTS.NAV.CATEGORIES}
              component={CategoriesScreen}
              options={{ gestureEnabled: false, headerLeft: null }}
            />
            <Root.Screen
              name={CONSTANTS.NAV.ADD_PRODUCT}
              component={AddProduct}
            />
            <Root.Screen
              name={CONSTANTS.NAV.PRODUCT_CONDITION}
              component={ProductConditions}
              options={{ gestureEnabled: false, headerLeft: null }}
            />
            <Root.Screen
              name={CONSTANTS.NAV.PRODUCT_OFFERS}
              component={ProductOffers}
              options={{ gestureEnabled: false, headerLeft: null }}
            />
            <Root.Screen
              name={CONSTANTS.NAV.FILTER}
              component={FilterSettings}
            />
            <Root.Screen
              name={CONSTANTS.NAV.SUB_CATEGORY}
              component={SubCategory}
              options={{ gestureEnabled: false, headerLeft: null }}
            />
            <Root.Screen name={CONSTANTS.NAV.AUTH} component={AuthStack} />
          </Root.Navigator>
        )}
      </NavigationContainer>
    </>
  );
};

export default Routes;
