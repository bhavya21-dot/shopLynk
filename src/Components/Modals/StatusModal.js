import { StyleSheet, Text, View, Modal, TouchableOpacity } from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/Ionicons';
import { COLORS, METRICS } from '../../Config/AppStyling';
import { CONSTANTS } from '../../Config/Constants';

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
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={onClose}
            style={styles.button}
          >
            <Text style={styles.btnText}>{CONSTANTS.OK}</Text>
          </TouchableOpacity>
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
    padding: METRICS.scale(16),
    width: '90%',
    height: '30%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
  },
  messageText: {
    marginBottom: METRICS.verticalScale(10),
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: COLORS.TITLE,
  },
  icon: {
    marginBottom: METRICS.verticalScale(20),
  },
  button: {
    marginTop: METRICS.verticalScale(20),
    borderTopWidth: 0.5,
    width: '100%',
    height: '20%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: METRICS.verticalScale(22),
  },
});
