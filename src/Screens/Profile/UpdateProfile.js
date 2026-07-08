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
import React, { useState } from 'react';
import { withGradientBG } from '../../Components/HOC';
import { Header, FormInput, Button } from '../../Components/Common';
import { CalendarComp } from '../../Components/Modals';
import { RadioButton } from '../../Components/Product';
import MCoIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { updateProfile } from '../../Redux/Slices/authSlice';
import { authService } from '../../Helpers';
import { COLORS, METRICS } from '../../Config/AppStyling';
import { VARIABLES } from '../../Config/Variables';
import ImageCropPicker from 'react-native-image-crop-picker';
import { CONSTANTS } from '../../Config/Constants';

const UpdateProfile = ({ navigation }) => {
  const IMAGE_URI = `${VARIABLES.BASE_URL}upload/users/`;
  const dispatch = useDispatch();
  const { user, token } = useSelector(state => state.auth);
  const [selectedOption, setSelectedOption] = useState('Male');
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.contact_number || '');
  const [birthdate, setBirthdate] = useState(user?.birthdate || '');
  console.log('birthdate: ', birthdate);
  const [profilePhoto, setProfilePhoto] = useState(user?.profile_picture);
  // console.log('Profile Photo: ', profilePhoto);
  // console.log('Redux profile photo object: ', user?.profile_picture);
  const gender = user?.gender;
  const [calendarVisible, setCalendarVisible] = useState(false);

  const openCalendar = () => {
    setCalendarVisible(true);
  };

  const goBack = () => {
    navigation.goBack();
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
      })
      .catch(error => {
        if (error.message !== 'User cancelled image selection') {
          console.log('Cover Pick Error: ', error.message);
        }
      });
  };

  // const isEmailValid = () => {
  //   // TODO: Change the email Regex
  //   const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  //   const cleanEmail = email.trim();

  //   if (!cleanEmail) {
  //     Alert.alert('Field Empty', 'Please fill in all the fields');
  //     return;
  //   }
  //   if (!emailRegex.test(cleanEmail)) {
  //     Alert.alert(
  //       'Invalid email',
  //       'Please enter a valid email (e.g. user@example.com)',
  //     );
  //     return;
  //   }
  //   setEmail(cleanEmail);
  // };
  const handleSave = async () => {
    // if (!isEmailValid()) {
    //   Alert.alert('Failure', 'Invalid Email');
    //   return;
    // }
    const formData = new FormData();

    formData.append('name', name);
    formData.append('contact_number', phone);
    formData.append('birthdate', birthdate);
    formData.append('gender', gender);
    formData.append('is_new_phone', 1);
    formData.append('country_code', +91);

    if (profilePhoto) {
      setProfilePhoto({
        uri: `${IMAGE_URI}${profilePhoto}`,
        name: `${profilePhoto}`,
        type: 'image/jpeg',
      });
    }
    formData.append('profile_picture', profilePhoto);

    try {
      const response = await authService.updateProfileDetails(formData, token);
      if (response && response.user) {
        console.log('Response for Edit Profile: ', response.user);
        dispatch(updateProfile(response.user));
        navigation.navigate('ProfileOtp');
      }
    } catch (error) {
      console.log('Error while updating profile: ', error);

      if (error.response) {
        const { status, response } = error.response;
        console.log('Update Profile status: ', status);
        console.log('Update Profile response: ', response);
      }
      if (error.status === 428 && error.Otp) {
        navigation.navigate('ProfileOtp', {
          countryCode: error.Otp.country_code,
          contactNumber: error.Otp.mobile_no,
          from: 'update',
        });
        return;
      }
    }
    Alert.alert('Error updating profile');
  };
  return (
    <>
      <Header
        title="Edit Profile"
        styleForBottom={{ marginBottom: 0 }}
        back={goBack}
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
          onPress={handleProfilePic}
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
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          <FormInput
            label="Name"
            value={name}
            onChangeText={setName}
            placeholder="Enter your name"
          />
          <FormInput
            label="Email ID"
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email ID"
          />
          <FormInput
            label="Phone Number"
            value={phone}
            onChangeText={setPhone}
            placeholder="Enter your phone number"
          />
          <FormInput
            label="Date Of Birth"
            value={birthdate}
            onChangeText={setBirthdate}
            isCalendar={true}
            onCalendarPress={openCalendar}
            placeholder="Enter you birthdate"
          />
          <Text style={styles.label}>Gender</Text>
          <RadioButton
            option1="Male"
            option2="Female"
            selectedOption={selectedOption}
            setSelectedOption={setSelectedOption}
          />
          <Button text={CONSTANTS.SAVE} onPress={handleSave} />
        </ScrollView>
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

// uri: selectedImage.path.startsWith('file://')
//   ? selectedImage.path
//   : `file://${selectedImage.path}`,
