import Button from "@/components/Button";
import ButtonBack from "@/components/ButtonBack";
import { COLORS } from "@/constants/colors";
import { TodoContext } from "@/context/TodoContext";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import React, { useContext, useState } from "react";
import {
  Keyboard,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { RootStackParamList } from "../navigation/AppNavigation";

const AddTodo = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [priority, setPriority] = React.useState<"high" | "medium" | "low">(
    "medium"
  );
  const [value, setValue] = useState("");
  const [emptyValue, setEmptyValue] = useState(false);
  const { addNewTask } = useContext(TodoContext);

  function handleAddNewTask() {
    if (value.trim().length === 0) {
      setEmptyValue(true);
      return;
    }
    addNewTask({
      id: Date.now(),
      title: value,
      priority: priority,
      status: "pending",
    });
    navigation.goBack();
  }
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <ButtonBack />
        <View style={styles.content}>
          <View style={styles.taskTitleBlock}>
            <Text style={styles.taskTitle}>Task Name</Text>
            <TextInput
              style={[styles.taskValue, emptyValue && styles.emptyTaskValue]}
              placeholder="New task..."
              placeholderTextColor={COLORS.grey}
              value={value}
              onChangeText={(text) => {
                setValue(text);
                setEmptyValue(false);
              }}
            ></TextInput>
          </View>
          <View style={styles.priorityBlock}>
            <Text style={styles.priorityTitle}>Priority</Text>

            <View style={styles.priorityButtons}>
              <Pressable
                onPress={() => setPriority("high")}
                style={[
                  styles.priorityBtn,
                  priority === "high" && styles.priorityHighActive,
                ]}
              >
                <Text
                  style={[
                    styles.priorityText,
                    priority === "high" && styles.priorityHighText,
                  ]}
                >
                  High
                </Text>
              </Pressable>

              <Pressable
                onPress={() => setPriority("medium")}
                style={[
                  styles.priorityBtn,
                  priority === "medium" && styles.priorityMediumActive,
                ]}
              >
                <Text
                  style={[
                    styles.priorityText,
                    priority === "medium" && styles.priorityMediumText,
                  ]}
                >
                  Medium
                </Text>
              </Pressable>

              <Pressable
                onPress={() => setPriority("low")}
                style={[
                  styles.priorityBtn,
                  priority === "low" && styles.priorityLowActive,
                ]}
              >
                <Text
                  style={[
                    styles.priorityText,
                    priority === "low" && styles.priorityLowText,
                  ]}
                >
                  Low
                </Text>
              </Pressable>
            </View>
          </View>
        </View>

        <Button name={"Save"} onPress={handleAddNewTask}></Button>
      </View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: "20%",
    backgroundColor: COLORS.backgroundScreensColor,
  },
  content: {
    flex: 1,
  },
  taskTitleBlock: {},
  taskTitle: { marginBottom: 10, color: COLORS.grey },
  taskValue: {
    borderColor: COLORS.grey,
    borderWidth: 1,
    borderRadius: 10,
    paddingInline: 10,
    paddingBlock: 20,
  },
  emptyTaskValue: {
    borderColor: "red",
    backgroundColor:"#fbe7e781",
  },
  priorityBlock: {
    marginTop: 30,
  },

  priorityTitle: {
    fontSize: 16,
    marginBottom: 10,
    color: COLORS.grey,
  },

  priorityButtons: {
    flexDirection: "row",
    gap: 10,
  },

  priorityBtn: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.grey,
  },

  priorityText: {
    color: COLORS.grey,
    fontWeight: "500",
  },

  priorityHighActive: {
    backgroundColor: "#FFE5E5",
    borderColor: COLORS.high,
  },
  priorityHighText: {
    color: COLORS.high,
  },

  priorityMediumActive: {
    backgroundColor: "#FFF2E0",
    borderColor: COLORS.medium,
  },
  priorityMediumText: {
    color: COLORS.medium,
  },

  priorityLowActive: {
    backgroundColor: "#E7FFE7",
    borderColor: "#66CC66",
  },
  priorityLowText: {
    color: COLORS.low,
  },
});

export default AddTodo;
