import {
  StyleSheet,
  View,
  TouchableOpacity,
  TextInput,
  Image,
} from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/Ionicons';
import { COLORS, METRICS, Typography } from '../../Config/AppStyling';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../i18n/locales/keys';
import { app_icons } from '../../Config/Icons';

const SearchBar = ({ search, setSearch, onFilter }) => {
  const { t } = useTranslation();
  return (
    <View style={styles.searchRow}>
      <View style={styles.searchBar}>
        <Image
          source={app_icons.SEARCHBARICON}
          resizeMode="contain"
          style={styles.icon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder={t(i18nKey.FORMPLACEHOLDERS.SEARCH)}
          placeholderTextColor={COLORS.BLACK}
          value={search}
          onChangeText={setSearch}
        />

        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Image source={app_icons.SEARCHCANCEL} resizeMode="contain" />
          </TouchableOpacity>
        )}
      </View>
      <TouchableOpacity
        style={styles.filterBtn}
        activeOpacity={0.8}
        onPress={onFilter}
      >
        <Image source={app_icons.FILTER} resizeMode="contain" />
      </TouchableOpacity>
    </View>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  searchRow: {
    flexDirection: 'row',
    marginBottom: METRICS.verticalScale(20),
    alignItems: 'center',
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    height: METRICS.verticalScale(44),
    backgroundColor: COLORS.OPAC_BLACK,
    borderRadius: METRICS.moderateScale(12),
    alignItems: 'center',
    paddingHorizontal: METRICS.scale(16),
    marginRight: METRICS.scale(12),
    opacity: 0.8,
  },
  icon: {
    width: METRICS.moderateScale(21),
    height: METRICS.moderateScale(21),
    marginRight: METRICS.scale(10),
  },
  searchInput: {
    flex: 1,
    fontSize: Typography.fontSizes.fs12,
    fontFamily: Typography.fontFamily.Primary.Medium,
  },
  filterBtn: {
    width: METRICS.scale(30),
    height: METRICS.verticalScale(30),
    borderRadius: METRICS.moderateScale(15),
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
