import React, { useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Modal,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Search } from "lucide-react-native";
import { RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import LocationInputs from "./LocationInputs";
import DateInputs from "./DateInputs";
import DropdownInput from "./DropdownInput";
import Header from "../../components/Header";
import { useHomeScreen } from "./useHomeScreen";
import {
  GROUP_OPTIONS,
  BUDGET_OPTIONS,
  getGroupLabel,
  getBudgetLabel,
} from "./constants";
import { RootStackParamList } from "../../types";

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, "Home">;
  route: RouteProp<RootStackParamList, "Home">;
};

const HomeScreen = ({ navigation, route }: Props) => {
  const initialData = route.params?.initialData;

  const {
    startLocation,
    setStartLocation,
    endLocation,
    setEndLocation,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    groupModalVisible,
    setGroupModalVisible,
    budgetModalVisible,
    setBudgetModalVisible,
    groupSize,
    setGroupSize,
    budget,
    setBudget,
    formatDisplayDate,
    onCombinePress,
  } = useHomeScreen();

  useEffect(() => {
    if (initialData) {
      console.log("[HomeScreen] Pre-filling form with:", initialData);
      setStartLocation(initialData.start);
      setEndLocation(initialData.end);
      setStartDate(initialData.startDate);
      setEndDate(initialData.endDate);
      setGroupSize(initialData.group);
      setBudget(initialData.budget);
    }
  }, [initialData]);

  const renderDropdownModal = (
    visible: boolean,
    onClose: () => void,
    options: { label: string; value: string }[],
    onSelect: (value: string) => void,
    title: string,
  ) => (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>{title}</Text>
          <FlatList
            data={options}
            keyExtractor={(item) => item.value}
            renderItem={({ item, index }) => (
              <TouchableOpacity
                style={[
                  styles.modalOption,
                  index === options.length - 1 && styles.modalOptionLast,
                ]}
                onPress={() => {
                  onSelect(item.value);
                  onClose();
                }}
              >
                <Text style={styles.modalOptionText}>{item.label}</Text>
              </TouchableOpacity>
            )}
          />
          <TouchableOpacity style={styles.modalCloseBtn} onPress={onClose}>
            <Text style={styles.modalCloseBtnText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  return (
    <View style={styles.container}>
      <Header />

      <ScrollView
        style={styles.body}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.bodyContent}
      >
        <View style={styles.centerContent}>
          <Text style={styles.subtitle}>
            Choose details of a trip and the application will combine several
            variants for you
          </Text>

          <LocationInputs
            startLocation={startLocation}
            endLocation={endLocation}
            onStartChange={setStartLocation}
            onEndChange={setEndLocation}
          />

          <DateInputs
            startDate={startDate}
            endDate={endDate}
            onStartDateChange={setStartDate}
            onEndDateChange={setEndDate}
            formatDisplayDate={formatDisplayDate}
          />

          <DropdownInput
            label="How many people in a group?"
            placeholder="How many people in a group?"
            selectedValue={groupSize}
            onPress={() => setGroupModalVisible(true)}
            displayText={groupSize ? getGroupLabel(groupSize) : ""}
          />

          <DropdownInput
            label="Select an applicable budget?"
            placeholder="Select an applicable budget"
            selectedValue={budget}
            onPress={() => setBudgetModalVisible(true)}
            displayText={budget ? getBudgetLabel(budget) : ""}
          />

          <TouchableOpacity onPress={onCombinePress} activeOpacity={0.8}>
            <LinearGradient
              colors={["#FFBABA", "#D000FF"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.button}
            >
              <Text style={styles.buttonText}>Combine journey</Text>
              <Search size={16} color="#F2F2ED" />
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {renderDropdownModal(
        groupModalVisible,
        () => setGroupModalVisible(false),
        GROUP_OPTIONS,
        setGroupSize,
        "Select number of people",
      )}
      {renderDropdownModal(
        budgetModalVisible,
        () => setBudgetModalVisible(false),
        BUDGET_OPTIONS,
        setBudget,
        "Select budget range",
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F2ED",
  },
  body: {
    flex: 1,
  },
  bodyContent: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingBottom: 30,
  },
  centerContent: {
    flex: 1,
    justifyContent: "center",
  },
  subtitle: {
    fontFamily: "Inter",
    fontWeight: "600",
    fontSize: 16,
    lineHeight: 19,
    color: "#000000",
    marginBottom: 20,
    marginTop: 10,
  },
  button: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
    gap: 10,
    width: "100%",
    height: 44,
    borderRadius: 4,
    marginTop: 24,
  },
  buttonText: {
    fontFamily: "Inter",
    fontWeight: "600",
    fontSize: 16,
    lineHeight: 19,
    color: "#F2F2ED",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#F2F2ED",
    borderRadius: 4,
    padding: 20,
    width: "80%",
    maxHeight: "70%",
  },
  modalTitle: {
    fontFamily: "Inter",
    fontSize: 16,
    fontWeight: "600",
    color: "#0C1445",
    textAlign: "center",
    marginBottom: 20,
  },
  modalOption: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#69425F",
  },
  modalOptionLast: {
    borderBottomWidth: 0,
  },
  modalOptionText: {
    fontFamily: "Inter",
    fontSize: 14,
    color: "#0C1445",
    textAlign: "center",
  },
  modalCloseBtn: {
    marginTop: 15,
    paddingVertical: 12,
    backgroundColor: "#0C1445",
    borderRadius: 4,
  },
  modalCloseBtnText: {
    textAlign: "center",
    fontSize: 14,
    fontWeight: "600",
    color: "#F2F2ED",
  },
});

export default HomeScreen;
