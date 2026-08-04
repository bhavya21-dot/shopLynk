import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Image,
} from 'react-native';
import React, { memo, useState } from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Dropdown } from 'react-native-element-dropdown';
import { COLORS, METRICS, Typography } from '../../Config/AppStyling';
import { CONSTANTS } from '../../Config/Constants';
import { CountryPicker } from 'react-native-country-codes-picker';
import { i18nKey } from '../../i18n/locales/keys';
import { useTranslation } from 'react-i18next';
import { app_icons, app_svgs } from '../../Config/Icons';

export const FormInput = memo(
  ({
    ref,
    value,
    onChangeText,
    label,
    placeholder = CONSTANTS.PLACEHOLDER,
    iconName,
    multiline = false,
    passwordVisible,
    setPasswordVisible,
    isPassword = false,
    isCalendar = false,
    onCalendarPress,
    isDropdown = false,
    isPhone = false,
    isContact = false,
    countryCode = '+91',
    onCountryChange,
    dropdownData = [],
    keyboardType = CONSTANTS.KEYBOARD.EMAIL,
    autoFocus,
    onSubmitEditing,
    returnKeyType = 'default',
    showError = false,
    errorStyle,
    emailValid,
    inputStyle,
    isMandatory = true,
    accessible = true,
    hintText,
    ...props
  }) => {
    const { t } = useTranslation();
    const [showPicker, setShowPicker] = useState(false);
    const [showHint, setShowHint] = useState(false);
    const Ques = app_svgs.QUESTIONMARK;
    return (
      <View style={styles.inputContainer}>
        <View style={styles.labelRow}>
          <Text style={styles.inputLabel}>
            {label} {isMandatory && <Text style={styles.mandate}> *</Text>}{' '}
            {!accessible && (
              <TouchableOpacity
                onPress={() => setShowHint(prev => !prev)}
                style={styles.hintBtn}
                hitSlop={styles.hitslop}
              >
                <Ques width={12} height={12} />
              </TouchableOpacity>
            )}
          </Text>
          {showHint && !accessible && (
            <TouchableOpacity
              style={styles.hintBox}
              onPress={() => setShowHint(false)}
            >
              <Text style={styles.hintText}>{hintText}</Text>
            </TouchableOpacity>
          )}
        </View>
        <View style={[styles.inputRow, showError && styles.errorInput]}>
          {iconName && (
            <Image source={iconName} resizeMode="contain" style={styles.icon} />
          )}
          {isPhone && (
            <TouchableOpacity
              style={styles.phoneCodeBtn}
              onPress={() => setShowPicker(true)}
            >
              <Text style={styles.phonText}>{countryCode}</Text>
              <Icon name="chevron-down" size={14} color={COLORS.ICON_BLACK} />
            </TouchableOpacity>
          )}
          {isDropdown ? (
            <Dropdown
              style={styles.dropdown}
              placeholderStyle={styles.placeholder}
              selectedTextStyle={styles.selected}
              containerStyle={styles.dropdownContainer}
              itemTextStyle={styles.itemText}
              activeColor={COLORS.LIGHT_PURPLE}
              data={dropdownData}
              maxHeight={200}
              labelField="label"
              valueField="value"
              placeholder={placeholder}
              value={value}
              onChange={item => {
                onChangeText(item.value);
              }}
            />
          ) : (
            <>
              <TextInput
                style={[styles.textInput, inputStyle]}
                placeholder={placeholder}
                placeholderTextColor={COLORS.PLACEHOLDER}
                value={value}
                onChangeText={onChangeText}
                keyboardType={keyboardType}
                autoCapitalize="none"
                secureTextEntry={isPassword && !passwordVisible ? true : false}
                multiline={false}
                numberOfLines={5}
                ref={ref}
                onSubmitEditing={onSubmitEditing}
                autoFocus={autoFocus}
                returnKeyType={returnKeyType}
                editable={accessible}
                {...props}
              />
            </>
          )}
          {isPassword && !isDropdown && (
            <TouchableOpacity
              onPress={() => setPasswordVisible(!passwordVisible)}
            >
              <Image
                source={passwordVisible ? app_icons.HIDE : app_icons.SHOW}
                resizeMode="contain"
                //style={styles.icon}
              />
            </TouchableOpacity>
          )}
          {isContact && (
            <TouchableOpacity>
              <Image source={app_icons.USER} resizeMode="contain" />
            </TouchableOpacity>
          )}
          {isCalendar && (
            <TouchableOpacity onPress={onCalendarPress}>
              <Image source={app_icons.CALENDAR} resizeMode="contain" />
            </TouchableOpacity>
          )}
        </View>
        {showError && (
          <Text style={[styles.errorText, errorStyle]}>
            {emailValid === false
              ? CONSTANTS.INVALID_EMAIL
              : t(i18nKey.TEXTS.FIELDREQ, { label: label || 'This' })}
          </Text>
        )}
        {isPhone && (
          <KeyboardAvoidingView
            behavior={
              Platform.OS === CONSTANTS.PLATFORMS.iOS
                ? CONSTANTS.PADDING
                : CONSTANTS.HEIGHT
            }
          >
            <CountryPicker
              show={showPicker}
              onBackdropPress={() => setShowPicker(false)}
              pickerButtonOnPress={item => {
                if (onCountryChange) {
                  onCountryChange(item.dial_code);
                }
                setShowPicker(false);
              }}
              style={{
                modal: styles.modal,
                backdrop: styles.backdrop,
                countryButtonStyles: styles.btnStyles,
                countryName: styles.countryName,
                dialCode: styles.code,
                flag: styles.flag,
              }}
            />
          </KeyboardAvoidingView>
        )}
      </View>
    );
  },
);

