import { StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import React from 'react';
import { COLORS } from '../../Config/AppStyling';
import { withGradientBG } from '../HOC';

const LoadingIndicator = ({ size = 'large' }) => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size={size} color={COLORS.GRADIENT_2} />
    </View>
  );
};

export default withGradientBG(LoadingIndicator);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
