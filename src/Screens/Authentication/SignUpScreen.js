import {
  StyleSheet,
  Text,
  View,
  KeyboardAvoidingView,
  TouchableOpacity,
  ScrollView,
  Alert,
  Image,
  Keyboard,
  Platform,
} from 'react-native';
import React, { useState, useRef, useMemo } from 'react';
import { withGradientBG } from '../../Components/HOC';
import MCoIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import {
  Header,
  FormInput,
  Divider,
  SocialBtn,
  Footer,
  Button,
} from '../../Components/Common';
import { googleAuth, apiService, Global } from '../../Helpers';
import { useDispatch, useSelector } from 'react-redux';
import { setAuthData, setGuest } from '../../Redux/Slices/authSlice';
import ImageCropPicker from 'react-native-image-crop-picker';
import { COLORS, METRICS, Typography } from '../../Config/AppStyling';
import { CONSTANTS } from '../../Config/Constants';
import { LoaderModal, PickerModal, StatusModal } from '../../Components/Modals';
import { goBack, navigate, replace } from '../../Helpers/Navigation';
import { validateEmail } from '../../Helpers/Validator';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../i18n/locales/keys';
import { app_icons, app_svgs } from '../../Config/Icons';

const SignUpScreen = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { user, isGuest } = useSelector(state => state.auth);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const emailRef = useRef(null);
  const [gender, setGender] = useState('');
  const [password, setPassowrd] = useState('');
  const passwordRef = useRef(null);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [isOver18, setIsOver18] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const [visible, setVisible] = useState(false);
  const [pickerVisible, setPickerVisible] = useState(false);
  const [statusVisible, setStatusVisible] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState(false);
  const [showError, setShowError] = useState(false);

  const genderOptions = [
    { label: 'Male', value: 'Male' },
    { label: 'Female', value: 'Female' },
  ];

  const handleGuest = () => {
    if (!isGuest) {
      dispatch(setGuest());
      replace(CONSTANTS.NAV.MAIN);
    }
  };

  const Placeholder = app_svgs.PROFILEPLACEHOLDER;

  const isFormValid = useMemo(() => {
    return (
      validateEmail(email.trim()) &&
      name.length > 0 &&
      gender &&
      password.length > 0
    );
  }, [password, email, name, gender]);

  const handleImagePick = () => {
    ImageCropPicker.openPicker({
      width: 300,
      height: 300,
      cropping: true,
      compressImageQuality: 0.8,
    })
      .then(image => {
        setSelectedImage({
          uri: image.path.startsWith('file://')
            ? image.path
            : `file://${image.path}`,
          name: image.filename,
          type: image.mime,
        });
        setPickerVisible(false);
      })
      .catch(error => {
        if (error.message !== 'User cancelled image selection') {
          setError(true);
          setMessage(error?.message);
          setPickerVisible(false);
          setTimeout(() => {
            setStatusVisible(true);
          }, 800);
        }
      });
  };

  const handleCamera = () => {
    ImageCropPicker.openCamera({
      width: 300,
      height: 300,
      cropping: true,
      compressImageQuality: 0.8,
      mediaType: 'photo',
    })
      .then(image => {
        setSelectedImage({
          uri: image.path.startsWith('file://')
            ? image.path
            : `file://${image.path}`,
          name: image.filename,
          type: image.mime,
        });
        setPickerVisible(false);
      })
      .catch(error => {
        setVisible(false);
        if (error.message !== 'User cancelled image selection') {
        }
      });
  };

  const handleRegister = async () => {
    if (!isFormValid) {
      setShowError(true);
      return;
    }
    if (!agreeTerms) {
      Alert.alert(t(i18nKey.ALERTS.AGREEMENT), t(i18nKey.ALERTS.AGREEMENT_REQ));
      return;
    }
    if (!isOver18) {
      Alert.alert(t(i18nKey.ALERTS.UNDERAGE), t(i18nKey.ALERTS.UNDERAGEWAR));
      return;
    }
    navigate(CONSTANTS.NAV.PHONE, { userToke: 'noToken' });

    const signupFormdata = new FormData();
    signupFormdata.append('email', email.trim());
    signupFormdata.append('password', password);
    signupFormdata.append('name', name);
    signupFormdata.append('profile_picture', selectedImage);

    signupFormdata.append('is_above_specified_age', isOver18 ? 1 : 0);
    signupFormdata.append('login_type', 0);
    const genderId = gender === 'Male' ? 1 : gender === 'Female' ? 2 : 3;
    signupFormdata.append('gender', genderId);

    try {
      setVisible(true);
      const response = await apiService.register(signupFormdata);

      if (response && response.token) {
        console.log('Sign Up screen response: ', response);
        dispatch(setAuthData({ user: user, token: response.token }));
        setVisible(false);
        navigate(CONSTANTS.NAV.PHONE, {
          userToken: response.token,
          userData: user,
        });
      }
    } catch (error) {
      setVisible(false);
      Alert.alert(
        'Registration Failed',
        error.message || 'Something went wrong',
      );
      console.log(JSON.stringify(error, null, 2)),
        console.log('Error Message: ', error.message),
        console.log('Code: ', error.code);
      return;
    }
  };

  const handleGoogleSignUp = async () => {
    try {
      setVisible(true);
      const data = await googleAuth();
      const { user } = data;

      const formData = new FormData();
      formData.append('name', user?.name);
      formData.append('email', user?.email);
      formData.append('profile_picture', user?.photo);
      formData.append('social_id', user?.id);
      formData.append('login_type', '3');

      const response = await apiService.socialLogin(formData);
      dispatch(setAuthData({ user: user, token: response.token }));
      navigate(CONSTANTS.NAV.PHONE, {
        userData: user,
        userToken: response.token,
      });
      setVisible(false);
      return response;
    } catch (error) {
      if (error.status === 428) {
        replace(CONSTANTS.NAV.PHONE, {
          userData: user,
          userToken: error.token,
        });
        setVisible(false);
      }
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={
        Platform.OS === CONSTANTS.PLATFORMS.iOS
          ? CONSTANTS.PADDING
          : CONSTANTS.HEIGHT
      }
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <Header
          title={t(i18nKey.HEADER.SIGNUP)}
          subtitle={t(i18nKey.SUBTITLES.SIGNUPSUBTITLE)}
          backBtn={true}
          back={goBack}
          isLng={true}
          styleForBottom={styles.headerBottom}
        />
        <View style={styles.mainContainer}>
          {/* Profile Container */}
          <View style={styles.profileContainer}>
            <View style={styles.avatarWrapper}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setPickerVisible(true)}
                style={styles.profileCircle}
              >
                {selectedImage ? (
                  <Image
                    source={
                      selectedImage
                        ? { uri: selectedImage?.uri }
                        : app_icons.PROFILEPLACEHOLDER
                    }
                    style={styles.image}
                    resizeMode="cover"
                  />
                ) : (
                  <Placeholder
                    height={170}
                    width={170}
                    preserveAspectRatio="xMidYMid meet"
                    viewBox="-20 -18 163 163"
                  />
                )}
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.profileCamera}
                activeOpacity={0.8}
                onPress={() => setPickerVisible(true)}
              >
                <Image
                  source={app_icons.PROFILECAMERA}
                  resizeMode="contain"
                  style={styles.cameraGradient}
                />
              </TouchableOpacity>
            </View>
          </View>

          <FormInput
            isContact={true}
            label={t(i18nKey.LABELS.NAME)}
            value={name}
            onChangeText={setName}
            placeholder={t(i18nKey.FORMPLACEHOLDERS.NAME)}
            autoFocus
            onSubmitEditing={() => emailRef.current?.focus()}
            returnKeyType="next"
            showError={showError && !name}
            errorStyle={styles.errorBottom}
            inputStyle={styles.input}
          />
          <FormInput
            ref={emailRef}
            label={t(i18nKey.LABELS.EMAIL)}
            value={email}
            onChangeText={setEmail}
            placeholder={t(i18nKey.FORMPLACEHOLDERS.EMAIL)}
            onSubmitEditing={() => passwordRef.current?.focus()}
            showError={showError && !validateEmail(email.trim())}
            errorStyle={styles.errorBottom}
            emailValid={validateEmail(email.trim())}
            inputStyle={styles.input}
            returnKeyType="next"
          />
          <FormInput
            label={t(i18nKey.LABELS.GENDER)}
            value={gender}
            onChangeText={setGender}
            placeholder={t(i18nKey.FORMPLACEHOLDERS.GENDER)}
            isDropdown={true}
            dropdownData={genderOptions}
            showError={showError && !gender}
            errorStyle={styles.errorBottom}
            inputStyle={styles.input}
            returnKeyType="next"
          />
          <FormInput
            ref={passwordRef}
            label={t(i18nKey.LABELS.PASSWORD)}
            value={password}
            onChangeText={setPassowrd}
            placeholder={t(i18nKey.FORMPLACEHOLDERS.PASSWORD)}
            isPassword={true}
            passwordVisible={passwordVisible}
            setPasswordVisible={setPasswordVisible}
            onSubmitEditing={() => Keyboard.dismiss()}
            showError={showError && !password}
            errorStyle={styles.errorBottom}
            inputStyle={styles.input}
            returnKeyType="done"
          />

          <View style={styles.checkboxContainer}>
            <TouchableOpacity
              style={styles.checkbox}
              activeOpacity={0.8}
              onPress={() => setAgreeTerms(!agreeTerms)}
            >
              {agreeTerms ? (
                <Image source={app_icons.REMEMBERTICK} resizeMode="contain" />
              ) : (
                <Image source={app_icons.REMEMBERUNTICK} resizeMode="contain" />
              )}
            </TouchableOpacity>
            <Text style={styles.checkboxLabel}>
              {t(i18nKey.TEXTS.AGREE)}{' '}
              <Text style={styles.bold}>{t(i18nKey.TEXTS.PRIVACYPOLICY)}</Text>{' '}
              {t(i18nKey.TEXTS.AND)}
              {'\n'}
              <Text style={styles.bold}>
                {t(i18nKey.TEXTS.TERMSCONDITIONS)}
              </Text>
            </Text>
          </View>

          <View style={styles.over18Container}>
            <TouchableOpacity
              style={styles.checkbox}
              onPress={() => setIsOver18(!isOver18)}
            >
              {isOver18 ? (
                <Image source={app_icons.REMEMBERTICK} resizeMode="contain" />
              ) : (
                <Image source={app_icons.REMEMBERUNTICK} resizeMode="contain" />
              )}
            </TouchableOpacity>
            <Text style={styles.checkboxLabel}>{t(i18nKey.TEXTS.OVER18)}</Text>
          </View>

          <View style={styles.btnPadding}>
            <Button
              text={t(i18nKey.BUTTONS.CONTINUE)}
              onPress={handleRegister}
            />
          </View>
          <Divider />
          <View style={styles.socialContainer}>
            <SocialBtn onPress={handleGoogleSignUp} />
          </View>
          <LoaderModal
            visible={visible}
            message={t(i18nKey.LOADERMSG.SIGNUP)}
          />
          <PickerModal
            visible={pickerVisible}
            onClose={() => setPickerVisible(false)}
            onCamera={handleCamera}
            onGallery={handleImagePick}
          />
          <StatusModal
            visible={statusVisible}
            onClose={() => setStatusVisible(false)}
            error={error}
            message={message}
          />
          <Footer
            text={t(i18nKey.TEXTS.HAVEACCOUNT)}
            type={t(i18nKey.BUTTONS.LOGIN)}
            onPress={() => navigate(CONSTANTS.NAV.LOGIN)}
            guestBtn={handleGuest}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default withGradientBG(SignUpScreen);

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 1,
    paddingBottom: METRICS.verticalScale(30),
  },
  mainContainer: {
    paddingHorizontal: METRICS.scale(28),
  },
  profileContainer: {
    alignItems: 'center',
    marginBottom: METRICS.verticalScale(35),
  },
  avatarWrapper: {
    position: 'relative',
    width: METRICS.moderateScale(70),
    height: METRICS.moderateScale(70),
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileCircle: {
    width: '100%',
    height: '100%',
    borderRadius: METRICS.moderateScale(35),
    backgroundColor: COLORS.PINK_0,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.WHITE,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.BLACK,
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
    overflow: 'hidden',
  },
  input: {
    fontFamily: Typography.fontFamily.Primary.Medium,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholderImg: {
    width: '100%',
    height: '100%',
  },
  profileCamera: {
    position: 'absolute',
    right: -6,
    bottom: -2,
    elevation: 3,
    zIndex: 2,
  },
  cameraGradient: {
    width: METRICS.moderateScale(24),
    height: METRICS.moderateScale(24),
    borderRadius: METRICS.moderateScale(12),
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: METRICS.verticalScale(40),
  },
  checkbox: {
    marginRight: METRICS.scale(12),
    marginTop: METRICS.verticalScale(2),
  },
  checkboxGradient: {
    width: METRICS.scale(22),
    height: METRICS.verticalScale(22),
    borderRadius: METRICS.moderateScale(6),
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxEmpty: {
    width: METRICS.scale(22),
    height: METRICS.verticalScale(22),
    borderRadius: METRICS.moderateScale(6),
    borderWidth: METRICS.scale(1.5),
    borderColor: COLORS.GRAY_350,
    backgroundColor: 'transparent',
  },
  checkboxLabel: {
    fontSize: Typography.fontSizes.fs13,
    fontFamily: Typography.fontFamily.Primary.Medium,
    color: COLORS.SUBTITLE,
    lineHeight: METRICS.verticalScale(18),
    paddingLeft: METRICS.scale(1),
    paddingRight: METRICS.scale(16),
  },
  bold: {
    fontFamily: Typography.fontFamily.Primary.Bold,
  },
  over18Container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: METRICS.verticalScale(35),
  },
  errorBottom: {
    marginBottom: METRICS.verticalScale(10),
  },
  headerBottom: {
    marginBottom: METRICS.verticalScale(25),
  },
  btnPadding: {
    paddingHorizontal: METRICS.scale(20),
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: METRICS.moderateScale(20),
    marginBottom: METRICS.verticalScale(20),
  },
});
