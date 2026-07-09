import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { useEffect, useState } from 'react';
import { apiService } from '../../Helpers';
import { COLORS, METRICS } from '../../Config/AppStyling';

const ColorGrid = ({ selectedColorId, onSelectColor }) => {
  const [colors, setColors] = useState([]);

  useEffect(() => {
    const fetchColors = async () => {
      try {
        const response = await apiService.fetchMasterDetails();
        //console.log('Colors from API: ', response.Master.product_color);
        const receivedColors = response.Master.product_color;
        setColors(receivedColors);
        return response?.Master.product_color;
      } catch (error) {}
    };
    fetchColors();
  }, []);
  return (
    <View style={styles.container}>
      <View style={styles.gridWrapper}>
        {colors?.map(colorItem => {
          const isSelected = colorItem.id === selectedColorId;

          return (
            <TouchableOpacity
              key={colorItem.id}
              activeOpacity={0.8}
              onPress={() => onSelectColor(colorItem.id)}
              style={[
                styles.colorCircle,
                { backgroundColor: colorItem.color_code },
                colorItem.color_code === '#FFFFFF' && styles.whiteBorder,
              ]}
            >
              {isSelected && (
                <Text
                  style={[
                    styles.checkmark,
                    {
                      color:
                        colorItem.color_code === '#FFFFFF'
                          ? '#000000'
                          : '#FFFFFF',
                    },
                  ]}
                >
                  ✓
                </Text>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default ColorGrid;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: METRICS.verticalScale(20),
  },
  sectionTitle: {
    fontSize: METRICS.moderateScale(14),
    fontWeight: '600',
    color: COLORS.SUBTITLE_LIGHT,
    marginBottom: METRICS.verticalScale(12),
  },
  gridWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: METRICS.moderateScale(12),
  },
  colorCircle: {
    width: METRICS.scale(34),
    height: METRICS.scale(34),
    borderRadius: METRICS.scale(17),
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.SHADOW,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  whiteBorder: {
    borderWidth: 1,
    borderColor: COLORS.GRAY_310,
  },
  checkmark: {
    fontSize: METRICS.moderateScale(14),
    fontWeight: 'bold',
  },
});
