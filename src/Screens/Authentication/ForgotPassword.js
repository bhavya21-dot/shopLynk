import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { withGradientBG } from '../../Components/HOC';
import Icon from 'react-native-vector-icons/Ionicons';
import MCoIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Button, FormInput } from '../../Components/Common';
import { apiService } from '../../Helpers';
import { formatTime } from '../../Helpers/DateTimeFormat';
import { replace } from '../../Helpers/Navigation';
import { COLORS, METRICS } from '../../Config/AppStyling';
import { CONSTANTS } from '../../Config/Constants';
import { LoaderModal } from '../../Components/Modals';
import { i18nKey } from '../../i18n/locales/keys';
import { app_icons } from '../../Config/Icons';
import { useTranslation } from 'react-i18next';

export const EmailStep = ({ email, setEmail, onNext, back }) => {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);
  const handleSend = async () => {
    const formData = new FormData();

    formData.append('email', email);

    try {
      setVisible(true);
      const response = await apiService.forgotPasscode(formData);
      console.log('Response for Email in Forget Password: ', response);
      if (response) {
        setVisible(false);
        onNext();
      }
    } catch (error) {
      setVisible(false);
      Alert.alert(
        t(i18nKey.ALERTS.FAILED),
        error.message || 'Unable to find your mail',
      );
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
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={back}>
          <Icon name="arrow-back" size={24} color={COLORS.BLACK} />
        </TouchableOpacity>
        <Text style={styles.title}>{CONSTANTS.TITLES.FORGOT_PASSWORD}</Text>
      </View>
      <Text style={styles.subtitle}>{CONSTANTS.SUBTITLES.MAIL_SUBTITLE}</Text>
      <View style={styles.inputContainer}>
        <FormInput
          iconName={app_icons.EMAIL}
          label={t(i18nKey.LABELS.EMAIL)}
          placeholder={t(i18nKey.FORMPLACEHOLDERS.EMAIL)}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          autoFocus={true}
          returnKeyType="done"
        />
        <LoaderModal
          visible={visible}
          message={CONSTANTS.LOADER_MESSAGES.EMAIL}
        />
      </View>
      <View style={styles.buttonContainer}>
        <Button text={CONSTANTS.SEND} onPress={handleSend} />
      </View>
    </KeyboardAvoidingView>
  );
};

const PasswordStep = ({
  password,
  setPassword,
  onNext,
  back,
  confirmPassword,
  setConfirmPassword,
}) => {
  const { t } = useTranslation();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confrimPasswordVisible, setConfirmPasswordVisible] = useState(false);
  const [visible, setVisible] = useState(false);
  const passwordRef = useRef(null);

  const handleSubmit = () => {
    if (!password || !confirmPassword) {
      Alert.alert(t(i18nKey.ALERTS.FIELDEMPTY), t(i18nKey.ALERTS.EMPTYFILED));
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert(t(i18nKey.ALERTS.MISMATCH), t(i18nKey.ALERTS.PASSMISMATCH));
      return;
    }
    setVisible(true);
    onNext();
    setVisible(false);
  };
  return (
    <KeyboardAvoidingView
      behavior={
        Platform.OS === CONSTANTS.PLATFORMS.iOS
          ? CONSTANTS.PADDING
          : CONSTANTS.HEIGHT
      }
    >
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={back}>
          <Icon
            name="arrow-back"
            size={METRICS.moderateScale(24)}
            color={COLORS.BLACK}
          />
        </TouchableOpacity>
        <Text style={styles.title}>{CONSTANTS.TITLES.NEW_PASS}</Text>
      </View>
      <Text style={styles.subtitle}>{CONSTANTS.SUBTITLES.PASS_SUBTITLE}</Text>
      <View style={styles.inputContainer}>
        {/* <TextInput
            style={styles.textInput}
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!passwordVisible}
            autoFocus
            onSubmitEditing={() => passwordRef.current?.focus()}
          /> */}
        <FormInput
          iconName={app_icons.PASSWORD}
          label={t(i18nKey.LABELS.PASSWORD)}
          placeholder={t(i18nKey.FORMPLACEHOLDERS.PASSWORD)}
          value={password}
          onChangeText={setPassword}
          isPassword={true}
          passwordVisible={passwordVisible}
          setPasswordVisible={setPasswordVisible}
          onSubmitEditing={() => passwordRef.current?.focus()}
          returnKeyType="done"
        />

        <LoaderModal
          visible={visible}
          message={CONSTANTS.LOADER_MESSAGES.PASSWORD}
        />
      </View>
      <View style={styles.inputContainer}>
        <FormInput
          iconName={app_icons.PASSWORD}
          label={t(i18nKey.LABELS.CONFIRMPASSWORD)}
          placeholder={t(i18nKey.FORMPLACEHOLDERS.CONFIRMPASS)}
          ref={passwordRef}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          isPassword={true}
          secureTextEntry={!confrimPasswordVisible}
          returnKeyType="done"
          passwordVisible={confrimPasswordVisible}
          setPasswordVisible={setConfirmPasswordVisible}
        />
      </View>
      <View style={styles.buttonContainer}>
        <Button text={CONSTANTS.SEND} onPress={handleSubmit} />
      </View>
    </KeyboardAvoidingView>
  );
};

