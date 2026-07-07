import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { LinearGradient } from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../../Config/AppStyling';

const withGradientBG = WrappedComp => {
  return function WofG(props) {
    return (
      <LinearGradient
        colors={[
          COLORS.BG_GRADIENT_1,
          COLORS.BG_GRADIENT_2,
          COLORS.BG_GRADIENT_3,
        ]}
        start={{ x: 0, y: 1 }}
        end={{ x: 1, y: 0 }}
        style={styles.container}
      >
        <SafeAreaView style={styles.safe}>
          <WrappedComp {...props} />
        </SafeAreaView>
      </LinearGradient>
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
});
