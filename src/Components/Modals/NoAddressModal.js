import {
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
  Image,
} from 'react-native';
import React from 'react';
import { METRICS, COLORS } from '../../Config/AppStyling';
import { app_icons, app_images } from '../../Config/Icons';
import { CONSTANTS } from '../../Config/Constants';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../i18n/locales/keys';

const NoAddressModal = ({ visible, onClose, onManage }) => {
  const { t } = useTranslation();
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.container}>
          <View style={styles.imageContainer}>
            <Image
              source={app_images.ADDRESSMODALPLACEHOLDER}
              style={styles.image}
              resizeMode="cover"
            />
          </View>
          <Text style={styles.messageText}>{t(i18nKey.MODAL.NOADDRESS)}</Text>
          <View style={styles.divider} />
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, styles.borderRight]}
              onPress={onClose}
            >
              <Text style={styles.cancelText}>{t(i18nKey.BUTTONS.CANCEL)}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={onManage}>
              <Text style={styles.manageText}>
                {t(i18nKey.BUTTONS.MANAGEADDRESS)}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default NoAddressModal;

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: COLORS.OVERLAY,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: METRICS.WIDTH * 0.85,
    backgroundColor: COLORS.WHITE,
    borderRadius: 20,
    paddingTop: 24,
    alignItems: 'center',
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  imageContainer: {
    marginBottom: 20,
    width: METRICS.scale(150),
    height: METRICS.verticalScale(150),
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  messageText: {
    fontSize: METRICS.moderateScale(16),
    color: COLORS.SUBTITLE_LIGHT,
    textAlign: 'center',
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: COLORS.GRAY_200,
  },
  buttonContainer: {
    flexDirection: 'row',
    width: '100%',
  },
  button: {
    flex: 1,
    paddingVertical: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  borderRight: {
    borderRightWidth: 1,
    borderRightColor: COLORS.GRAY_200,
  },
  cancelText: {
    fontSize: METRICS.moderateScale(16),
    color: COLORS.TEXT_LIGHT,
    fontWeight: '500',
  },
  manageText: {
    fontSize: METRICS.moderateScale(16),
    color: COLORS.PURPLE,
    fontWeight: '600',
  },
});
