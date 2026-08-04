import {
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  ScrollView,
  Image,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { withGradientBG } from '../../Components/HOC';
import { Header, FormInput, Button } from '../../Components/Common';
import { ColorGrid } from '../../Components/RenderItems';
import {
  FormSelector,
  ProductImageGrid,
  RadioButton,
  SizeSelector,
} from '../../Components/Product';
import LinearGradient from 'react-native-linear-gradient';
import ImageCropPicker from 'react-native-image-crop-picker';
import MCoIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import { SETTINGS_DUMMY_DATA } from '../../Data/AddProductSettingsData';
import { useDispatch, useSelector } from 'react-redux';
import { resetForm, updateForm } from '../../Redux/Slices/productSlice';
import { apiService } from '../../Helpers';
import { COLORS, METRICS, Typography } from '../../Config/AppStyling';
import { PickerModal, LoaderModal, StatusModal } from '../../Components/Modals';
import { CONSTANTS } from '../../Config/Constants';
import { popToTop, navigate, replace } from '../../Helpers/Navigation';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../i18n/locales/keys';
import { app_icons } from '../../Config/Icons';

let persistedScroll = 0;

const AddProduct = ({ route }) => {
  //console.log('Add product rendering...');
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const productForm = useSelector(state => state.product.form);
  const { lng } = useSelector(state => state.auth);
  //console.log('Add Product Form: ', productForm);
  const updateField = field => value =>
    dispatch(updateForm({ [field]: value }));
  const token = useSelector(state => state.auth.token);

  const [picker, setPicker] = useState('cover');
  const [visible, setVisible] = useState(false);
  const [loader, setLoader] = useState(false);
  const [statusVisible, setStatusVisible] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [showError, setShowError] = useState(false);

  // ---------- Auto Scroll Refs ----------
  const scrollRef = useRef(null);
  const scrollY = useRef(0);
  const isFocused = useRef(false);
  const isNavigatingBack = useRef(false);

  // ---------- Form States ---------
  const selectedCategory = productForm.selectedCategory;
  //console.log('Selected Category: ', productForm.selectedCategory.id);
  const selectedCategoryId = route.params?.chosenCategoryId;
  const selectedSubCat = productForm.selectedSubCategory;
  //console.log('Selected Sub cat in Add product screen: ', selectedSubCat);
  const condition = productForm.condition;
  const offer = productForm.offer;
  const chosenSize = productForm.size;
  const coverPhoto = productForm.coverPhoto;
  //console.log('Cover Photo: ', coverPhoto);
  const photos = productForm.photos;
  const sellMethod = productForm.sellMethod;
  const productType = productForm.productType;
  const gender = productForm.for;
  const [colors, setColors] = useState([]);
  const [sizes, setSizes] = useState([]);

  // ---------- IDs to send to API ----------
  const sellMethodId = sellMethod === 'Buy Now' ? 0 : 1;
  const genderId = gender === 'Men' ? 0 : gender === 'Women' ? 1 : 2;
  console.log('Gender Id: ', genderId);
  const productTypeId = productType === 'Genuine' ? 1 : 0;

  // ---------- Settings State ----------
  const [settings, setSettings] = useState(SETTINGS_DUMMY_DATA);

  // ---------- Text Input Refs ----------

  const descriptionRef = useRef(null);
  const brandRef = useRef(null);
  const styleRef = useRef(null);
  const occassionRef = useRef(null);
  const instructionRef = useRef(null);

  useEffect(() => {
    const updates = {};
    if (route.params?.chosenCategory) {
      const chosenCategory = route.params?.chosenCategory;
      console.log('Category received from Categories Screen: ', chosenCategory);
      updates.selectedCategory = chosenCategory;
    }
    if (route.params?.chosenSubCat) {
      const chosenSubCat = route.params?.chosenSubCat;
      console.log('Received Sub Cat from Sub Cat screen: ', chosenSubCat);
      updates.selectedSubCategory = chosenSubCat;
    }
    if (route.params?.id && route.params?.label) {
      const conditionObj = {
        id: route.params?.id,
        label: route.params?.label,
        label_ar: route.params?.label_ar,
      };
      updates.condition = conditionObj;
      //console.log('Condition Onj: ', conditionObj);
    }
    if (route.params?.prodId && route.params?.prodLabel) {
      const offerObj = {
        id: route.params?.prodId,
        label: route.params?.prodLabel,
      };
      updates.offer = offerObj;
    }
    // if (chosenSize) {
    //   updates.size = chosenSize;
    // }
    if (Object.keys(updates).length > 0) {
      dispatch(updateForm(updates));
    }
  }, [
    route.params?.chosenCategory,
    route.params?.chosenSubCat,
    route.params?.id,
    chosenSize,
    lng,
  ]);

  const handleScroll = event => {
    const y = event.nativeEvent.contentOffset.y;
    if (isFocused.current) {
      scrollY.current = y;
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      isFocused.current = false;
      isNavigatingBack.current = false;

      const timer = setTimeout(() => {
        // console.log('isFocused:', isFocused.current);
        // console.log('scrollY at restore time:', scrollY.current);
        // console.log('scrollRef:', scrollRef.current);
        // console.log('Persisted scroll: ', persistedScroll);
        if (scrollRef.current && persistedScroll > 0) {
          //console.log('Inside the if statement in useFocusEffect');
          scrollRef.current?.scrollTo({
            y: persistedScroll,
            animated: false,
          });
        }
        isFocused.current = true;
      }, 300);
      return () => {
        // console.log(
        //   'useFocusEffect cleanup — setting isFocused false, scrollY was:',
        //   scrollY.current,
        // );
        if (!isNavigatingBack.current) {
          persistedScroll = scrollY.current;
        } else {
          persistedScroll = 0;
        }

        isFocused.current = false;
        clearTimeout(timer);
      };
    }, []),
  );

  useEffect(() => {
    const fetchColors = async () => {
      try {
        const response = await apiService.fetchMasterDetails();
        //console.log('Colors from API: ', response.Master.product_color);
        const receivedColors = response.Master.product_color;
        setColors(receivedColors);
        return response?.Master.product_color;
      } catch (error) {}
    };
    fetchColors();
  }, []);

  // useEffect(() => {
  //   const fetchSize = async () => {
  //     try {
  //       const response = await apiService.fetchMasterDetails();
  //       //console.log('Colors from API: ', response.Master.product_size);
  //       const receivedSizes = response.Master.product_size;
  //       setSizes(receivedSizes);
  //       return response?.Master.product_color;
  //     } catch (error) {
  //       Alert.alert(t(i18nKey.ALERTS.ERROR), t(i18nKey.ALERTS.UNABLESIZE));
  //       return;
  //       //console.log('Sizes Error: ', error);
  //     }
  //   };
  //   fetchSize();
  // }, []);

  const handleNav = () => {
    replace(CONSTANTS.NAV.CATEGORIES, { from: 'Add' });
  };
  const handleSubNav = () => {
    replace(CONSTANTS.NAV.SUB_CATEGORY, {
      categoryId: selectedCategoryId,
    });
  };
  const handleBack = () => {
    isNavigatingBack.current = true;
    persistedScroll = 0;
    if (
      productForm.selectedCategory ||
      productForm.selectedSubCategory ||
      productForm.title ||
      productForm.coverPhoto
    ) {
      Alert.alert(t(i18nKey.ALERTS.SURE), t(i18nKey.ALERTS.UNSAVED), [
        { text: t(i18nKey.BUTTONS.CANCEL), style: 'cancel' },
        {
          text: 'Yes',
          style: 'destructive',
          onPress: () => {
            popToTop();
            persistedScroll = 0;
            console.log('Persisted scroll when pressed Yes: ', persistedScroll);
            dispatch(resetForm());
          },
        },
      ]);
    } else {
      popToTop();
      dispatch(resetForm());
      persistedScroll = 0;
      console.log('Persisted scroll upon pressing back: ', persistedScroll);
    }
  };

  const handleToggleSwitch = id => {
    setSettings(prevSettings =>
      prevSettings.map(item =>
        item.id === id ? { ...item, value: !item.value } : item,
      ),
    );
  };

  const openModal = target => {
    setPicker(target);
    setVisible(true);
  };

  const handleCoverCamera = () => {
    ImageCropPicker.openCamera({
      width: 1200,
      height: 600,
      cropping: true,
      mediaType: 'photo',
    })
      .then(image => {
        const uri = image.path.startsWith('file://')
          ? image.path
          : `file://${image.path}`;
        dispatch(updateForm({ coverPhoto: uri }));
        setVisible(false);
        setPicker('cover');
      })
      .catch(error => {
        setVisible(false);
        console.log('Error opening camera for cover: ', error);
      });
  };
  const handlePickCover = () => {
    ImageCropPicker.openPicker({
      width: 1200,
      height: 600,
      cropping: true,
      mediaType: 'photo',
    })
      .then(image => {
        const uri = image.path.startsWith('file://')
          ? image.path
          : `file://${image.path}`;
        dispatch(updateForm({ coverPhoto: uri }));
        setVisible(false);
        setPicker('cover');
      })
      .catch(error => {
        setVisible(false);
        if (error.message !== 'User cancelled image selection') {
          console.log('Cover Pick Error: ', error.message);
        }
      });
  };

  const handlePhotoCamera = () => {
    ImageCropPicker.openCamera({
      width: 1200,
      height: 600,
      multiple: true,
      mediaType: 'photo',
    })
      .then(image => {
        const uris = image
          .map(item =>
            item.path.startsWith('file://') ? item.path : `file://${item.path}`,
          )
          .filter(Boolean);
        const next = [...(productForm.photos || []), ...uris];
        console.log('Next: ', next);
        console.log('Uris: ', uris);
        dispatch(updateForm({ photos: next }));
        setVisible(false);
        setPicker('photos');
      })
      .catch(error => {
        setVisible(false);
        console.log('Error opening camera for photos: ', error);
      });
  };

  const handlePickPhotos = () => {
    ImageCropPicker.openPicker({
      multiple: true,
      mediaType: 'photo',
    })
      .then(selectedImage => {
        const uris = selectedImage.map(image =>
          image.path.startsWith('file://')
            ? image.path
            : `file://${image.path}`,
        );
        const next = [...(productForm.photos || []), ...uris];
        dispatch(updateForm({ photos: next }));
        setVisible(false);
        setPicker('photos');
      })
      .catch(error => {
        setVisible(false);
        if (error.message !== 'User cancelled image selection') {
          console.log('Error while picking product photos: ', error.message);
        }
      });
  };

  const handleCameraSelection = () => {
    if (picker === 'cover') {
      handleCoverCamera();
    } else {
      handlePhotoCamera();
    }
  };

  const handleGallerySelection = () => {
    if (picker === 'cover') {
      handlePickCover();
    } else {
      handlePickPhotos();
    }
  };

  const handleRemovePhoto = index => {
    const next = photos.filter((_, i) => i !== index);
    dispatch(updateForm({ photos: next }));
  };

  const handleGenderChange = value => dispatch(updateForm({ for: value }));

  const handleProductType = value =>
    dispatch(updateForm({ productType: value }));

  const handleSellMethodChange = value =>
    dispatch(updateForm({ sellMethod: value }));

  const handleSubmit = async () => {
    const requiredFieldsMap = {
      selectedCategory: t(i18nKey.LABELS.CATEGORY),
      selectedSubCategory: t(i18nKey.LABELS.SUB_CAT),
      condition: t(i18nKey.LABELS.CONDITION),
      offer: t(i18nKey.LABELS.OFFER),
      title: t(i18nKey.LABELS.TITLE),
      description: t(i18nKey.LABELS.DESCRIPTION),
      price: t(i18nKey.LABELS.PRICE),
      quantity: t(i18nKey.LABELS.QUANTITY),
      size: t(i18nKey.LABELS.SIZE),
      color: t(i18nKey.LABELS.COLOR),
      brand: t(i18nKey.LABELS.BRAND),
      style: t(i18nKey.LABELS.STYLE),
      occasion: t(i18nKey.LABELS.OCCASSION),
      for: t(i18nKey.LABELS.FOR),
    };

    const missingFields = Object.keys(requiredFieldsMap).filter(
      key => !productForm[key],
    );
    if (missingFields.length > 0) {
      setShowError(true);

      const missingFiledLabels = missingFields
        .map(key => requiredFieldsMap[key])
        .join(', ');
      Alert.alert(
        t(i18nKey.ALERTS.FIELDEMPTY),
        t(i18nKey.ALERTS.MISSINGFILED, { fields: missingFiledLabels }),
      );
      return;
    } else if (!productForm.coverPhoto) {
      Alert.alert(t(i18nKey.ALERTS.COVERREQ), t(i18nKey.ALERTS.COVERADD));
      return;
    } else if (productForm.photos.length < 1) {
      Alert.alert(t(i18nKey.ALERTS.PHOTOREQ), t(i18nKey.ALERTS.PHOTOADD));
      return;
    }

    const formData = new FormData();

    formData.append('product_title', productForm.title || '');
    formData.append('product_description', productForm.description || '');
    formData.append('product_brand', productForm.brand || '');
    formData.append('product_style', productForm.style || '');
    formData.append('product_occasion', productForm.occasion || '');
    formData.append(
      'product_care_instruction',
      productForm.careInstructions || '',
    );
    formData.append('product_condition_id', condition?.id || 0);
    formData.append('selling_method', sellMethodId);
    formData.append('price', productForm.price || '0');
    formData.append('product_type', productTypeId);
    formData.append('product_for', genderId);

    const outOfStock = settings.find(item => item.id === 'out_of_stock');
    const cancelAvailable = settings.find(item => item.id === 'can_cancel');
    const returnAvailable = settings.find(item => item.id === 'can_return');
    formData.append('is_out_of_stock', outOfStock?.value ? 1 : 0);
    formData.append(
      'is_cancel_order_available',
      cancelAvailable?.value ? 1 : 0,
    );
    formData.append(
      'is_return_order_available',
      returnAvailable?.value ? 1 : 0,
    );

    formData.append('latitude', '21.1702');
    formData.append('longitude', '72.8311');
    formData.append('platform_fees_id', 1);
    formData.append('product_discount_id', 1);
    formData.append('discounted_amount', 0);
    formData.append('platform_fee', '5.5');
    formData.append('shipping_fee', '5');
    formData.append('tax', '5');
    formData.append('total_amount', '2026.6');
    formData.append('interested_people', '0');
    formData.append('store_id', '1');
    formData.append('store_location_id', '3');
    formData.append('product_return_delivery_id', '1');
    formData.append('bid_price', '0');
    formData.append('bid_end_date', '');

    const toFile = uri => {
      if (!uri) return null;
      return {
        uri,
        name: uri.split('/').pop() || 'photo.jpg',
        type: 'image/jpeg',
      };
    };

    const coverImgFile = toFile(productForm.coverPhoto);
    if (coverImgFile) {
      formData.append('product_cover_image', coverImgFile);
    }

    if (productForm.photos && Array.isArray(productForm.photos)) {
      productForm.photos.forEach(uri => {
        const file = toFile(uri);
        if (file) formData.append('product_media', file);
      });
    }

    const variety = {
      color_id: String(productForm.color),
      size_id: String(productForm.size),
      quantity: productForm.quantity || 1,
      height: '5',
      height_unit_id: '2',
      width: '5',
      width_unit_id: '2',
      length: '5',
      length_unit_id: '2',
      weight: '5',
      weight_unit_id: '8',
    };
    formData.append('product_colors', JSON.stringify(variety));
    formData.append(
      'product_categories',
      `{"master_category_id": "${productForm.selectedCategory.id}"}`,
    );

    try {
      setLoader(true);
      const response = await apiService.addProduct(formData, token);
      if (response) {
        setLoader(false);
        setMessage(t(i18nKey.MODAL.ADD_PRODUCT));
        setStatusVisible(true);
        setTimeout(() => {
          setStatusVisible(false);
          replace(CONSTANTS.NAV.PRODUCTS);
        }, 3000);
      }
    } catch (error) {
      setLoader(false);
      setError(true);
      setMessage(error?.message || error?.response?.data);

      console.log('Server Error:', error?.response?.data || error.message);
    }
  };

  return (
    <>
      <Header
        title={t(i18nKey.HEADER.ADDPRODUCT)}
        styleForBottom={{ marginBottom: 0 }}
        back={handleBack}
      />
      <>
        <KeyboardAvoidingView
          behavior={
            Platform.OS === CONSTANTS.PLATFORMS.iOS
              ? CONSTANTS.PADDING
              : CONSTANTS.HEIGHT
          }
          style={styles.bottom}
        >
          <ScrollView
            ref={scrollRef}
            onScroll={handleScroll}
            scrollEventThrottle={16}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scroll}
          >
            <FormSelector
              label={t(i18nKey.LABELS.CATEGORY)}
              placeholder={t(i18nKey.FORMPLACEHOLDERS.CATEGORY)}
              onPress={handleNav}
              value={
                selectedCategory
                  ? lng == 'ar'
                    ? selectedCategory.name_ar
                    : selectedCategory.name
                  : null
              }
              showError={showError && !productForm.selectedCategory}
            />
            <FormSelector
              label={t(i18nKey.LABELS.SUB_CAT)}
              placeholder={t(i18nKey.FORMPLACEHOLDERS.SUB_CAT)}
              onPress={handleSubNav}
              value={
                selectedSubCat
                  ? lng == 'ar'
                    ? selectedCategory.name_ar
                    : selectedSubCat.name
                  : null
              }
              showError={showError && !productForm.selectedSubCategory}
            />
            <FormInput
              value={productForm.title}
              onChangeText={updateField('title')}
              label={t(i18nKey.LABELS.TITLE)}
              placeholder={t(i18nKey.FORMPLACEHOLDERS.TITLE)}
              onSubmitEditing={() => descriptionRef.current?.focus()}
              returnKeyType="next"
              showError={showError && !productForm.title}
            />
            <FormInput
              ref={descriptionRef}
              value={productForm.description}
              onChangeText={updateField('description')}
              label={t(i18nKey.LABELS.DESCRIPTION)}
              placeholder={t(i18nKey.FORMPLACEHOLDERS.DESCRIPTION)}
              multiline={true}
              onSubmitEditing={() => brandRef.current?.focus()}
              returnKeyType="next"
              showError={showError && !productForm.description}
            />
            <FormInput
              ref={brandRef}
              label={t(i18nKey.LABELS.BRAND)}
              placeholder={t(i18nKey.FORMPLACEHOLDERS.BRAND)}
              value={productForm.brand}
              onChangeText={updateField('brand')}
              onSubmitEditing={() => styleRef.current?.focus()}
              returnKeyType="next"
              showError={showError && !productForm.brand}
            />
            <FormInput
              ref={styleRef}
              label={t(i18nKey.LABELS.STYLE)}
              placeholder={t(i18nKey.FORMPLACEHOLDERS.STYLE)}
              value={productForm.style}
              onChangeText={updateField('style')}
              onSubmitEditing={() => occassionRef.current?.focus()}
              returnKeyType="next"
              showError={showError && !productForm.style}
            />
            <FormInput
              ref={occassionRef}
              label={t(i18nKey.LABELS.OCCASSION)}
              placeholder={t(i18nKey.FORMPLACEHOLDERS.OCCASSION)}
              value={productForm.occasion}
              onChangeText={updateField('occasion')}
              onSubmitEditing={() => instructionRef.current?.focus()}
              showError={showError && !productForm.occassion}
              returnKeyType="next"
            />
            <FormInput
              ref={instructionRef}
              label={t(i18nKey.LABELS.CARE_INSTRUCT)}
              placeholder={t(i18nKey.LABELS.CARE_INSTRUCT)}
              value={productForm.careInstructions}
              onChangeText={updateField('careInstructions')}
              multiline={true}
              onSubmitEditing={() => Keyboard.dismiss()}
              returnKeyType="next"
              showError={showError && !productForm.description}
            />
            <FormSelector
              label={t(i18nKey.LABELS.CONDITION)}
              placeholder={t(i18nKey.FORMPLACEHOLDERS.CONDITION)}
              onPress={() => replace(CONSTANTS.NAV.PRODUCT_CONDITION)}
              value={lng == 'ar' ? condition.label_ar : condition.label}
              showError={showError && !productForm.condition}
            />

            <ProductImageGrid
              cover={coverPhoto}
              photos={photos}
              onPickCover={() => openModal('cover')}
              onPickPhotos={() => openModal('photos')}
              onRemoveCover={() => dispatch(updateForm({ coverPhoto: null }))}
              onRemovePhoto={handleRemovePhoto}
            />

            <RadioButton
              label={t(i18nKey.LABELS.SELL_METHOD)}
              selectedOption={sellMethod}
              onSelect={handleSellMethodChange}
              option1={t(i18nKey.RADIOOPTIONS.BUY)}
              option2={t(i18nKey.RADIOOPTIONS.AUCTION)}
            />

            <FormInput
              label={t(i18nKey.LABELS.PRICE)}
              placeholder={t(i18nKey.FORMPLACEHOLDERS.PRICE)}
              value={productForm.price}
              onChangeText={updateField('price')}
              keyboardType={CONSTANTS.KEYBOARD.NUMBER}
              showError={showError && !productForm.price}
              returnKeyType="next"
            />

            <RadioButton
              label={t(i18nKey.LABELS.PROD_TYPE)}
              option1={t(i18nKey.RADIOOPTIONS.GENUINE)}
              option2={t(i18nKey.RADIOOPTIONS.COPY)}
              selectedOption={productType}
              onSelect={handleProductType}
            />

            <RadioButton
              label={t(i18nKey.LABELS.FOR)}
              option1={t(i18nKey.RADIOOPTIONS.MEN)}
              option2={t(i18nKey.RADIOOPTIONS.WOMEN)}
              option3={t(i18nKey.RADIOOPTIONS.UNI)}
              selectedOption={gender}
              onSelect={handleGenderChange}
            />

            <Text style={[styles.label, styles.colorLabel]}>
              {t(i18nKey.LABELS.COLOR)}
            </Text>
            <ColorGrid
              selectedColorId={productForm.color}
              onSelectColor={updateField('color')}
              colors={colors}
            />
            <Text style={[styles.label, styles.sizeLabel]}>
              {t(i18nKey.LABELS.SIZE)}
            </Text>
            <SizeSelector
              sizes={sizes}
              onSizeChange={size => dispatch(updateForm({ size: size }))}
              selectedSize={chosenSize}
            />

            <FormInput
              label={t(i18nKey.LABELS.QUANTITY)}
              value={productForm.quantity}
              onChangeText={updateField('quantity')}
              placeholder={t(i18nKey.FORMPLACEHOLDERS.QUANTITY)}
              showError={showError && !productForm.quantity}
            />

            <FormSelector
              label={t(i18nKey.LABELS.OFFER)}
              placeholder={t(i18nKey.FORMPLACEHOLDERS.OFFER)}
              value={offer.label || null}
              onPress={() => replace(CONSTANTS.NAV.PRODUCT_OFFERS)}
            />
            {settings.map(item => {
              const showSubSelector = item.hasConditionalField && item.value;

              return (
                <LinearGradient
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  colors={[
                    COLORS.BG_GRADIENT_1,
                    COLORS.BG_GRADIENT_2,
                    COLORS.BG_GRADIENT_3,
                  ]}
                  key={item.id}
                >
                  <View style={styles.pillContainer}>
                    <View style={styles.mainRow}>
                      <View style={styles.leftContent}>
                        <MCoIcon />
                        <Text style={styles.label}>{item.label}</Text>
                      </View>
                      <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => handleToggleSwitch(item.id)}
                      >
                        <Image
                          source={
                            item.value
                              ? app_icons.SWITCHON
                              : app_icons.SWITCHOFF
                          }
                          resizeMode="contain"
                          style={styles.toggle}
                        />
                      </TouchableOpacity>
                    </View>
                    {showSubSelector && (
                      <View style={styles.conditionalWrapper}>
                        <View style={styles.dividerLine} />
                        <FormSelector
                          label=""
                          placeholder={item.conditionalLabel}
                          style={{ marginTop: 0 }}
                        />
                      </View>
                    )}
                  </View>
                </LinearGradient>
              );
            })}
            <View style={styles.top}>
              <Text style={styles.label}>{t(i18nKey.LABELS.SUMMARY)}</Text>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryText}>
                  {t(i18nKey.LABELS.PROD_PRICE)}
                </Text>
                <Text style={styles.summaryText}>
                  {productForm.price || '22'}
                </Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryText}>{offer.label || 'Offer'}</Text>
                <Text style={styles.summaryText}>
                  {t(i18nKey.LABELS.OFFER_PRICE)}
                </Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryText}>
                  {t(i18nKey.LABELS.PLATFORM_FEE)}
                </Text>
                <Text style={styles.summaryText}>5.5</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryText}>
                  {t(i18nKey.LABELS.SHIPPING_FEE)}
                </Text>
                <Text style={styles.summaryText}>5</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryText}>{t(i18nKey.LABELS.TAX)}</Text>
                <Text style={styles.summaryText}>5.6</Text>
              </View>
            </View>
          </ScrollView>
          <Button
            text={t(i18nKey.BUTTONS.SUBMIT)}
            style={styles.submitBtn}
            onPress={handleSubmit}
            btnHeight={{ height: 70 }}
          />
          <PickerModal
            visible={visible}
            onClose={() => setVisible(false)}
            onCamera={handleCameraSelection}
            onGallery={handleGallerySelection}
          />
          <LoaderModal
            visible={loader}
            message={t(i18nKey.LOADERMSG.ADD_PRODUCT)}
          />
          <StatusModal
            visible={statusVisible}
            message={message}
            isError={error}
          />
        </KeyboardAvoidingView>
      </>
    </>
  );
};

