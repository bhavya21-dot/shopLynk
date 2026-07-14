import { StyleSheet, Text, View } from 'react-native';
import React, { memo } from 'react';
import MaskedView from '@react-native-masked-view/masked-view';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS } from '../../Config/AppStyling';
import Icon from 'react-native-vector-icons/MaterialIcons';

const GradientIcon = ({
  name,
  size = 24,
  colors = [COLORS.GRADIENT_1, COLORS.GRADIENT_2, COLORS.GRADIENT_3],
  style,
  Library = Icon,
}) => {
  return (
    <View style={[{ width: size, height: size }, style]}>
      <MaskedView
        style={StyleSheet.absoluteFill}
        androidRenderingMode="software"
        maskElement={
          <View style={styles.container}>
            <Library name={name} size={size} color={COLORS.BLACK} />
          </View>
        }
      >
        <LinearGradient
          colors={colors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={StyleSheet.absoluteFill}
        />
      </MaskedView>
    </View>
  );
};

export default GradientIcon;

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
});
