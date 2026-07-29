import { StyleSheet, ImageBackground, Image } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { app_icons, app_images } from '../../Config/Icons';

const withGradientBG = (WrappedComp, isAuth = false) => {
  return function WofG(props) {
    return (
      <>
        <ImageBackground
          source={app_images.BACKGROUND}
          style={styles.container}
          resizeMode="cover"
        >
          {!isAuth && (
            <Image
              source={app_icons.BGLOGO}
              style={styles.watermarkImage}
              resizeMode="contain"
            />
          )}
          <SafeAreaView style={styles.safe}>
            <WrappedComp {...props} />
          </SafeAreaView>
        </ImageBackground>
      </>
    );
  };
};

export default withGradientBG;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safe: {
    flex: 1,
  },
  watermarkImage: {
    position: 'absolute',
    top: 40,
    right: 60,
    width: 280,
    height: 120,
    alignSelf: 'center',
  },
});