export const OtpStep = ({ onVerify, back, onResend }) => {
  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(119);
  const [visible, setVisible] = useState(false);
  const [message, setMesaage] = useState(null);

  const inputRef = useRef([]);

  useEffect(() => {
    if (timer === 0) return;
    const interval = setInterval(() => {
      setTimer(prev => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const handleTextChange = (text, index) => {
    const newOtp = [...otp];
    newOtp[index] = text.slice(-1);
    setOtp(newOtp);

    if (text && index < 3) {
      inputRef?.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (event, index) => {
    if (event.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRef?.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    const fullOTP = otp.join('');

    if (fullOTP.length < 4) {
      Alert.alert(t(i18nKey.ALERTS.OTPINCOMPLETE), t(i18nKey.OTPINCOMPLETE));
      return;
    }
    setMesaage(CONSTANTS.LOADER_MESSAGES.VERIFY_OTP);
    setVisible(true);
    setTimeout(() => {
      onVerify(fullOTP);
    }, 3000);
  };

  const handleResend = async () => {
    if (timer === 0) {
      try {
        setMesaage(CONSTANTS.LOADER_MESSAGES.RESEND_OTP);
        setVisible(true);
        if (onResend) {
          await onResend();
        }
        setTimer(119);
      } catch (error) {
        setVisible(false);
        Alert.alert(t(i18nKey.ALERTS.ERROR), t(i18nKey.ALERTS.FAILOTP));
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
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={back}>
          <Icon
            name="arrow-back"
            size={METRICS.moderateScale(24)}
            color={COLORS.BLACK}
          />
        </TouchableOpacity>
        <Text style={styles.title}>{CONSTANTS.TITLES.VEIFY_CODE}</Text>
      </View>
      <Text style={styles.subtitle}>{CONSTANTS.SUBTITLES.VERIFY_SUBTITLE}</Text>

      <View style={styles.otpContainer}>
        {otp.map((digit, index) => (
          <View
            key={index}
            style={[styles.otpBox, digit ? styles.boxFilled : styles.boxEmpty]}
          >
            <TextInput
              ref={el => (inputRef.current[index] = el)}
              style={styles.otpInput}
              keyboardType={CONSTANTS.KEYBOARD.NUMBER}
              maxLength={1}
              value={digit}
              onChangeText={text => handleTextChange(text, index)}
              onKeyPress={e => handleKeyPress(e, index)}
              placeholder="-"
              placeholderTextColor={COLORS.PLACEHOLDER}
            />
          </View>
        ))}
      </View>

      <View style={styles.timerContainer}>
        <TouchableOpacity onPress={handleResend} disabled={timer > 0}>
          <Text style={[styles.resendText, timer > 0 && styles.resendDisabled]}>
            {CONSTANTS.RESEND}{' '}
            <Text style={styles.countdownText}>{formatTime(timer)}</Text>
          </Text>
        </TouchableOpacity>
      </View>
      <LoaderModal visible={visible} message={message} />

      <View style={styles.buttonContainer}>
        <Button text="Verify" onPress={handleVerify} />
      </View>
    </KeyboardAvoidingView>
  );
};

const ForgotPassword = ({ navigation }) => {
  const [step, setStep] = useState('email');
  const [email, setEmail] = useState('');
  const [password, setPassowrd] = useState('');
  const [confirmPass, setConfirmPass] = useState('');

  const handleBack = () => {
    if (step === 'otp') {
      setStep('password');
    } else if (step === 'password') {
      setStep('email');
    } else if (step === 'email') {
      navigation.goBack();
    }
  };

  const handleFinish = () => {
    //console.log('Password has been reset for: ', email);
    replace(CONSTANTS.NAV.LOGIN);
  };
  return (
    <KeyboardAvoidingView>
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        {step === 'email' && (
          <EmailStep
            email={email}
            setEmail={setEmail}
            onNext={() => setStep('password')}
            back={handleBack}
          />
        )}
        {step === 'password' && (
          <PasswordStep
            password={password}
            setPassword={setPassowrd}
            confirmPassword={confirmPass}
            setConfirmPassword={setConfirmPass}
            onNext={() => setStep('otp')}
            back={handleBack}
          />
        )}
        {step === 'otp' && (
          <OtpStep onVerify={handleFinish} back={handleBack} />
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default withGradientBG(ForgotPassword);

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: METRICS.verticalScale(50),
  },
  backBtn: {
    position: 'absolute',
    left: METRICS.scale(8),
    zIndex: 1,
    padding: METRICS.moderateScale(4),
  },
  title: {
    fontSize: METRICS.moderateScale(18),
    fontWeight: '700',
    color: COLORS.TITLE,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: METRICS.moderateScale(14),
    color: COLORS.SUBTITLE_LIGHT,
    textAlign: 'center',
    lineHeight: METRICS.verticalScale(20),
    paddingHorizontal: METRICS.scale(16),
    marginBottom: METRICS.verticalScale(90),
  },
  scroll: {
    flexGrow: 1,
  },
  inputContainer: {
    marginBottom: METRICS.verticalScale(24),
    paddingHorizontal: METRICS.scale(24),
  },
  inputLabel: {
    fontSize: METRICS.moderateScale(12),
    color: COLORS.GRAY_800,
    marginBottom: METRICS.scale(20),
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.GRAY_350,
    paddingBottom: METRICS.verticalScale(6),
    marginBottom: METRICS.verticalScale(30),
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
  buttonContainer: {
    paddingHorizontal: METRICS.scale(34),
    marginTop: METRICS.verticalScale(60),
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: METRICS.scale(40),
    marginBottom: METRICS.verticalScale(40),
  },
  otpBox: {
    width: METRICS.scale(55),
    borderBottomWidth: 2,
    paddingBottom: METRICS.verticalScale(4),
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxFilled: {
    borderBottomColor: COLORS.GRADIENT_2,
  },
  boxEmpty: {
    borderBottomColor: COLORS.BLUE_GRAY_450,
  },
  otpInput: {
    textAlign: 'center',
    fontSize: METRICS.moderateScale(22),
    fontWeight: '700',
    color: COLORS.TITLE,
    width: '100%',
  },
  timerContainer: {
    alignItems: 'center',
    marginBottom: METRICS.verticalScale(40),
  },
  resendText: {
    fontSize: METRICS.moderateScale(15),
    fontWeight: '700',
    color: COLORS.PURPLE,
  },
  resendDisabled: {
    color: COLORS.PURPLE,
  },
  countdownText: {
    fontWeight: '400',
    color: COLORS.BLACK,
    marginLeft: METRICS.scale(4),
  },
});
