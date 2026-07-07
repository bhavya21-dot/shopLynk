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
import { setAuthData } from './Redux/Slices/authSlice';
import { StoreToken } from './Helpers';
import { authService } from './Helpers';
import { setAddresses } from './Redux/Slices/addressSlice';
import { Alert } from 'react-native';
import { LoadingIndicator } from './Components/Common';

const Stack = createNativeStackNavigator();
const Root = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const AuthStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
      <Stack.Screen name="OTP" component={OtpScreen} />
      <Stack.Screen name="ForgotPass" component={ForgotPassword} />
      <Stack.Screen name="Phone" component={PhoneNumberScreen} />
    </Stack.Navigator>
  );
};

const TabStack = () => {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={props => <FloatingBottomNavBar {...props} />}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Cart" component={Placeholder} />
      <Tab.Screen name="Products" component={Product} />
      <Tab.Screen name="Stores" component={Placeholder} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

const Routes = () => {
  const dispatch = useDispatch();
  const { token } = useSelector(state => state.auth);
  const [isGuest, setIsGuest] = useState(false);
  const [loading, setLoading] = useState(true);
  const access = !!token || isGuest;

  useEffect(() => {
    const checkToken = async () => {
      try {
        const savedToken = await StoreToken.getToken();
        if (!savedToken) {
          setIsGuest(false);
          setLoading(false);
        }
        if (savedToken) {
          console.log('Token restored from storage', savedToken);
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

          try {
            const response = await authService.getUserAddress(savedToken);
            console.log('');
            const addressData = response?.user_address || response || [];
            console.log('Address Data: ', addressData);

            const formattedAddress = addressData.map(addr => ({
              id: addr.id,
              name: addr.full_name || '',
              houseNo: addr.house_number || '',
              street: addr.address || '',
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
            setLoading(false);
          } catch (error) {
            console.log('Error fetching addresses:', error);
            console.log('Error message:', error?.message);
            Alert.alert('Error', 'Unable to retrieve your saved addresses.');
          }
        }
      } catch (error) {
        console.error('Error verifying stored token: ', error);
      }
    };
    checkToken();
  }, [dispatch]);
  return (
    <>
      <NavigationContainer>
        {loading ? (
          <LoadingIndicator size="large" />
        ) : (
          <Root.Navigator
            screenOptions={{ headerShown: false }}
            initialRouteName={access ? 'Main' : 'Auth'}
          >
            <Root.Screen name="Main" component={TabStack} />
            <Root.Screen name="UpdateProfile" component={UpdateProfile} />
            <Root.Screen name="ProfileOtp" component={OtpScreen} />
            <Root.Screen name="AddAddress" component={AddAddressScreen} />
            <Root.Screen name="ManageAddress" component={ManageAddressScreen} />
            <Root.Screen name="Categories" component={CategoriesScreen} />
            <Root.Screen name="AddProduct" component={AddProduct} />
            <Root.Screen
              name="ProductCondition"
              component={ProductConditions}
            />
            <Root.Screen name="ProductOffers" component={ProductOffers} />
            <Root.Screen name="Filter" component={FilterSettings} />
            <Root.Screen name="SubCategory" component={SubCategory} />
            <Root.Screen name="Auth" component={AuthStack} />
          </Root.Navigator>
        )}
      </NavigationContainer>
    </>
  );
};

export default Routes;
