import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import { COLORS, METRICS, Typography } from '../../Config/AppStyling';
import { app_icons } from '../../Config/Icons';

const RadioButton = ({
  label,
  option1,
  option2,
  option3,
  selectedOption,
  onSelect,
  isMandate = true,
}) => {
  return (
    <>
      {label ? (
        <Text style={styles.label}>
          {label} {isMandate && <Text style={styles.mandate}> *</Text>}
        </Text>
      ) : null}
      <View style={styles.radioList}>
        {[option1, option2, option3].map(
          option =>
            option && (
              <TouchableOpacity
                key={option}
                style={styles.row}
                onPress={() => onSelect(option)}
                activeOpacity={0.8}
              >
                <Image
                  source={
                    selectedOption === option
                      ? app_icons.RADIOON
                      : app_icons.RADIOFF
                  }
                  resizeMode="contain"
                />

                <Text style={styles.optionText}>{option}</Text>
              </TouchableOpacity>
            ),
        )}
      </View>
    </>
  );
};

export default RadioButton;

const styles = StyleSheet.create({
  radioList: {
    marginBottom: METRICS.verticalScale(20),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  optionText: {
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.Medium,
    color: COLORS.BLACK_LIGHT,
    marginLeft: METRICS.scale(8),
  },
  label: {
    fontSize: Typography.fontSizes.fs13,
    fontFamily: Typography.fontFamily.Primary.Medium,
    //color: COLORS.GRAY_800,
    marginBottom: METRICS.verticalScale(20),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
    marginBottom: METRICS.verticalScale(26),
    marginRight: METRICS.scale(60),
  },
  mandate: {
    fontSize: Typography.fontSizes.fs13,
    fontFamily: Typography.fontFamily.Primary.Medium,
    color: COLORS.RED,
  },
});
