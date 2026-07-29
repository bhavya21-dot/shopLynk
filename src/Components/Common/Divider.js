import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { METRICS } from '../../Config/AppStyling';
import { app_images } from '../../Config/Icons';

const Divider = () => {
  return (
    <View style={styles.dividerContainer}>
      <Image source={app_images.OR} resizeMode="contain" style={styles.image} />
    </View>
  );
};

export default Divider;

const styles = StyleSheet.create({
  dividerContainer: {
    width: METRICS.WIDTH,
    height: METRICS.moderateScale(36),
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: METRICS.verticalScale(20),
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