const styles = StyleSheet.create({
  inputLabel: {
    fontSize: Typography.fontSizes.fs13,
    fontFamily: Typography.fontFamily.Primary.Medium,
    color: COLORS.TITLE,
    marginBottom: METRICS.verticalScale(20),
    marginTop: METRICS.verticalScale(8),
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.GRAY_350,
    paddingBottom: METRICS.verticalScale(6),
    marginBottom: METRICS.verticalScale(24),
  },
  errorInput: {
    borderBottomColor: COLORS.RED,
  },
  icon: {
    height: METRICS.moderateScale(25),
    width: METRICS.moderateScale(25),
    marginRight: METRICS.scale(10),
  },
  textInput: {
    flex: 1,
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    color: COLORS.BLACK,
    paddingVertical: METRICS.verticalScale(4),
  },
  dropdown: {
    flex: 1,
    height: METRICS.verticalScale(30),
  },
  placeholder: {
    fontSize: METRICS.moderateScale(15),
    color: COLORS.PLACEHOLDER,
  },
  selected: {
    fontSize: METRICS.moderateScale(15),
    color: COLORS.BLACK,
  },
  dropdownContainer: {
    backgroundColor: COLORS.BG_GRADIENT_2,
    borderRadius: 8,
    marginTop: METRICS.verticalScale(2),
    elevation: 3,
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  itemText: {
    fontSize: METRICS.moderateScale(15),
    color: COLORS.BLACK_LIGHT,
  },
  errorText: {
    color: COLORS.RED,
    fontSize: 12,
    marginTop: METRICS.verticalScale(-18),
    marginBottom: METRICS.verticalScale(15),
  },
  phoneCodeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: METRICS.scale(8),
    paddingRight: METRICS.scale(4),
    borderRightWidth: 1,
    borderRightColor: COLORS.GRAY_350,
    height: '100%',
  },
  phonText: {
    fontSize: Typography.fontSizes.fs15,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    color: COLORS.BLACK,
    marginRight: METRICS.scale(4),
  },
  modal: {
    height: METRICS.verticalScale(600),
    backgroundColor: 'transparent',
  },
  backdrop: {
    backgroundColor: COLORS.OVERLAY,
  },
  btnStyles: {
    backgroundColor: COLORS.BG_GRADIENT_2,
    borderRadius: 10,
    marginVertical: 4,
    paddingHorizontal: 12,
  },
  countryName: {
    fontSize: Typography.fontSizes.fs16,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
  },
  code: {
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
  },
  flag: {
    fontSize: Typography.fontSizes.fs20,
  },
  mandate: {
    fontSize: Typography.fontSizes.fs13,
    fontFamily: Typography.fontFamily.Primary.Medium,
    color: COLORS.RED,
  },
  editable: {
    fontSize: Typography.fontSizes.fs12,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  hintBtn: {
    backgroundColor: COLORS.BG_GRADIENT_1,
    width: METRICS.moderateScale(14),
    height: METRICS.moderateScale(14),
    borderRadius: METRICS.moderateScale(7),
    marginLeft: METRICS.scale(6),
    justifyContent: 'center',
    alignSelf: 'center',
  },
  hintBox: {
    position: 'absolute',
    left: METRICS.scale(0),
    top: METRICS.verticalScale(-35),
    width: '80%',
    backgroundColor: COLORS.ICON_BLACK,
    paddingHorizontal: METRICS.scale(10),
    paddingVertical: METRICS.verticalScale(6),
    borderRadius: 6,
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    zIndex: 999,
  },
  hintText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs11,
    fontFamily: Typography.fontFamily.Primary.Medium,
  },
  hitslop: {
    right: 10,
    left: 10,
    top: 10,
    bottom: 10,
  },
});