export default withGradientBG(AddProduct);

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: METRICS.scale(20),
    paddingBottom: METRICS.verticalScale(100),
  },
  pillContainer: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.BLUE_50,
    borderRadius: METRICS.moderateScale(20),
    marginBottom: METRICS.verticalScale(16),
    paddingHorizontal: METRICS.scale(16),
    paddingVertical: METRICS.verticalScale(14),
    shadowColor: '#A89A92',
    shadowOffset: { width: 2, height: 6 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 0,
  },
  mainRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingRight: METRICS.scale(12),
  },
  iconPlaceholder: {
    fontSize: METRICS.moderateScale(18),
    marginRight: METRICS.scale(12),
  },
  label: {
    fontSize: Typography.fontSizes.fs13,
    fontFamily: Typography.fontFamily.Primary.Medium,
    color: COLORS.TITLE,
    marginBottom: METRICS.verticalScale(20),
  },
  colorLabel: {
    marginBottom: METRICS.verticalScale(12),
  },
  sizeLabel: {
    marginBottom: METRICS.verticalScale(1),
  },
  conditionalWrapper: {
    marginTop: METRICS.verticalScale(8),
  },
  dividerLine: {
    height: 1,
    backgroundColor: COLORS.GRAY_250,
    marginBottom: METRICS.verticalScale(12),
    width: '100%',
  },
  toggle: {
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    gap: METRICS.moderateScale(4),
  },
  toggleContainer: {
    width: METRICS.scale(30),
    height: METRICS.scale(12),
    borderRadius: METRICS.moderateScale(9),
    backgroundColor: COLORS.GRAY_900,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  toggleActive: {
    backgroundColor: COLORS.GRADIENT_2,
    alignItems: 'flex-start',
  },
  toggleCircle: {
    width: METRICS.scale(18),
    height: METRICS.scale(18),
    borderRadius: METRICS.scale(9),
    backgroundColor: COLORS.WHITE,
    shadowColor: COLORS.BLACK,
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 0,
  },
  submitBtn: {
    position: 'absolute',
    width: '100%',
    bottom: 0,
    borderRadius: 0,
    marginBottom: METRICS.verticalScale(-35),
  },
  top: {
    marginTop: METRICS.verticalScale(8),
  },
  bottom: {
    flex: 1,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryText: {
    fontFamily: Typography.fontFamily.Primary.Medium,
    marginVertical: METRICS.verticalScale(10),
    color: COLORS.SUBTITLE,
  },
});
