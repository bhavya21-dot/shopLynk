import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { withGradientBG } from '../Components/HOC';

const Placeholder = () => {
  return (
    <View style={styles.container}>
      <Text>Under Development!</Text>
    </View>
  );
};

export default withGradientBG(Placeholder);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
