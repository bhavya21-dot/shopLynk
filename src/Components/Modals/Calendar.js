import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Modal,
  ScrollView,
} from 'react-native';
import React, { useState } from 'react';
import { Calendar } from 'react-native-calendars';
import Entypo from 'react-native-vector-icons/Entypo';
import { todayDate } from '../../Helpers';
import { COLORS, METRICS } from '../../Config/AppStyling';
import { CONSTANTS } from '../../Config/Constants';

const CalendarComp = ({ visible, onClose, onSelect }) => {
  const today = todayDate();
  console.log('Today Date: ', today);
  const [selectedDate, setSelectedDate] = useState(today);
  const [currentMonth, setCurrentMonth] = useState(today.substring(0, 7));
  const [showYearPicker, setShowYearPicker] = useState(false);

  const handleSelect = () => {
    if (selectedDate) {
      onSelect({ dateString: selectedDate });
    }
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 50 }, (_, i) => currentYear - i);

  const handleYearSelect = year => {
    const monthPart = currentMonth.slice(5, 7) || '01';
    const nextMonth = `${year}-${monthPart}`;
    setCurrentMonth(nextMonth);
    setShowYearPicker(false);
  };
  return (
    <Modal
      visible={visible}
      onRequestClose={onClose}
      transparent
      animationType="slide"
    >
      <View style={styles.modalOverlay}>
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
                <Text style={styles.cancelText}>{CONSTANTS.BACK}</Text>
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
                onMonthChange={month =>
                  setCurrentMonth(month.dateString.slice(0, 7))
                }
                renderHeader={date => {
                  const month = date.toString('MMMM');
                  console.log('Month: ', month);
                  const year = date.getFullYear();
                  const formattedMonth = `${month} ${year}`;
                  console.log('Formatted Month: ', formattedMonth);
                  return (
                    <TouchableOpacity
                      style={styles.headerTrigger}
                      onPress={() => setShowYearPicker(true)}
                    >
                      <Text style={styles.headerText}>{formattedMonth}</Text>
                      <Entypo
                        name="chevron-small-down"
                        size={18}
                        color={COLORS.BLACK}
                      />
                    </TouchableOpacity>
                  );
                }}
                hideArrows={false}
                disableArrowLeft={false}
                disableArrowRight={false}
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
                renderArrow={direction => (
                  <Entypo
                    name={
                      direction === 'left'
                        ? 'chevron-thin-left'
                        : 'chevron-thin-right'
                    }
                    color={COLORS.BLACK}
                  />
                )}
              />
              <View style={styles.buttonRow}>
                <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
                  <Text style={styles.cancelText}>{CONSTANTS.CANCEL}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.selectBtn}
                  onPress={handleSelect}
                >
                  <Text style={styles.selectText}>{CONSTANTS.SELECT}</Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>
      </View>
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
    //backgroundColor: COLORS.GRAY_250,
    paddingVertical: METRICS.verticalScale(12),
    borderRadius: 12,
    alignItems: 'center',
  },
  selectBtn: {
    width: METRICS.scale(120),
    //backgroundColor: COLORS.GRAY_250,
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
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: METRICS.verticalScale(15),
    color: COLORS.BLACK,
  },
  yearButton: {
    width: METRICS.scale(70),
    paddingVertical: METRICS.verticalScale(10),
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.05)',
    borderRadius: 8,
  },
  yearText: {
    fontSize: 14,
    fontWeight: '500',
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
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.BLACK,
  },
});
