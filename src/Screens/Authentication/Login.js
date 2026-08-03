import {
  StyleSheet,
  Text,
  View,
  KeyboardAvoidingView,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
  Keyboard,
} from 'react-native';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import withGradientBG from '../../Components/HOC/withGradientBG';
import {
  Button,
  Footer,
  Divider,
  FormInput,
  SocialBtn,
} from '../../Components/Common';
import { LoaderModal } from '../../Components/Modals';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { VARIABLES } from '../../Config/Variables';
import { app_icons, app_svgs } from '../../Config/Icons';
import { googleAuth, apiService, StoreToken } from '../../Helpers';
import { useDispatch, useSelector } from 'react-redux';
import { setAuthData, setGuest } from '../../Redux/Slices/authSlice';
import { COLORS, METRICS, Typography } from '../../Config/AppStyling';
import { CONSTANTS } from '../../Config/Constants';
import { navigate, replace } from '../../Helpers/Navigation';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../i18n/locales/keys';

const LoginScreen = () => {
  const isGuest = useSelector(state => state.auth.isGuest);
  //console.log('isGuest: ', isGuest);
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const [email, setEmial] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const passwordRef = useRef(null);
  const [showError, setShowError] = useState(false);

  const [visible, setVisible] = useState(false);

  const Logo = app_svgs.PLACEHOLDER;

  useEffect(() => {
    GoogleSignin.configure({
      webClientId: VARIABLES.WEB_CLIENT_ID,
      iosClientId: VARIABLES.iOS_CLIENT_ID,
      offlineAccess: false,
    });
  }, []);

  const isFormValid = useMemo(() => {
    return email.trim().length > 0 && password.length > 0;
  }, [email, password]);

  const handleGoogle = async () => {
    try {
      setVisible(true);
      const data = await googleAuth();
      const { user } = data;
      console.log('Google Data: ', data);
      const formData = new FormData();

      formData.append('name', user?.name);
      formData.append('email', user?.email);
      formData.append('profile_picture', user?.photo);
      formData.append('social_id', user?.id);
      formData.append('login_type', '3');

      const response = await apiService.socialLogin(formData);
      if (rememberMe === true) {
        await StoreToken.saveToken(response.token);
      }
      dispatch(setAuthData({ token: response.token }));
      replace(CONSTANTS.NAV.MAIN);
      setVisible(false);
      console.log('Login Response: ', response);
      return response;
    } catch (error) {
      setVisible(false);
      Alert.alert(t(i18nKey.ALERTS.FAILED), t(i18nKey.ALERTS.UNABLESOCIAL));
      console.log('Google Auth error: ', error);
      return;
    }
  };

  const handleLogin = async () => {
    const loginFormData = new FormData();
    loginFormData.append('email', email.trim());
    loginFormData.append('password', password);

    if (!isFormValid) {
      setShowError(true);
      return;
    } else {
      try {
        setVisible(true);
        const response = await apiService.login(loginFormData);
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
          replace(CONSTANTS.NAV.MAIN);
          setVisible(false);
        }
      } catch (error) {
        setVisible(false);
        Alert.alert(
          t(i18nKey.ALERTS.LOGINERROR),
          error.message || 'Please try again',
        );
        console.log('Login error: ', error);
      }
    }
  };

  const handleGuest = () => {
    if (!isGuest) {
      dispatch(setGuest());
      replace(CONSTANTS.NAV.MAIN);
    }
  };
  return (
    <KeyboardAvoidingView style={styles.screenContainer}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
        bounces={false}
      >
        <Image
          source={app_icons.MAIN}
          resizeMode="contain"
          style={styles.logo}
        />
        <Text style={styles.subtitle}>
          {t(i18nKey.SUBTITLES.CREDENTIALSUBTITLE)}
        </Text>
        <View style={styles.inputContainer}>
          <FormInput
            label={t(i18nKey.LABELS.EMAIL)}
            iconName={app_icons.EMAIL}
            placeholder={t(i18nKey.FORMPLACEHOLDERS.EMAIL)}
            value={email}
            onChangeText={setEmial}
            autoFocus={true}
            onSubmitEditing={() => passwordRef.current?.focus()}
            returnKeyType="next"
            showError={showError && !email.trim()}
            inputStyle={styles.input}
          />
        </View>
        <View style={styles.aboveBox}>
          <FormInput
            iconName={app_icons.PASSWORD}
            ref={passwordRef}
            label={t(i18nKey.LABELS.PASSWORD)}
            value={password}
            onChangeText={setPassword}
            isPassword={true}
            passwordVisible={passwordVisible}
            setPasswordVisible={setPasswordVisible}
            placeholder={t(i18nKey.FORMPLACEHOLDERS.PASSWORD)}
            onSubmitEditing={() => Keyboard.dismiss()}
            showError={showError && !isFormValid()}
            inputStyle={styles.input}
            returnKeyType="done"
          />
        </View>
        <View style={styles.rowContainer}>
          <TouchableOpacity
            style={styles.checkboxContainer}
            onPress={() => setRememberMe(!rememberMe)}
            activeOpacity={0.8}
          >
            {rememberMe ? (
              <Image
                source={app_icons.REMEMBERTICK}
                resizeMode="contain"
                style={styles.checkIcon}
              />
            ) : (
              <Image source={app_icons.REMEMBERUNTICK} resizeMode="contain" />
            )}
            <Text style={styles.checkboxLabel}>
              {t(i18nKey.TEXTS.REMEMBERME)}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigate(CONSTANTS.NAV.FORGOT_PASS)}
            activeOpacity={0.8}
          >
            <Text style={styles.forgotText}>{t(i18nKey.TEXTS.FORGOTPASS)}</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.padding}>
          <Button
            text={t(i18nKey.BUTTONS.LOGIN)}
            onPress={handleLogin}
            btnHeight={styles.height}
          />
        </View>
        <Divider />
        <View style={styles.socialContainer}>
          <SocialBtn onPress={handleGoogle} />
        </View>
        <LoaderModal visible={visible} message={t(i18nKey.LOADERMSG.LOGIN)} />
        <Footer
          text={t(i18nKey.TEXTS.NOACCOUNT)}
          type={t(i18nKey.BUTTONS.SIGNUP)}
          onPress={() => navigate(CONSTANTS.NAV.SIGNUP)}
          guestBtn={handleGuest}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default withGradientBG(LoginScreen, true);

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: METRICS.scale(24),
    paddingTop: METRICS.verticalScale(75),
    paddingBottom: METRICS.verticalScale(100),
    justifyContent: 'center',
  },
  logo: {
    height: '30%',
    width: '80%',
    alignSelf: 'center',
    marginTop: METRICS.verticalScale(20),
  },
  subtitle: {
    fontSize: Typography.fontSizes.fs15,
    fontFamily: Typography.fontFamily.Primary.Medium,
    color: COLORS.SUBTITLE,
    textAlign: 'center',
    marginBottom: METRICS.verticalScale(60),
  },
  inputContainer: {
    marginBottom: METRICS.verticalScale(10),
  },
  input: {
    fontFamily: Typography.fontFamily.Primary.Medium,
  },
  aboveBox: {
    marginBottom: -12,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: METRICS.scale(1),
    borderBottomColor: COLORS.GRAY_350,
    paddingBottom: METRICS.verticalScale(6),
  },
  errorRow: {
    borderBottomColor: COLORS.RED,
  },
  icon: {
    marginRight: METRICS.scale(10),
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: METRICS.verticalScale(38),
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkboxGradient: {
    width: METRICS.scale(20),
    height: METRICS.verticalScale(20),
    borderRadius: METRICS.scale(6),
    marginRight: METRICS.scale(8),
  },
  checkboxLabel: {
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.Medium,
    color: COLORS.TITLE,
    marginLeft: METRICS.scale(5),
  },
  forgotText: {
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.Medium,
    color: COLORS.TITLE,
  },
  loginButton: {
    borderRadius: METRICS.moderateScale(12),
    overflow: 'hidden',
    marginBottom: METRICS.verticalScale(32),
  },
  loginText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs16,
    fontFamily: Typography.fontFamily.Primary.Medium,
  },
  loginGradient: {
    height: METRICS.verticalScale(60),
    paddingVertical: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: METRICS.moderateScale(20),
    marginBottom: METRICS.verticalScale(20),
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
  errorText: {
    color: COLORS.RED,
    fontSize: 12,
    marginBottom: 10,
    marginTop: 10,
  },
  height: {
    height: METRICS.verticalScale(51),
  },
  padding: {
    paddingHorizontal: METRICS.scale(20),
  },
});
