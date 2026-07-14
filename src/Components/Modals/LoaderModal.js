import {
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import React from 'react';
import { COLORS, METRICS } from '../../Config/AppStyling';

const LoaderModal = ({ visible, message }) => {
  return (
    <Modal visible={visible} transparent={true} animationType="fade">
      <TouchableOpacity style={styles.overlay} activeOpacity={1}>
        <View style={styles.container}>
          <ActivityIndicator size="small" color={COLORS.GRADIENT_2} />
          <Text style={styles.message}>{message}</Text>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

export default LoaderModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: COLORS.OVERLAY,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    backgroundColor: COLORS.BG_GRADIENT_1,
    flexDirection: 'row',
    width: '70%',
    height: '10%',
    justifyContent: 'center',
    alignItems: 'center',
    gap: METRICS.scale(15),
    borderRadius: 16,
  },
  message: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.TITLE,
  },
});
