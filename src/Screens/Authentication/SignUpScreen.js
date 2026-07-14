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
import React, { useState, useRef } from 'react';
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
import { setAuthData, setGuest } from '../../Redux/Slices/authSlice';
import ImageCropPicker from 'react-native-image-crop-picker';
import { COLORS, METRICS } from '../../Config/AppStyling';
import { CONSTANTS } from '../../Config/Constants';
import { LoaderModal, PickerModal, StatusModal } from '../../Components/Modals';

const SignUpScreen = ({ navigation }) => {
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

  const genderOptions = [
    { label: 'Male', value: 'Male' },
    { label: 'Female', value: 'Female' },
    { label: 'Prefer Not To Say', value: 'Prefer Not To Say' },
  ];

  const isEmailValid = () => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const cleanEmail = email.trim();

    if (!cleanEmail) {
      return;
    }
    if (!emailRegex.test(cleanEmail)) {
      Alert.alert(
        'Invalid email',
        'Please enter a valid email (e.g. user@example.com)',
      );
      return;
    }
    setEmail(cleanEmail);
  };

  const handleGuest = () => {
    if (!isGuest) {
      dispatch(setGuest());
      navigation.replace(CONSTANTS.NAV.MAIN);
    }
  };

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
      })
      .catch(error => {
        if (error.message !== 'User cancelled image selection') {
          setError(true);
          setMessage(error?.message);
          setStatusVisible(true);
          setTimeout(() => {
            setStatusVisible(false);
          }, 2000);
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
        console.log('Selected Image from camera: ', selectedImage);
      })
      .catch(error => {
        if (error.message !== 'User cancelled image selection') {
        }
      });
  };

  // const handleUpload = () => {
  //   if (!selectedImage) {
  //     Alert.alert('No image selected', 'Please select a image to upload');
  //     return;
  //   }
  //   const imageData = new FormData();

  //   imageData.append('name', 'Product Name Example');

  //   const imageFile = {
  //     uri: selectedImage.path,
  //     name: selectedImage.path.split('/').pop || 'image_file.png',
  //     type: selectedImage.mime,
  //   };
  //   imageData.append('image', imageFile);
  // };

  const handleRegister = async () => {
    if (!email || !password || !name || !gender) {
      Alert.alert('Missing Fields', 'Please fill in all the fields');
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
        'Failed',
        'Sorry! You cannot register if your age is less than 18 Years',
      );
      return;
    }

    // if (!selectedImage) {
    //   Alert.alert(
    //     'Image not selected',
    //     'Please select a profile photo to upload',
    //   );
    //   return;
    // }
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
        Alert.alert(
          'Success',
          'Account created, please verify your phone number.',
        );
        console.log('Sign Up screen response: ', response);
        navigation.navigate(CONSTANTS.NAV.PHONE, { userToken: response.token });
        setVisible(false);
      }
    } catch (error) {
      Alert.alert(
        'Registration Failed',
        error.message || 'Something went wrong',
      );
      console.log(JSON.stringify(error, null, 2)),
        console.log('Error Message: ', error.message),
        console.log('Code: ', error.code);
    }
  };

  const handleGoogleSignUp = async () => {
    try {
      setVisible(true);
      const data = await googleAuth();
      const { user } = data;

      const formData = new FormData();

      formData.append('name', user.name);
      formData.append('email', user.email);
      formData.append('profile_picture', user.photo);
      formData.append('social_id', user.id);
      formData.append('login_type', '3');

      const response = await apiService.socialLogin(formData);
      Alert.alert('Success', 'You have been registered socially using Google');
      console.log('SignUp Response: ', response);
      console.log('SuignUp Response Token: ', response.token);
      dispatch(setAuthData({ user: user, token: response.token }));
      console.log('User in Redux: ', user);
      return response;
    } catch (error) {
      if (error.status === 428) {
        navigation.replace(CONSTANTS.NAV.PHONE, {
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
          title={CONSTANTS.TITLES.SIGN_UP}
          subtitle={CONSTANTS.SUBTITLES.SIGNUP_SUBTITLE}
          backBtn={false}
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
            label="Name"
            value={name}
            onChangeText={setName}
            placeholder="e.g. abcdef"
            autoFocus
            onSubmitEditing={() => emailRef.current?.focus()}
            returnKeyType="next"
          />
          <FormInput
            ref={emailRef}
            label="Email ID"
            value={email}
            onChangeText={setEmail}
            placeholder="e.g. abc@gmail.com"
            onSubmitEditing={() => passwordRef.current?.focus()}
            returnKeyType="next"
          />
          <FormInput
            label="Gender"
            value={gender}
            onChangeText={setGender}
            placeholder="e.g. Male / Female"
            isDropdown={true}
            dropdownData={genderOptions}
          />
          <FormInput
            ref={passwordRef}
            label="Passowrd"
            value={password}
            onChangeText={setPassowrd}
            placeholder="e.g. password123"
            isPassword={true}
            passwordVisible={passwordVisible}
            setPasswordVisible={setPasswordVisible}
            onSubmitEditing={() => Keyboard.dismiss()}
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
              {CONSTANTS.AGREEMENT}{' '}
              <Text style={styles.bold}>{CONSTANTS.PRIVACY_POLICY}</Text>{' '}
              {CONSTANTS.AND}{' '}
              <Text style={styles.bold}>{CONSTANTS.TERMS_CONDITIONS}</Text>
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
            <Text style={styles.checkboxLabel}>{CONSTANTS.OVER_18}</Text>
          </View>
          <Button text={CONSTANTS.CONTINUE} onPress={handleRegister} />
          <Divider />
          <SocialBtn onPress={handleGoogleSignUp} />
          <LoaderModal
            visible={visible}
            message={CONSTANTS.LOADER_MESSAGES.SIGNUP}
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
            text="Already have an account?"
            type="Login"
            onPress={() => navigation.navigate(CONSTANTS.NAV.LOGIN)}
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
});
