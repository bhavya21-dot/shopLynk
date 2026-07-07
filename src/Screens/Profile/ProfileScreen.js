import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { withGradientBG } from '../../Components/HOC';
import Icon from 'react-native-vector-icons/Feather';
import IonIcon from 'react-native-vector-icons/Ionicons';
import Entypo from 'react-native-vector-icons/Entypo';
import LinearGradient from 'react-native-linear-gradient';
import { useSelector, useDispatch } from 'react-redux';
import { updateProfile, setGuest } from '../../Redux/Slices/authSlice';
import { authService, StoreToken } from '../../Helpers';
import {
  Button,
  GradientIcon,
  LoadingIndicator,
} from '../../Components/Common';
import { COLORS, METRICS } from '../../Config/AppStyling';
import { VARIABLES } from '../../Config/Variables';
import { logout } from '../../Redux/Slices/authSlice';
import { app_logos } from '../../Assets/Icons';
import { CONSTANTS } from '../../Config/Constants';

const PROFILE_ACTIONS = [
  {
    id: 'addr',
    label: 'Manage Address',
    icon: 'location',
    iconType: 'ion',
    targetRoute: 'ManageAddress',
  },
  {
    id: 'pay',
    label: 'Manage Payments',
    icon: 'card',
    iconType: 'mco',
    targetRoute: 'ManagePayments',
  },
  {
    id: 'rev',
    label: 'My Reviews',
    icon: 'bulb',
    iconType: 'mco',
    targetRoute: 'MyReviews',
  },
  {
    id: 'set',
    label: 'Settings',
    icon: 'settings',
    iconType: 'ion',
    targetRoute: 'Settings',
  },
];

const ProfileScreen = ({ navigation }) => {
  const IMAGE_URI = `${VARIABLES.BASE_URL}upload/users/`;
  const isGuest = useSelector(state => state.auth.isGuest);
  const dispatch = useDispatch();
  const { user, token } = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  //console.log('Profile Screen Stack: ', navigation.getParent?.());

  {
    !isGuest &&
      useEffect(() => {
        let isMounted = true;
        setLoading(true);

        const fetchProfile = async () => {
          if (!token) {
            console.log('User token not found');
            return;
          }
          try {
            const response = await authService.getProfileDetails(token);
            if (response && response.user && isMounted) {
              dispatch(updateProfile(response.user));
              console.log('User in Redux: ', user);
              setLoading(false);
            }
          } catch (error) {
            console.log('Profile Sync Error Details:', error);
            Alert.alert(
              'Sync Error',
              'Could not refresh account details from server.',
            );
          } finally {
            if (isMounted);
          }
        };

        fetchProfile();

        return () => {
          isMounted = false;
        };
      }, [dispatch, token]);
  }

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await StoreToken.removeToken(token);
          dispatch(logout());
          navigation.replace('Auth');
        },
      },
    ]);
  };

  const handleDelete = async () => {
    try {
      const result = await authService.deleteUser(token);
      Alert.alert('Deleted', 'Your account has been deleted');
      await StoreToken.removeToken(token);
      dispatch(logout());
      return result;
    } catch (error) {
      console.log('Error deleting account: ', error.message);
      Alert.alert('Error', 'Unable to delete your account');
      return;
    }
  };
  const handleLogin = () => {
    navigation.replace('Auth');
    dispatch(setGuest());
  };

  const renderIcon = item => (
    <GradientIcon
      name={item.icon}
      size={METRICS.moderateScale(26)}
      Library={IonIcon}
      //style={styles.icon}
    />
  );

  const renderContent = () => {
    if (isGuest) {
      return (
        <View style={styles.body}>
          <Image
            source={app_logos.emptyHome}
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
            to View or Update your profile.
          </Text>
        </View>
      );
    } else {
      return (
        <>
          <View style={styles.profileContainer}>
            <View style={styles.profileCircle}>
              <Image
                source={{
                  uri: `${IMAGE_URI}${user?.profile_picture}`,
                }}
                style={styles.image}
                resizeMode="cover"
              />
            </View>
            <TouchableOpacity
              style={styles.profileCamera}
              activeOpacity={0.8}
              onPress={handleUpdateProfile}
            >
              <LinearGradient
                colors={[
                  COLORS.GRADIENT_1,
                  COLORS.GRADIENT_2,
                  COLORS.GRADIENT_3,
                ]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.cameraGradient}
              >
                <Icon
                  name="edit-3"
                  size={METRICS.moderateScale(14)}
                  color={COLORS.WHITE}
                />
              </LinearGradient>
            </TouchableOpacity>
          </View>
          <Text style={styles.username}>{user.name || 'Fetching...'}</Text>
          <Text style={styles.email}>{user.email || 'Fetching...'}</Text>
          <View style={styles.balanceContainer}>
            <TouchableOpacity activeOpacity={0.9} style={styles.balanceCard}>
              <View style={styles.balanceRow}>
                <GradientIcon
                  name="home"
                  size={METRICS.moderateScale(24)}
                  Library={IonIcon}
                />
              </View>
              <View style={styles.balanceColumn}>
                <View style={styles.innerBalanceRow}>
                  <Entypo
                    name="back-in-time"
                    size={METRICS.moderateScale(18)}
                    color={COLORS.YELLOW}
                    style={styles.right}
                  />
                  <Text style={styles.balanceText}>
                    {user.balance || 2026} INR
                  </Text>
                </View>
                <Text style={styles.balanceLabel}>Available balance</Text>
              </View>
            </TouchableOpacity>
            <View style={styles.gridContainer}>
              {PROFILE_ACTIONS.map(item => (
                <TouchableOpacity
                  key={item.id}
                  activeOpacity={0.85}
                  onPress={() => navigation.navigate(item.targetRoute)}
                  style={styles.pill}
                >
                  <View style={styles.innerPill}>{renderIcon(item)}</View>
                  <Text style={styles.pillLabel} numberOfLines={2}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              ))}
              {user && (
                <Button text={CONSTANTS.LOGOUT} onPress={handleLogout} />
              )}
              <Button text={CONSTANTS.DELETE_ACC} onPress={handleDelete} />
            </View>
          </View>
        </>
      );
    }
  };

  const handleUpdateProfile = () => {
    navigation.navigate('UpdateProfile');
  };
  return (
    <>
      {loading ? (
        <LoadingIndicator size="large" />
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.container}
          bounces={!isGuest}
        >
          <View style={styles.header}>
            <Text style={styles.title}>Profile</Text>
            <Icon
              name="grid"
              size={METRICS.moderateScale(22)}
              color={COLORS.BLACK}
              style={styles.grid}
            />
          </View>
          {renderContent()}
        </ScrollView>
      )}
    </>
  );
};

