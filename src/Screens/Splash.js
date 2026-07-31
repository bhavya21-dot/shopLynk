import { Animated, StatusBar, StyleSheet, View } from 'react-native';
import React, { useEffect, useRef } from 'react';
import RNBootSplash from 'react-native-bootsplash';
import { app_images } from '../Config/Icons';
import { METRICS } from '../Config/AppStyling';

const Splash = ({ onFinish }) => {
  const logoScale = useRef(new Animated.Value(1)).current;
  const logoOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const initApp = async () => {
      await RNBootSplash.hide({ fade: true });

      Animated.timing(logoOpacity, {
        toValue: 0,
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
      <StatusBar hidden={true} />
      <Animated.Image
        source={app_images.SPLASH}
        style={[
          styles.logo,
          { opacity: logoOpacity, transform: [{ scale: logoScale }] },
        ]}
        resizeMode="contain"
      />
    </View>
  );
};

export default Splash;

const styles = StyleSheet.create({
  container: {
    width: METRICS.WIDTH,
    height: METRICS.HEIGHT,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: '100%',
    height: '100%',
  },
});
