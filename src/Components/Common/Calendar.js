import { StyleSheet, Text, TouchableOpacity, View, Modal } from 'react-native';
import React, { useState } from 'react';
import { Calendar, CalendarList } from 'react-native-calendars';
import Entypo from 'react-native-vector-icons/Entypo';
import { todayDate } from '../../Helpers';
import { COLORS, METRICS } from '../../Config/AppStyling';

const CalendarComp = ({ visible, onClose, onSelect }) => {
  const today = todayDate();
  console.log('Today Date: ', today);
  const [selectedDate, setSelectedDate] = useState(today);
  const currentMonth = today.substring(0, 7);

  const handleSelect = () => {
    if (selectedDate) {
      onSelect({ dateString: selectedDate });
    }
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
          <Calendar
            maxDate={today}
            current={today}
            onDayPress={day => setSelectedDate(day.dateString)}
            hideExtraDays={true}
            enableSwipeMonths={true}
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
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.selectBtn} onPress={handleSelect}>
              <Text style={styles.selectText}>Select</Text>
            </TouchableOpacity>
          </View>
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
    gap: METRICS.scale(12),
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
});
