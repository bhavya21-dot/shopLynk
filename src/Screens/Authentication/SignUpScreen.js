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
} from 'react-native';
import React, { useState, useRef, useMemo, useEffect } from 'react';
import { withGradientBG } from '../../Components/HOC';
import MCoIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import {
  Header,
  FormInput,
  Divider,
  SocialBtn,
  Footer,
  Button,
} from '../../Components/Common';
import { googleAuth, apiService } from '../../Helpers';
import { useDispatch, useSelector } from 'react-redux';
import {
  setAuthData,
  setGuest,
  signUpRequest,
} from '../../Redux/Slices/authSlice';
import ImageCropPicker from 'react-native-image-crop-picker';
import { COLORS, METRICS } from '../../Config/AppStyling';
import { CONSTANTS } from '../../Config/Constants';
import { LoaderModal, PickerModal, StatusModal } from '../../Components/Modals';
import { navigate, replace } from '../../Helpers/Navigation';
import { validateEmail } from '../../Helpers/Validator';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../i18n/locales/keys';

const SignUpScreen = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { user, isGuest, signUpRes } = useSelector(state => state.auth);
  const authState = useSelector(state => state.auth);
  console.log('Auth State: ', authState);
  console.log('User Data in SignUp: ', user);
  console.log('Sign Up REs: ', signUpRes);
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
    { label: 'Prefer Not To Say', value: 'Prefer Not To Say' },
  ];

  const handleGuest = () => {
    if (!isGuest) {
      dispatch(setGuest());
      replace(CONSTANTS.NAV.MAIN);
    }
  };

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
        console.log('SignUp screen PFP: ', selectedImage);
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
        console.log('Selected Image from camera: ', selectedImage);
      })
      .catch(error => {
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
      Alert.alert(
        'Agreement required',
        'Please accept the Terms and Conditions',
      );
      return;
    }
    if (!isOver18) {
      Alert.alert(
        'Underage',
        'Sorry! You cannot register if your age is less than 18 Years',
      );
      return;
    }

    const signupFormdata = new FormData();
    signupFormdata.append('email', email.trim());
    signupFormdata.append('password', password);
    signupFormdata.append('name', name);
    signupFormdata.append('profile_picture', selectedImage);

    signupFormdata.append('is_above_specified_age', isOver18 ? 1 : 0);
    signupFormdata.append('login_type', 0);
    const genderId = gender === 'Male' ? 1 : gender === 'Female' ? 2 : 3;
    signupFormdata.append('gender', genderId);

    dispatch(signUpRequest(signupFormdata));
  };

  useEffect(() => {
    if (!signUpRes) return;

    const { status, response } = signUpRes;

    if (status === 'NULL') {
      setVisible(true);
    } else if (status === 'SUCCESS') {
      dispatch(setAuthData({ user: user, token: response.token }));
      setVisible(false);
      navigate(CONSTANTS.NAV.PHONE, {
        userToken: response.token,
        userData: user,
      });
    } else if (status === 'FAILED') {
      setVisible(false);
      Alert.alert(
        'Registration Failed',
        response.message || 'Something went wrong',
      );
      console.log(JSON.stringify(response, null, 2)),
        console.log('Error Message: ', response.message),
        console.log('Code: ', response.code);
    }
  }, [signUpRes]);

  const handleGoogleSignUp = async () => {
    try {
      setVisible(true);
      const data = await googleAuth();
      console.log('Data from Google: ', data);
      const { user } = data;
      console.log('User from Google: ', user);

      const formData = new FormData();

      formData.append('name', user?.name);
      formData.append('email', user?.email);
      formData.append('profile_picture', user?.photo);
      formData.append('social_id', user?.id);
      formData.append('login_type', '3');

      const response = await apiService.socialLogin(formData);
      console.log('SignUp Response: ', response);
      console.log('SignUp Response Token: ', response.token);
      dispatch(setAuthData({ user: user, token: response.token }));
      navigate(CONSTANTS.NAV.PHONE, {
        userData: user,
        userToken: response.token,
      });
      setVisible(false);

      console.log('User in Redux: ', user);
      return response;
    } catch (error) {
      if (error.status === 428) {
        replace(CONSTANTS.NAV.PHONE, {
          userData: user,
          userToken: error.token,
        });
        setVisible(false);
        //dispatch(setAuthData({ token: error.token }));
        console.log('Token received from Social Login API: ', error.token);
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
          backBtn={false}
          isLng={true}
        />
        <View style={styles.mainContainer}>
          {/* Profile Circle */}
          <View style={styles.profileContainer}>
            <View style={styles.profileCircle}>
              {selectedImage ? (
                <Image
                  source={{
                    uri: selectedImage?.uri || null,
                  }}
                  style={styles.image}
                  resizeMode="cover"
                />
              ) : (
                <MCoIcon
                  name="account"
                  size={METRICS.moderateScale(50)}
                  color={COLORS.GRAY_800}
                />
              )}
            </View>
            <TouchableOpacity
              style={styles.profileCamera}
              activeOpacity={0.8}
              onPress={() => setPickerVisible(true)}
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
                <MCoIcon
                  name="camera"
                  size={METRICS.moderateScale(14)}
                  color={COLORS.WHITE}
                />
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <FormInput
            label={t(i18nKey.LABELS.NAME)}
            value={name}
            onChangeText={setName}
            placeholder={t(i18nKey.FORMPLACEHOLDERS.NAME)}
            autoFocus
            onSubmitEditing={() => emailRef.current?.focus()}
            returnKeyType="next"
            showError={showError && !name}
            errorStyle={styles.errorBottom}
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
          />
          {/* Checkbox */}
          <View style={styles.checkboxContainer}>
            <TouchableOpacity
              style={styles.checkbox}
              activeOpacity={0.8}
              onPress={() => setAgreeTerms(!agreeTerms)}
            >
              {agreeTerms ? (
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
                <View style={styles.checkboxEmpty} />
              )}
            </TouchableOpacity>
            <Text style={styles.checkboxLabel}>
              {t(i18nKey.TEXTS.AGREE)}{' '}
              <Text style={styles.bold}>{t(i18nKey.TEXTS.PRIVACYPOLICY)}</Text>{' '}
              {t(i18nKey.TEXTS.AND)}{' '}
              <Text style={styles.bold}>
                {t(i18nKey.TEXTS.TERMSCONDITIONS)}
              </Text>
            </Text>
          </View>
          {/* Over 18 checbox */}
          <View style={styles.over18Container}>
            <TouchableOpacity
              style={styles.checkbox}
              onPress={() => setIsOver18(!isOver18)}
            >
              {isOver18 ? (
                <LinearGradient
                  colors={[
                    COLORS.GRADIENT_1,
                    COLORS.GRADIENT_2,
                    COLORS.GRADIENT_3,
                  ]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.checkboxGradient}
                >
                  <MCoIcon
                    name="check"
                    size={METRICS.moderateScale(14)}
                    color={COLORS.WHITE}
                  />
                </LinearGradient>
              ) : (
                <View style={styles.checkboxEmpty} />
              )}
            </TouchableOpacity>
            <Text style={styles.checkboxLabel}>{t(i18nKey.TEXTS.OVER18)}</Text>
          </View>
          <Button text={t(i18nKey.BUTTONS.CONTINUE)} onPress={handleRegister} />
          <Divider />
          <SocialBtn onPress={handleGoogleSignUp} />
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
  profileCircle: {
    width: METRICS.scale(74),
    height: METRICS.verticalScale(74),
    borderRadius: METRICS.moderateScale(37),
    backgroundColor: COLORS.PINK_0,
    borderWidth: 2,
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
  image: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  profileCamera: {
    position: 'absolute',
    left: METRICS.scale(190),
    bottom: 0,
  },
  cameraGradient: {
    width: METRICS.scale(26),
    height: METRICS.verticalScale(26),
    borderRadius: METRICS.moderateScale(13),
    alignItems: 'center',
    justifyContent: 'center',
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
    fontSize: METRICS.moderateScale(13),
    color: COLORS.SUBTITLE,
    lineHeight: METRICS.verticalScale(18),
    paddingLeft: METRICS.scale(1),
    paddingRight: METRICS.scale(16),
  },
  bold: {
    fontWeight: '700',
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
});
