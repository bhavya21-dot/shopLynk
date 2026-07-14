import { StyleSheet, View, ScrollView } from 'react-native';
import React, { useEffect, useState } from 'react';
import { Header, Button, SectionsTabs } from '../../Components/Common';
import { withGradientBG } from '../../Components/HOC';
import { FilterSection } from '../../Components/Home';
import { ColorGrid } from '../../Components/RenderItems';
import { RadioButton } from '../../Components/Product';
import { METRICS } from '../../Config/AppStyling';
import { goBack, replace } from '../../Helpers/Navigation';
import { CONSTANTS } from '../../Config/Constants';

const FilterSettings = ({ navigation, route }) => {
  const chosenCategory = route.params?.chosenCategory;
  console.log('Chosen Category: ', chosenCategory);
  const [activeSections, setActiveSections] = useState({
    category: true,
    subCategory: false,
    size: false,
    color: true,
    gender: false,
    sellerType: true,
    sellMethod: false,
    productType: true,
  });
  // ---------------------- Filter States ----------------------
  const [selectedCategory, setSelectedCategory] = useState([]);
  const [colorId, setColorId] = useState(null);
  const [selectedGender, setSelectedGender] = useState('Men');
  const [selectedSellerType, setSelectedSellerType] = useState('Store');
  const [sellMethod, setSellMethod] = useState('Buy Now');
  const [productType, setProductType] = useState('Genuine');

  // ----------------------- Sort States -----------------------

  const [name, setName] = useState('A-Z');
  const [price, setPrice] = useState('Low To High');
  const [showResultsBy, setShowResultsBy] = useState('Store');

  const [activeTab, setActiveTab] = useState('Filter');

  const toggleSection = section => {
    setActiveSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  useEffect(() => {
    if (chosenCategory && Array.isArray(chosenCategory)) {
      setSelectedCategory(chosenCategory);
    }
  }, [chosenCategory]);

  const handleTabs = () => {
    if (activeTab === 'Filter') {
      setActiveTab('Sort');
    } else if (activeTab === 'Sort') {
      setActiveTab('Filter');
    }
  };
  return (
    <>
      <ScrollView showsVerticalScrollIndicator={false}>
        {activeTab === 'Filter' ? (
          <>
            <Header
              title={CONSTANTS.TITLES.FILTER}
              back={goBack}
              styleForBottom={styles.bottom}
            />

            <SectionsTabs
              setActiveTab={setActiveTab}
              activeTab={activeTab}
              onPress={handleTabs}
            />

            <FilterSection
              title={
                selectedCategory.length === 0
                  ? CONSTANTS.TITLES.CATEGORIES
                  : `${selectedCategory
                      .map(category => category.name)
                      .join(', ')}`
              }
              isActive={activeSections.category}
              hasSelection={selectedCategory.length > 0}
              onPress={() =>
                replace(CONSTANTS.NAV.CATEGORIES, { from: 'Filter' })
              }
            />

            <FilterSection
              title={CONSTANTS.TITLES.SUB_CATEGORY}
              isActive={activeSections.subCategory}
              onPress={() => console.log('Pressed sub category')}
            />

            <FilterSection
              title="Size"
              isActive={activeSections.size}
              onPress={() => console.log('Pressed size button')}
            />

            <FilterSection
              title="Color"
              isActive={activeSections.color}
              onToggle={() => toggleSection('color')}
            >
              <ColorGrid selectedColorId={colorId} />
            </FilterSection>

            <FilterSection
              title={CONSTANTS.LABELS.GENDER}
              isActive={activeSections.gender}
              onToggle={() => toggleSection('gender')}
            >
              <RadioButton
                option1={CONSTANTS.RADIO_OPTIONS.MEN}
                option2={CONSTANTS.RADIO_OPTIONS.WOMEN}
                option3={CONSTANTS.RADIO_OPTIONS.UNI}
                selectedOption={selectedGender}
                onSelect={value => setSelectedGender(value)}
              />
            </FilterSection>

            <FilterSection
              title="Seller Type"
              isActive={activeSections.sellerType}
              onToggle={() => toggleSection('sellerType')}
            >
              <RadioButton
                option1="Store"
                option2="Individual Seller"
                label=""
                selectedOption={selectedSellerType}
                onSelect={value => setSelectedSellerType(value)}
              />
            </FilterSection>

            <FilterSection
              title="Selling Method"
              isActive={activeSections.sellMethod}
              onToggle={() => toggleSection('sellMethod')}
            >
              <RadioButton
                option1="Buy Now"
                option2="Auction"
                label=""
                selectedOption={sellMethod}
                onSelect={value => setSellMethod(value)}
              />
            </FilterSection>

            <FilterSection
              title="Product Type"
              isActive={activeSections.productType}
              onToggle={() => toggleSection('productType')}
            >
              <RadioButton
                option1="Genuine"
                option2="Copy/Clone"
                label=""
                selectedOption={productType}
                onSelect={value => setProductType(value)}
              />
            </FilterSection>
          </>
        ) : (
          <>
            <Header title="Sort" back={goBack} styleForBottom={styles.bottom} />
            <SectionsTabs
              setActiveTab={setActiveTab}
              activeTab={activeTab}
              onPress={handleTabs}
            />
            <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
              <RadioButton
                option1="A-Z"
                option2="Z-A"
                label="Name"
                selectedOption={name}
                onSelect={value => setName(value)}
              />
              <RadioButton
                option1="Low To High"
                option2="High To Low"
                label="Price"
                selectedOption={price}
                onSelect={value => setPrice(value)}
              />
              <RadioButton
                label="Show Results By"
                option1="Store"
                option2="Item"
                selectedOption={showResultsBy}
                onSelect={value => setShowResultsBy(value)}
              />
            </View>
          </>
        )}
      </ScrollView>
      <Button text="Apply" btnHeight={styles.height} style={styles.submitBtn} />
    </>
  );
};

export default withGradientBG(FilterSettings);

const styles = StyleSheet.create({
  bottom: {
    marginBottom: 0,
  },
  submitBtn: {
    borderRadius: 0,
    marginBottom: METRICS.verticalScale(-40),
    marginHorizontal: 0,
  },
  height: {
    height: METRICS.verticalScale(80),
  },
  radioBtnContainer: {
    paddingHorizontal: METRICS.scale(20),
    marginTop: METRICS.verticalScale(20),
  },
});