export default withGradientBG(ProfileScreen);

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingBottom: METRICS.verticalScale(110),
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: METRICS.verticalScale(50),
    marginBottom: METRICS.verticalScale(10),
  },
  title: {
    fontSize: METRICS.moderateScale(18),
    fontWeight: '700',
    color: COLORS.TITLE,
    textAlign: 'center',
  },
  grid: {
    position: 'absolute',
    right: METRICS.moderateScale(8),
    zIndex: 1,
    padding: METRICS.moderateScale(4),
  },
  profileContainer: {
    alignItems: 'center',
    marginBottom: METRICS.verticalScale(5),
  },
  profileCircle: {
    width: METRICS.moderateScale(120),
    height: METRICS.moderateScale(120),
    borderRadius: METRICS.moderateScale(60),
    backgroundColor: COLORS.PINK_0,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.BLACK,
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
    overflow: 'hidden',
  },
  image: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  profileCamera: {
    position: 'absolute',
    right: METRICS.scale(130),
    bottom: METRICS.verticalScale(8),
  },
  cameraGradient: {
    width: METRICS.moderateScale(40),
    height: METRICS.moderateScale(40),
    borderRadius: METRICS.moderateScale(20),
    alignItems: 'center',
    justifyContent: 'center',
  },
  username: {
    fontSize: METRICS.moderateScale(20),
    fontWeight: '700',
    textAlign: 'center',
  },
  email: {
    fontSize: METRICS.moderateScale(14),
    color: COLORS.TITLE,
    textAlign: 'center',
    fontWeight: '500',
    marginTop: METRICS.verticalScale(8),
    marginBottom: METRICS.verticalScale(20),
  },
  balanceContainer: {
    paddingHorizontal: METRICS.scale(20),
  },
  balanceCard: {
    width: '100%',
    height: METRICS.verticalScale(70),
    backgroundColor: COLORS.PINK_5,
    borderRadius: METRICS.moderateScale(24),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: METRICS.scale(20),
    borderWidth: 1,
    borderColor: COLORS.RED_DARK_20,
    marginBottom: METRICS.verticalScale(20),
    shadowColor: COLORS.GRADIENT_2,
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 2,
  },
  balanceRow: {
    width: METRICS.scale(40),
    height: METRICS.verticalScale(40),
    borderRadius: METRICS.moderateScale(12),
    justifyContent: 'center',
    alignItems: 'center',
  },
  balanceColumn: {
    alignItems: 'flex-end',
  },
  innerBalanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  balanceText: {
    fontSize: METRICS.moderateScale(18),
    fontWeight: '800',
    color: COLORS.PURPLE_TEXT,
  },
  balanceLabel: {
    fontSize: METRICS.moderateScale(11),
    color: COLORS.GRAY_600,
    fontWeight: '500',
    marginTop: METRICS.verticalScale(2),
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    width: '100%',
  },
  pill: {
    width: METRICS.PROFILE_PILL_WIDTH,
    height: METRICS.verticalScale(78),
    backgroundColor: COLORS.PINK_5,
    borderRadius: METRICS.moderateScale(24),
    borderWidth: 1,
    borderColor: COLORS.RED_DARK_20,
    marginBottom: METRICS.verticalScale(16),
    overflow: 'hidden',
    shadowColor: COLORS.GRADIENT_2,
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 1,
  },
  pillLabel: {
    flex: 1,
    fontSize: METRICS.moderateScale(13),
    marginLeft: METRICS.scale(12),
    fontWeight: '600',
    color: COLORS.TITLE,
    lineHeight: METRICS.verticalScale(18),
    textAlign: 'right',
    marginRight: METRICS.scale(10),
  },
  right: {
    marginRight: METRICS.scale(4),
  },
  innerPill: {
    flex: 1,
    marginTop: METRICS.verticalScale(15),
    marginLeft: METRICS.scale(20),
    alignItems: 'flex-start',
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
});
