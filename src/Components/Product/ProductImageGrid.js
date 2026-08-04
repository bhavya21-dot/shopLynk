import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import { METRICS, COLORS, Typography } from '../../Config/AppStyling';
import Icon from 'react-native-vector-icons/Ionicons';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../i18n/locales/keys';
import { app_icons } from '../../Config/Icons';

const ProductImageGrid = ({
  cover,
  photos,
  onPickCover,
  onPickPhotos,
  onRemoveCover,
  onRemovePhoto,
}) => {
  const { t } = useTranslation();
  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {t(i18nKey.LABELS.COVER)} {<Text style={styles.mandate}> *</Text>}
      </Text>

      {cover ? (
        <View style={styles.coverContainer}>
          <Image
            source={{ uri: cover }}
            style={styles.coverImage}
            resizeMode="cover"
          />
          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.deleteIcon}
            onPress={onRemoveCover}
          >
            <Image source={app_icons.REMOVEIMAGE} resizeMode="contain" />
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity
          onPress={onPickCover}
          style={[styles.coverContainer, styles.emptyBox]}
        >
          <Icon
            name="image-outline"
            size={METRICS.moderateScale(32)}
            color={COLORS.GRAY_900}
          />
          <Text style={styles.uploadText}>
            {t(i18nKey.FORMPLACEHOLDERS.UPLOADCOVER)}
          </Text>
        </TouchableOpacity>
      )}

      <Text style={styles.spaceVertical}>
        {t(i18nKey.LABELS.PHOTO)} {<Text style={styles.mandate}> *</Text>}
      </Text>

      <View style={styles.gridContainer}>
        {(photos || []).map((uri, index) => (
          <View key={`photo-${index}`} style={styles.gridWrapper}>
            <Image source={{ uri: uri }} style={styles.gridImage} />
            <TouchableOpacity
              style={styles.gridDeleteIcon}
              activeOpacity={0.8}
              onPress={() => onRemovePhoto(index)}
            >
              <Image source={app_icons.REMOVEIMAGE} resizeMode="contain" />
            </TouchableOpacity>
          </View>
        ))}

        {photos.length < 10 && (
          <TouchableOpacity
            style={styles.addButton}
            onPress={onPickPhotos}
            activeOpacity={0.7}
          >
            <Image source={app_icons.ADDPRODUCTPHOTO} resizeMode="contain" />
            <Text style={styles.addText}>
              {t(i18nKey.FORMPLACEHOLDERS.ADDPHOTO)}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default ProductImageGrid;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    marginTop: METRICS.verticalScale(15),
    marginBottom: METRICS.verticalScale(40),
    overflow: 'hidden',
  },
  label: {
    fontSize: Typography.fontSizes.fs13,
    fontFamily: Typography.fontFamily.Primary.Medium,
    color: COLORS.TITLE,
    marginBottom: METRICS.verticalScale(10),
  },
  coverContainer: {
    flex: 1,
    width: '100%',
    height: METRICS.verticalScale(225),
    borderRadius: METRICS.moderateScale(12),
    position: 'relative',
    backgroundColor: COLORS.WHITE,
    overflow: 'hidden',
  },
  emptyBox: {
    flex: 1,
    backgroundColor: 'transparent',
    borderWidth: StyleSheet.hairlineWidth,
    borderStyle: 'dashed',
    borderColor: COLORS.GRAY_400,
    justifyContent: 'center',
    alignItems: 'center',
  },
  coverImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  uploadText: {
    fontSize: METRICS.moderateScale(13),
    color: COLORS.GRAY_900,
    fontWeight: '500',
    marginTop: METRICS.verticalScale(6),
  },
  deleteIcon: {
    position: 'absolute',
    top: METRICS.verticalScale(8),
    right: METRICS.scale(8),
    backgroundColor: COLORS.WHITE,
    borderRadius: METRICS.moderateScale(12),
    zIndex: 3,
    overflow: 'hidden',
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: METRICS.moderateScale(16),
    width: '100%',
  },
  gridWrapper: {
    width: METRICS.PRODUCT_IMAGE,
    height: METRICS.moderateScale(100),
    borderRadius: METRICS.moderateScale(18),
    position: 'relative',
  },
  gridImage: {
    width: '100%',
    height: '100%',
    borderRadius: METRICS.moderateScale(18),
  },
  gridDeleteIcon: {
    position: 'absolute',
    top: METRICS.verticalScale(6),
    right: METRICS.scale(8),
    backgroundColor: COLORS.WHITE,
    borderRadius: METRICS.moderateScale(10),
    zIndex: 3,
  },
  addButton: {
    width: METRICS.PRODUCT_IMAGE,
    height: METRICS.PRODUCT_IMAGE,
    backgroundColor: COLORS.RED_DARK,
    borderRadius: METRICS.moderateScale(18),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.RED_DARK_20,
  },
  addText: {
    fontSize: Typography.fontSizes.fs11,
    fontFamily: Typography.fontFamily.Primary.Regular,
    //color: COLORS.BLACK,
    marginTop: METRICS.verticalScale(6),
  },
  spaceVertical: {
    marginTop: METRICS.verticalScale(38),
    marginBottom: METRICS.verticalScale(8),
  },
  mandate: {
    fontSize: Typography.fontSizes.fs13,
    fontFamily: Typography.fontFamily.Primary.Medium,
    color: COLORS.RED,
  },
});
