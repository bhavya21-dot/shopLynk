import {
  StyleSheet,
  Text,
  View,
  KeyboardAvoidingView,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import withGradientBG from '../../Components/HOC/withGradientBG';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import { Button, GradientIcon, Footer } from '../../Components/Common';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { VARIABLES } from '../../Config/Variables';
import { app_logos } from '../../Assets/Icons';
import { googleAuth, authService, StoreToken } from '../../Helpers';
import { useDispatch, useSelector } from 'react-redux';
import { setAuthData, setGuest } from '../../Redux/Slices/authSlice';
import { COLORS, METRICS } from '../../Config/AppStyling';

const LoginScreen = ({ navigation, onLogin }) => {
  const isGuest = useSelector(state => state.auth.isGuest);
  console.log('isGuest: ', isGuest);
  const dispatch = useDispatch();
  const [email, setEmial] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  useEffect(() => {
    GoogleSignin.configure({
      webClientId: VARIABLES.WEB_CLIENT_ID,
      iosClientId: VARIABLES.iOS_CLIENT_ID,
      offlineAccess: false,
    });
  }, []);

  const handleGoogle = async () => {
    try {
      const data = await googleAuth();
      const { user } = data;
      console.log('Google Data: ', data);
      const formData = new FormData();

      formData.append('name', user.name);
      formData.append('email', user.email);
      formData.append('profile_picture', user.photo);
      formData.append('social_id', user.id);
      formData.append('login_type', '3');

      const response = await authService.socialLogin(formData);
      Alert.alert('Success', 'You have been logged in socially using Google');
      console.log('Login Response: ', response);
      onLogin(response.token ? response.token : null);
      return response;
    } catch (error) {
      Alert.alert('Failed', 'Unable to login socially');
      console.log('Google Auth error: ', error.message);
      return;
    }
  };

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert(
        'Missing fields',
        'Please enter your credentials to procceed',
      );
      return;
    }
    const loginFormData = new FormData();

    loginFormData.append('email', email.trim());
    loginFormData.append('password', password);

    try {
      const response = await authService.login(loginFormData);
      if (rememberMe === true) {
        await StoreToken.saveToken(response.token);
      }
      if (response && response.token) {
        dispatch(
          setAuthData({
            token: response.token,
            user: response.user || {},
            isGuest: false,
          }),
        );
        navigation.replace('Main');

        Alert.alert('Success', 'Successfully logged in');
      }
    } catch (error) {
      Alert.alert('Login failed', error.message || 'Please try again');
      console.log('Login error: ', error);
    }
  };

  const handleGuest = () => {
    if (!isGuest) {
      dispatch(setGuest());
      navigation.replace('Main');
    }
  };
  return (
    <KeyboardAvoidingView style={styles.screenContainer}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <Image
          source={app_logos.main}
          resizeMode="contain"
          style={styles.logo}
        />
        <Text style={styles.subtitle}>Enter your credentials to continue</Text>
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Email ID</Text>
          <View style={styles.inputRow}>
            <GradientIcon
              name="email-outline"
              size={METRICS.moderateScale(20)}
              Library={Icon}
              style={styles.iconSpace}
            />
            <TextInput
              style={styles.textInput}
              placeholder="Enter your email"
              placeholderTextColor={COLORS.PLACEHOLDER}
              value={email}
              onChangeText={setEmial}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
        </View>
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Password</Text>
          <View style={styles.inputRow}>
            <GradientIcon
              name="lock-outline"
              size={METRICS.moderateScale(20)}
              Library={Icon}
              style={styles.iconSpace}
            />
            <TextInput
              style={styles.textInput}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!passwordVisible}
              placeholder="Enter your password"
            />
            <TouchableOpacity
              onPress={() => setPasswordVisible(!passwordVisible)}
            >
              <Icon
                name={passwordVisible ? 'eye-outline' : 'eye-off-outline'}
                size={METRICS.moderateScale(20)}
                color={COLORS.BLACK_LIGHT}
              />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.rowContainer}>
          <TouchableOpacity
            style={styles.checkboxContainer}
            onPress={() => setRememberMe(!rememberMe)}
            activeOpacity={0.8}
          >
            {rememberMe ? (
              <LinearGradient
                colors={[
                  COLORS.GRADIENT_1,
                  COLORS.GRADIENT_2,
                  COLORS.GRADIENT_3,
                ]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.checkboxGradient}
              />
            ) : (
              <View
                style={[
                  styles.checkboxGradient,
                  { backgroundColor: COLORS.GRAY_350 },
                ]}
              />
            )}
            <Text style={styles.checkboxLabel}>Remember Me</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('ForgotPass')}
            activeOpacity={0.8}
          >
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>
        </View>
        <Button text="Login" onPress={handleLogin} />
        <View style={styles.dividerContainer}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>OR</Text>
          <View style={styles.dividerLine} />
        </View>
        <View style={styles.socialContainer}>
          <TouchableOpacity style={styles.socialBtn} onPress={handleGoogle}>
            <Icon
              name="google"
              size={METRICS.moderateScale(24)}
              color={COLORS.GOOGLE_ICON}
            />
          </TouchableOpacity>
        </View>
        <Footer
          text="Don't have an account? "
          type="SignUp"
          onPress={() => navigation.navigate('SignUp')}
          guestBtn={handleGuest}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default withGradientBG(LoginScreen);

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: METRICS.scale(24),
    paddingVertical: METRICS.verticalScale(80),
    justifyContent: 'center',
  },
  logo: {
    height: '30%',
    width: '100%',
    alignSelf: 'center',
    marginTop: METRICS.verticalScale(20),
  },
  subtitle: {
    fontSize: METRICS.moderateScale(16),
    fontWeight: '600',
    color: COLORS.SUBTITLE,
    textAlign: 'center',
    marginBottom: METRICS.verticalScale(40),
  },
  inputContainer: {
    marginBottom: METRICS.verticalScale(24),
  },
  inputLabel: {
    fontSize: METRICS.moderateScale(12),
    color: COLORS.GRAY_800,
    marginBottom: METRICS.verticalScale(20),
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: METRICS.scale(1),
    borderBottomColor: COLORS.GRAY_350,
    paddingBottom: METRICS.verticalScale(6),
  },
  icon: {
    marginRight: METRICS.scale(10),
  },
  textInput: {
    flex: 1,
    fontSize: METRICS.moderateScale(15),
    color: COLORS.BLACK,
    paddingVertical: METRICS.verticalScale(4),
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: METRICS.verticalScale(36),
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkboxGradient: {
    width: METRICS.scale(20),
    height: METRICS.verticalScale(20),
    borderRadius: METRICS.moderateScale(6),
    marginRight: METRICS.scale(8),
  },
  checkboxLabel: {
    fontSize: METRICS.moderateScale(14),
    color: COLORS.TEXT_GRAY,
  },
  forgotText: {
    fontSize: METRICS.moderateScale(14),
    color: COLORS.TEXT_GRAY,
  },
  loginButton: {
    borderRadius: METRICS.moderateScale(12),
    overflow: 'hidden',
    marginBottom: METRICS.verticalScale(32),
  },
  loginText: {
    color: COLORS.WHITE,
    fontSize: METRICS.moderateScale(16),
    fontWeight: '600',
  },
  loginGradient: {
    height: METRICS.verticalScale(60),
    paddingVertical: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: METRICS.verticalScale(32),
  },
  dividerLine: {
    height: METRICS.verticalScale(1),
    backgroundColor: COLORS.DIVIDER,
  },
  dividerText: {
    marginHorizontal: METRICS.scale(12),
    fontSize: METRICS.moderateScale(12),
    fontWeight: '700',
    color: COLORS.PURPLE_TEXT,
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: METRICS.scale(20),
    marginBottom: METRICS.verticalScale(30),
  },
  socialBtn: {
    width: METRICS.scale(54),
    height: METRICS.verticalScale(54),
    borderRadius: METRICS.moderateScale(27),
    backgroundColor: COLORS.GRAY_50,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.GRAY_350,
  },
  footer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerRow: {
    flexDirection: 'row',
  },
  footerText: {
    fontSize: METRICS.moderateScale(14),
    color: COLORS.TEXT_GRAY,
    marginBottom: METRICS.verticalScale(16),
  },
  signUp: {
    alignItems: 'center',
    fontWeight: '700',
    color: COLORS.BLACK_LIGHT,
  },
  guestBtn: {
    paddingVertical: METRICS.verticalScale(4),
  },
  guestText: {
    fontSize: METRICS.moderateScale(14),
    fontWeight: '600',
    color: COLORS.PURPLE,
  },
  iconSpace: {
    marginRight: METRICS.scale(10),
  },
});
