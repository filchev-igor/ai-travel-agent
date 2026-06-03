import React, { useState } from "react";
import { Text, TouchableOpacity, StyleSheet, Platform } from "react-native";
import { ChevronDown } from "lucide-react-native";
import DateTimePicker from "@react-native-community/datetimepicker";

type Props = {
  startDate: string;
  endDate: string;
  onStartDateChange: (date: string) => void;
  onEndDateChange: (date: string) => void;
  formatDisplayDate: (dateStr: string) => string;
};

const DateInputs = ({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  formatDisplayDate,
}: Props) => {
  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);

  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  };

  const parseDate = (dateStr: string): Date => {
    if (!dateStr) return new Date();
    const [year, month, day] = dateStr.split("-").map(Number);
    return new Date(year, month - 1, day);
  };

  const handleStartDateChange = (event: any, selectedDate?: Date) => {
    setShowStartPicker(false);
    if (selectedDate) {
      const year = selectedDate.getFullYear();
      const month = String(selectedDate.getMonth() + 1).padStart(2, "0");
      const day = String(selectedDate.getDate()).padStart(2, "0");
      onStartDateChange(`${year}-${month}-${day}`);
    }
  };

  const handleEndDateChange = (event: any, selectedDate?: Date) => {
    setShowEndPicker(false);
    if (selectedDate) {
      const year = selectedDate.getFullYear();
      const month = String(selectedDate.getMonth() + 1).padStart(2, "0");
      const day = String(selectedDate.getDate()).padStart(2, "0");
      onEndDateChange(`${year}-${month}-${day}`);
    }
  };

  const getMinimumDateForEnd = (): Date => {
    if (startDate) {
      return parseDate(startDate);
    }
    return new Date();
  };

  return (
    <>
      <TouchableOpacity
        style={styles.selector}
        onPress={() => setShowStartPicker(true)}
      >
        <Text style={startDate ? styles.selectedText : styles.placeholderText}>
          {startDate ? formatDisplayDate(startDate) : "Start date"}
        </Text>
        <ChevronDown size={16} color="#0C1445" />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.selector}
        onPress={() => setShowEndPicker(true)}
      >
        <Text style={endDate ? styles.selectedText : styles.placeholderText}>
          {endDate ? formatDisplayDate(endDate) : "End date"}
        </Text>
        <ChevronDown size={16} color="#0C1445" />
      </TouchableOpacity>

      {showStartPicker && (
        <DateTimePicker
          value={parseDate(startDate) || new Date()}
          mode="date"
          display={Platform.OS === "ios" ? "spinner" : "default"}
          onChange={handleStartDateChange}
          minimumDate={new Date()}
        />
      )}

      {showEndPicker && (
        <DateTimePicker
          value={parseDate(endDate) || getMinimumDateForEnd()}
          mode="date"
          display={Platform.OS === "ios" ? "spinner" : "default"}
          onChange={handleEndDateChange}
          minimumDate={getMinimumDateForEnd()}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  selector: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    gap: 61,
    width: "100%",
    height: 44,
    backgroundColor: "#F2F2ED",
    borderWidth: 1,
    borderColor: "#69425F",
    borderRadius: 4,
    marginBottom: 12,
  },
  placeholderText: {
    fontFamily: "Inter",
    fontWeight: "400" as const,
    fontSize: 12,
    lineHeight: 15,
    color: "#0C1445",
  },
  selectedText: {
    fontFamily: "Inter",
    fontWeight: "700" as const,
    fontSize: 12,
    lineHeight: 15,
    color: "#0C1445",
  },
});

export default DateInputs;
