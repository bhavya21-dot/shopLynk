import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import React, { memo } from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome6';
import { Dropdown } from 'react-native-element-dropdown';
import { COLORS, METRICS } from '../../Config/AppStyling';
import { GradientIcon } from '../Common';
import { CONSTANTS } from '../../Config/Constants';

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
    dropdownData = [],
    keyboardType = CONSTANTS.KEYBOARD.EMAIL,
    autoFocus,
    onSubmitEditing,
    returnKeyType = 'default',
    showError = false,
    errorStyle,
    ...props
  }) => {
    return (
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>{label}</Text>
        <View style={styles.inputRow}>
          {iconName && (
            <GradientIcon
              name={iconName}
              size={METRICS.moderateScale(22)}
              Library={Icon}
              style={styles.icon}
            />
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
                style={styles.textInput}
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
                {...props}
              />
            </>
          )}
          {isPassword && !isDropdown && (
            <TouchableOpacity
              onPress={() => setPasswordVisible(!passwordVisible)}
            >
              <Icon
                name={passwordVisible ? 'eye-outline' : 'eye-off-outline'}
                size={METRICS.moderateScale(20)}
                color={COLORS.BLACK_LIGHT}
              />
            </TouchableOpacity>
          )}
          {isCalendar && (
            <TouchableOpacity onPress={onCalendarPress}>
              <GradientIcon
                name="calendar-days"
                Library={FontAwesome}
                size={20}
              />
            </TouchableOpacity>
          )}
        </View>
        {showError && (
          <Text style={[styles.errorText, errorStyle]}>
            {CONSTANTS.REQUIRED}
          </Text>
        )}
      </View>
    );
  },
);

const styles = StyleSheet.create({
  inputLabel: {
    fontSize: METRICS.moderateScale(12),
    color: COLORS.GRAY_800,
    marginBottom: METRICS.verticalScale(20),
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.GRAY_350,
    paddingBottom: METRICS.verticalScale(6),
    marginBottom: METRICS.verticalScale(24),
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
});
