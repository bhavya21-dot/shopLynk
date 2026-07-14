import { StyleSheet, Text, View, Modal, TouchableOpacity } from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/Entypo';
import { COLORS, METRICS } from '../../Config/AppStyling';
import { GradientIcon } from '../Common';
import { CONSTANTS } from '../../Config/Constants';

const PickerModal = ({ visible, onClose, onCamera, onGallery }) => {
  return (
    <Modal
      visible={visible}
      onRequestClose={onClose}
      animationType="fade"
      transparent={true}
    >
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={onClose}
      >
        <View
          style={styles.modalContentCard}
          onStartShouldSetResponder={() => true}
        >
          <Text style={styles.title}>{CONSTANTS.CHOOSE}</Text>

          <View style={styles.iconRow}>
            <View style={styles.buttonAlignmentBox}>
              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.iconContainer}
                onPress={onCamera}
              >
                <GradientIcon name="camera" size={36} Library={Icon} />
              </TouchableOpacity>
              <Text style={styles.iconLabel}>{CONSTANTS.CAMERA}</Text>
            </View>

            <View style={styles.buttonAlignmentBox}>
              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.iconContainer}
                onPress={onGallery}
              >
                <GradientIcon name="image-inverted" size={36} Library={Icon} />
              </TouchableOpacity>
              <Text style={styles.iconLabel}>{CONSTANTS.GALLERY}</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

export default PickerModal;

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: COLORS.OVERLAY,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  modalContentCard: {
    backgroundColor: COLORS.WHITE,
    width: '100%',
    padding: 24,
    borderRadius: 24,
    shadowColor: COLORS.SHADOW,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 10,
    marginBottom: METRICS.verticalScale(30),
  },
  title: {
    fontWeight: '600',
    fontSize: 18,
    color: COLORS.TITLE,
    textAlign: 'flex-start',
    marginBottom: METRICS.verticalScale(20),
  },
  iconRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginTop: METRICS.verticalScale(8),
  },
  buttonAlignmentBox: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    backgroundColor: '#e5e6e5',
    width: METRICS.WIDTH * 0.25,
    height: METRICS.HEIGHT * 0.1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  iconLabel: {
    fontSize: 13,
    color: '#5c6370',
    fontWeight: '500',
  },
});
