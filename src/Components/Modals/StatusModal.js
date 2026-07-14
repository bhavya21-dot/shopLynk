import { StyleSheet, Text, View, Modal, TouchableOpacity } from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/Ionicons';
import { COLORS, METRICS } from '../../Config/AppStyling';

const StatusModal = ({ visible, onClose, isError, message }) => {
  return (
    <Modal
      transparent
      animationType="slide"
      onRequestClose={onClose}
      visible={visible}
    >
      <TouchableOpacity
        style={styles.overlay}
        activeOpacity={1}
        onPress={onClose}
      >
        <View style={styles.container}>
          <Icon
            name={isError ? 'close-circle' : 'checkmark-done-circle'}
            size={80}
            color={isError ? COLORS.RED : COLORS.GREEN_20}
            style={styles.icon}
          />
          <Text style={styles.messageText}>{message}</Text>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

export default StatusModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: COLORS.OVERLAY,
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    backgroundColor: COLORS.BG_GRADIENT_2,
    paddingVertical: METRICS.verticalScale(16),
    width: '90%',
    height: '30%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
  },
  messageText: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: COLORS.TITLE,
  },
  icon: {
    marginBottom: METRICS.verticalScale(20),
  },
});
