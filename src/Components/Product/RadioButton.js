import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/Fontisto';
import { GradientIcon } from '../Common';
import { COLORS, METRICS } from '../../Config/AppStyling';
import { app_icons } from '../../Config/Icons';

const RadioButton = ({
  label,
  option1,
  option2,
  option3,
  selectedOption,
  onSelect,
}) => {
  return (
    <>
      {label ? <Text style={styles.label}>{label}</Text> : null}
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
    fontSize: METRICS.moderateScale(14),
    fontWeight: '500',
    color: COLORS.GRAY_900,
    marginLeft: METRICS.scale(8),
  },
  label: {
    fontSize: METRICS.moderateScale(12),
    color: COLORS.GRAY_800,
    marginBottom: METRICS.verticalScale(20),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
    marginBottom: METRICS.verticalScale(10),
    marginRight: METRICS.scale(60),
  },
});
