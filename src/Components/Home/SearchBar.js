import { StyleSheet, View, TouchableOpacity, TextInput } from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/Ionicons';
import MCoIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, METRICS } from '../../Config/AppStyling';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../i18n/locales/keys';

const SearchBar = ({ search, setSearch, onFilter }) => {
  const { t } = useTranslation();
  return (
    <View style={styles.searchRow}>
      <View style={styles.searchBar}>
        <Icon
          name="search-outline"
          size={METRICS.moderateScale(20)}
          color={COLORS.GRAY_600}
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
            <Icon
              name="close-outline"
              size={METRICS.moderateScale(20)}
              color={COLORS.ICON_BLACK}
            />
          </TouchableOpacity>
        )}
      </View>
      <TouchableOpacity
        style={styles.filterBtn}
        activeOpacity={0.8}
        onPress={onFilter}
      >
        <MCoIcon
          name="tune-variant"
          size={METRICS.moderateScale(22)}
          color={COLORS.ICON_BLACK}
        />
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
    height: METRICS.verticalScale(48),
    backgroundColor: COLORS.OPAC_BLACK,
    borderRadius: METRICS.moderateScale(14),
    alignItems: 'center',
    paddingHorizontal: METRICS.scale(16),
    marginRight: METRICS.scale(12),
    opacity: 0.8,
  },
  icon: {
    marginRight: METRICS.scale(10),
  },
  searchInput: {
    flex: 1,
    fontSize: METRICS.moderateScale(12),
    color: COLORS.TITLE,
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
