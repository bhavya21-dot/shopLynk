import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Modal,
  ScrollView,
  Image,
  TouchableWithoutFeedback,
} from 'react-native';
import React, { useCallback, useState } from 'react';
import { Calendar } from 'react-native-calendars';
import Entypo from 'react-native-vector-icons/Entypo';
import { todayDate } from '../../Helpers/DateTimeFormat';
import { COLORS, METRICS, Typography } from '../../Config/AppStyling';
import { CONSTANTS } from '../../Config/Constants';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../i18n/locales/keys';
import { app_icons } from '../../Config/Icons';

const currentYear = new Date().getFullYear();
const years = Array.from({ length: 50 }, (_, i) => currentYear - i);

export const CalendarComp = ({ visible, onClose, onSelect }) => {
  const { t } = useTranslation();
  const today = todayDate();
  //console.log('Today Date: ', today);
  const [selectedDate, setSelectedDate] = useState(today);
  const [currentMonth, setCurrentMonth] = useState(today.substring(0, 7));
  const [showYearPicker, setShowYearPicker] = useState(false);

  const handleSelect = () => {
    if (selectedDate) {
      onSelect({ dateString: selectedDate });
    }
  };

  const monthChange = useCallback(month => {
    setCurrentMonth(month.dateString.slice(0, 7));
  }, []);

  const renderHeader = useCallback(date => {
    const month = date.toString('MMMM');
    //console.log('Month: ', month);
    const year = date.getFullYear();
    const formattedMonth = `${month} ${year}`;
    //console.log('Formatted Month: ', formattedMonth);
    return (
      <TouchableOpacity
        style={styles.headerTrigger}
        onPress={() => setShowYearPicker(true)}
      >
        <Text style={styles.headerText}>{formattedMonth}</Text>
        <Entypo name="chevron-small-down" size={18} color={COLORS.BLACK} />
      </TouchableOpacity>
    );
  }, []);

  const renderArrow = useCallback(
    direction => (
      <Image
        source={
          direction === 'left'
            ? app_icons.CALENDARLEFTARROW
            : app_icons.CALENDARRIGHTARROW
        }
        resizeMode="contain"
      />
    ),
    [],
  );

  const handleYearSelect = year => {
    const monthPart = currentMonth.slice(5, 7) || '01';
    const nextMonth = `${year}-${monthPart}`;
    setCurrentMonth(nextMonth);
    setShowYearPicker(false);
  };
  return (
    <Modal
      visible={visible}
      //onRequestClose={onClose}
      transparent
      animationType="slide"
    >
      <TouchableOpacity
        style={styles.modalOverlay}
        onPress={onClose}
        activeOpacity={1}
      >
        <TouchableWithoutFeedback>
          <View style={styles.container}>
            {showYearPicker ? (
              <View style={styles.yearPickerContainer}>
                <Text style={styles.yearPickerTitle}>
                  {CONSTANTS.SELECT_YEAR}
                </Text>
                <ScrollView
                  contentContainerStyle={styles.yearGrid}
                  showsVerticalScrollIndicator={false}
                >
                  {years.map(year => (
                    <TouchableOpacity
                      key={year}
                      style={styles.yearButton}
                      onPress={() => handleYearSelect(year)}
                    >
                      <Text style={styles.yearText}>{year}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
                <TouchableOpacity
                  style={styles.closeYearBtn}
                  onPress={() => setShowYearPicker(false)}
                >
                  <Text style={styles.cancelText}>
                    {t(i18nKey.BUTTONS.BACK)}
                  </Text>
                </TouchableOpacity>
              </View>
            ) : (
              <>
                <Calendar
                  maxDate={today}
                  current={currentMonth}
                  onDayPress={day => setSelectedDate(day.dateString)}
                  hideExtraDays={true}
                  enableSwipeMonths={true}
                  onMonthChange={monthChange}
                  renderHeader={renderHeader}
                  hideArrows={false}
                  disableArrowLeft={false}
                  disableArrowRight={currentMonth >= today.substring(0, 7)}
                  markedDates={{
                    [selectedDate]: {
                      selected: true,
                      selectedColor: COLORS.BLACK,
                      selectedTextColor: COLORS.WHITE,
                    },
                  }}
                  theme={{
                    backgroundColor: COLORS.WHITE,
                    calendarBackground: COLORS.BG_GRADIENT_2,
                    textSectionTitleColor: COLORS.TITLE,
                    selectedDayBackgroundColor: COLORS.WHITE,
                    selectedDayTextColor: COLORS.WHITE,
                    monthTextColor: COLORS.BLACK,
                    textMonthFontSize: 16,
                  }}
                  renderArrow={renderArrow}
                />
                <View style={styles.buttonRow}>
                  <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
                    <Text style={styles.cancelText}>
                      {t(i18nKey.BUTTONS.CANCEL)}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.selectBtn}
                    onPress={handleSelect}
                  >
                    <Text style={styles.selectText}>
                      {t(i18nKey.BUTTONS.SELECT)}
                    </Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>
        </TouchableWithoutFeedback>
      </TouchableOpacity>
    </Modal>
  );
};

export default CalendarComp;

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: COLORS.OVERLAY,
    justifyContent: 'flex-end',
  },
  container: {
    width: '100%',
    backgroundColor: COLORS.BG_GRADIENT_2,
    padding: METRICS.moderateScale(10),
    borderRadius: 24,
    minHeight: METRICS.verticalScale(400),
  },
  buttonRow: {
    flexDirection: 'row',
    gap: METRICS.moderateScale(12),
    justifyContent: 'center',
    marginTop: METRICS.verticalScale(12),
  },
  cancelBtn: {
    width: METRICS.scale(120),
    paddingVertical: METRICS.verticalScale(12),
    borderRadius: 12,
    alignItems: 'center',
  },
  selectBtn: {
    width: METRICS.scale(120),
    paddingVertical: METRICS.verticalScale(12),
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelText: {
    fontWeight: '600',
    color: COLORS.RED,
  },
  selectText: {
    fontWeight: '600',
    color: COLORS.BLACK,
  },
  yearPickerContainer: {
    height: METRICS.verticalScale(340),
    alignItems: 'center',
    padding: METRICS.moderateScale(10),
  },
  yearPickerTitle: {
    fontSize: Typography.fontSizes.fs18,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    marginBottom: METRICS.verticalScale(15),
    color: COLORS.BLACK,
  },
  yearButton: {
    width: METRICS.scale(70),
    paddingVertical: METRICS.verticalScale(10),
    alignItems: 'center',
    backgroundColor: COLORS.WHITE,
    borderRadius: 8,
  },
  yearText: {
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.Medium,
    color: COLORS.BLACK,
  },
  yearGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: METRICS.moderateScale(10),
  },
  closeYearBtn: {
    marginTop: METRICS.verticalScale(15),
    padding: METRICS.verticalScale(10),
  },
  headerTrigger: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: METRICS.moderateScale(4),
    paddingVertical: 5,
  },
  headerText: {
    fontSize: Typography.fontSizes.fs16,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    color: COLORS.BLACK,
  },
});
