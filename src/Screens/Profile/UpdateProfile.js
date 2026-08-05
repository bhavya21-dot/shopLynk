import {
  StyleSheet,
  View,
  TouchableOpacity,
  Image,
  Alert,
  KeyboardAvoidingView,
  Text,
  Platform,
  ScrollView,
} from 'react-native';
import React, { useEffect, useMemo, useState } from 'react';
import { withGradientBG } from '../../Components/HOC';
import { Header, FormInput, Button } from '../../Components/Common';
import {
  CalendarComp,
  LoaderModal,
  PickerModal,
  StatusModal,
} from '../../Components/Modals';
import { RadioButton } from '../../Components/Product';
import MCoIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import {
  resetProfileState,
  updateProfile,
  updateProfileRequest,
} from '../../Redux/Slices/authSlice';
import { COLORS, METRICS } from '../../Config/AppStyling';
import { VARIABLES } from '../../Config/Variables';
import ImageCropPicker from 'react-native-image-crop-picker';
import { CONSTANTS } from '../../Config/Constants';
import { navigate, goBack } from '../../Helpers/Navigation';
import { validateEmail } from '../../Helpers/Validator';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../i18n/locales/keys';

const UpdateProfile = ({ route }) => {
  const { t } = useTranslation();
  const { isEditing } = route.params;
  //console.log('Is Editing? ', isEditing);
  const IMAGE_URI = `${VARIABLES.BASE_URL}upload/users/`;
  const dispatch = useDispatch();
  const { user, token, updateProfileRes } = useSelector(state => state.auth);
  //console.log('User for update screen: ', user);
  const [selectedOption, setSelectedOption] = useState(
    t(i18nKey.RADIOOPTIONS.MALE),
  );
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.contact_number || '');
  const [code, setCode] = useState('+91');
  //console.log('Phone: ', phone);
  const [birthdate, setBirthdate] = useState(user?.birthdate || '');
  //console.log('birthdate: ', birthdate);
  const [profilePhoto, setProfilePhoto] = useState(user?.profile_picture);
  // console.log('Profile Photo: ', profilePhoto);
  // console.log('Redux profile photo object: ', user?.profile_picture);
  const gender = selectedOption == t(i18nKey.RADIOOPTIONS.MALE) ? 1 : 0;
  //console.log('Gender: ', gender);
  const [calendarVisible, setCalendarVisible] = useState(false);
  const [loaderVisible, setLoaderVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [statusModal, setStatusModal] = useState(false);
  const [errorStatus, setErrorStatus] = useState(false);
  const [errorMsg, setErrorMsg] = useState(t(i18nKey.MODAL.PROFILE));
  const [showError, setShowError] = useState(false);

  const checkPhoneChange = useMemo(() => {
    return phone.trim() != (user?.contact_number).trim();
  }, [phone, user?.contact_number]);

  const isNewPhone = useMemo(() => {
    return checkPhoneChange ? 1 : 0;
  }, [checkPhoneChange]);
  //console.log('Is New Phone: ', isNewPhone);

  const handleOptionChange = value => {
    //console.log('Dispatched value: ', value);
    setSelectedOption(value);
    dispatch(updateProfile({ gender: gender }));
  };
  //console.log('Selected Gender: ', selectedOption);

  const openCalendar = () => {
    setCalendarVisible(true);
  };

  const handleCamera = () => {
    ImageCropPicker.openCamera({
      width: 1200,
      height: 1200,
      cropping: true,
      mediaType: 'photo',
    })
      .then(image => {
        setProfilePhoto({
          uri: image.path.startsWith('file://')
            ? image.path
            : `file://${image.path}`,
          name: image.filename,
          type: image.mime,
        });
        dispatch(updateProfile({ profile_picture: profilePhoto }));
        setModalVisible(false);
      })
      .catch(error => {
        if (error.message !== 'User cancelled image selection') {
          console.log('Cover Pick Error: ', error.message);
          setModalVisible(false);
        }
      });
  };

  const handleProfilePic = () => {
    ImageCropPicker.openPicker({
      width: 1200,
      height: 1200,
      cropping: true,
      mediaType: 'photo',
    })
      .then(image => {
        setProfilePhoto({
          uri: image.path.startsWith('file://')
            ? image.path
            : `file://${image.path}`,
          name: image.filename,
          type: image.mime,
        });
        console.log('Profile Photo: ', profilePhoto);
        dispatch(updateProfile({ profile_picture: profilePhoto }));
        setModalVisible(false);
      })
      .catch(error => {
        if (error.message !== 'User cancelled image selection') {
          console.log('Cover Pick Error: ', error.message);
          setModalVisible(false);
        }
      });
  };

  const isFormValid = useMemo(() => {
    return name.length > 0 && validateEmail(email.trim()) && phone;
  }, [name, email, phone]);

  const isDataChanged = useMemo(() => {
    if (isEditing) {
      return (
        user?.birthdate !== birthdate ||
        user?.name !== name ||
        user?.email !== email.trim() ||
        user?.contact_number !== phone ||
        user?.profile_picture !== profilePhoto ||
        user?.gender !== gender
      );
    }
  }, [birthdate, name, email, phone, profilePhoto, gender]);
  //console.log('Has the data been changed? ', isDataChanged());

  const handleSave = () => {
    if (!isFormValid) {
      setShowError(true);
      return;
    }

    const formData = new FormData();
    formData.append('name', name);
    formData.append('contact_number', phone);
    formData.append('birthdate', birthdate);
    formData.append('gender', gender);
    formData.append('is_new_phone', isNewPhone);
    formData.append('country_code', '+91');

    if (profilePhoto) {
      const photoObject =
        typeof profilePhoto === 'object'
          ? profilePhoto
          : {
              uri: profilePhoto.startsWith('http')
                ? profilePhoto
                : `${IMAGE_URI}${profilePhoto}`,
              name: 'profile.jpg',
              type: 'image/jpeg',
            };
      formData.append('profile_picture', photoObject);
    }

    setLoaderVisible(true);
    dispatch(updateProfileRequest(formData));
  };

  useEffect(() => {
    if (!updateProfileRes) return;

    const { status, response } = updateProfileRes;
    console.log('Response in Update: ', response);

    if (
      status === CONSTANTS.RESPONSESTATUS.SUCCESS ||
      status === CONSTANTS.STATUSCODES.SUCCESS
    ) {
      setLoaderVisible(false);

      if (isNewPhone === 1) {
        navigate(CONSTANTS.NAV.OTP, { userToken: token });
      } else {
        console.log('Response for Edit Profile: ', response?.user);
        if (response?.user) {
          dispatch(updateProfile(response.user));
        }
        goBack();
      }
    } else if (status !== CONSTANTS.RESPONSESTATUS.SUCCESS) {
      setLoaderVisible(false);

      if (response?.message.includes('428')) {
        navigate(CONSTANTS.NAV.PROFILE_OTP, {
          countryCode: code,
          contactNumber: phone,
          from: 'update',
        });
        return;
      }

      setErrorStatus(true);
      setErrorMsg(
        response?.message.includes('428') ? null : 'Failed to update profile.',
      );
      setTimeout(() => {
        setStatusModal(true);
      }, 800);
    }
  }, [updateProfileRes]);

  useEffect(() => {
    return () => {
      dispatch(resetProfileState());
    };
  }, [dispatch]);

  const handleBack = () => {
    if (isDataChanged) {
      Alert.alert('Are you sure?', 'Any unsaved changes will be lost', [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Yes',
          style: 'destructive',
          onPress: () => {
            goBack();
          },
        },
      ]);
    } else {
      goBack();
    }
  };
  return (
    <>
      <Header
        title={t(i18nKey.HEADER.EDITPROFILE)}
        styleForBottom={{ marginBottom: 0 }}
        back={handleBack}
      />

      <View style={styles.profileContainer}>
        <View style={styles.profileCircle}>
          {profilePhoto ? (
            <Image
              source={{
                uri:
                  profilePhoto?.uri || `${IMAGE_URI}${user?.profile_picture}`,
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
          onPress={() => setModalVisible(true)}
        >
          <LinearGradient
            colors={[COLORS.GRADIENT_1, COLORS.GRADIENT_2, COLORS.GRADIENT_3]}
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

      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={
          Platform.OS === CONSTANTS.PLATFORMS.iOS
            ? CONSTANTS.PADDING
            : CONSTANTS.HEIGHT
        }
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          <FormInput
            label={t(i18nKey.LABELS.NAME)}
            value={name}
            onChangeText={setName}
            placeholder={t(i18nKey.FORMPLACEHOLDERS.NAME)}
            showError={showError && !name}
          />
          <FormInput
            label={t(i18nKey.LABELS.EMAIL)}
            value={email}
            onChangeText={setEmail}
            placeholder={i18nKey.FORMPLACEHOLDERS.EMAIL}
            showError={showError && !email.trim()}
            emailValid={validateEmail(email.trim())}
          />
          <FormInput
            label={t(i18nKey.LABELS.PHONE)}
            value={phone}
            onChangeText={setPhone}
            placeholder={t(i18nKey.FORMPLACEHOLDERS.PHONE)}
            keyboardType={CONSTANTS.KEYBOARD.PHONE}
            showError={showError && !phone}
            isPhone={true}
            countryCode={code}
            onCountryChange={code => setCode(code)}
          />
          <FormInput
            label={t(i18nKey.LABELS.DOB)}
            value={birthdate}
            onChangeText={setBirthdate}
            isCalendar={true}
            onCalendarPress={openCalendar}
            placeholder={t(i18nKey.FORMPLACEHOLDERS.DOB)}
          />
          <Text style={styles.label}>{t(i18nKey.LABELS.GENDER)}</Text>
          <RadioButton
            option1={t(i18nKey.RADIOOPTIONS.MALE)}
            option2={t(i18nKey.RADIOOPTIONS.FEMALE)}
            selectedOption={selectedOption}
            onSelect={handleOptionChange}
          />
          <Button
            text={t(i18nKey.BUTTONS.SAVE)}
            onPress={handleSave}
            disabled={!isDataChanged}
          />
        </ScrollView>
        <LoaderModal
          visible={loaderVisible}
          message={t(i18nKey.LOADERMSG.UPDATE_PROFILE)}
        />
        <PickerModal
          visible={modalVisible}
          onCamera={handleCamera}
          onGallery={handleProfilePic}
          onClose={() => setModalVisible(false)}
        />
        <StatusModal
          visible={statusModal}
          onClose={() => setStatusModal(false)}
          isError={errorStatus}
          message={errorMsg}
        />
        <CalendarComp
          visible={calendarVisible}
          onClose={() => setCalendarVisible(false)}
          onSelect={day => {
            if (day && day.dateString) {
              setBirthdate(day.dateString);
              console.log('Day String: ', day.dateString);
              setCalendarVisible(false);
            }
          }}
        />
      </KeyboardAvoidingView>
    </>
  );
};

export default withGradientBG(UpdateProfile);

const styles = StyleSheet.create({
  keyboard: {
    flex: 1,
  },
  scroll: {
    flex: 1,
    paddingHorizontal: METRICS.scale(20),
  },
  profileContainer: {
    alignItems: 'center',
    marginBottom: METRICS.verticalScale(45),
  },
  profileCircle: {
    width: METRICS.scale(120),
    height: METRICS.scale(120),
    borderRadius: METRICS.scale(60),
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
    width: METRICS.scale(40),
    height: METRICS.scale(40),
    borderRadius: METRICS.scale(20),
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: METRICS.moderateScale(12),
    color: COLORS.GRAY_800,
    marginBottom: METRICS.verticalScale(20),
  },
});
