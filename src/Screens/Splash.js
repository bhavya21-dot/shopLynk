import { Animated, StatusBar, StyleSheet, Text, View } from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import RNBootSplash from 'react-native-bootsplash';
import { app_images } from '../Config/Icons';
import { COLORS } from '../Config/AppStyling';

const Splash = ({ onFinish }) => {
  const logoScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const initApp = async () => {
      await new Promise(resolve => setTimeout(resolve, 800));

      await RNBootSplash.hide({ fade: false });

      Animated.timing(logoScale, {
        toValue: 15,
        duration: 600,
        useNativeDriver: true,
      }).start(() => {
        onFinish?.();
      });
    };
    initApp();
  }, []);
  return (
    <View style={styles.container}>
      <StatusBar hidden />
      <Animated.Image
        source={app_images.SPLASH}
        style={[styles.logo, { transform: [{ scale: logoScale }] }]}
        resizeMode="contain"
      />
    </View>
  );
};

export default Splash;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.WHITE,
  },
  logo: {
    width: 200,
    height: 200,
  },
});
