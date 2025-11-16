import React from "react";
import { Text, View, Pressable, StyleSheet } from "react-native";
import { Swipeable } from "react-native-gesture-handler";
import Checkbox from "expo-checkbox";
import { COLORS } from "@/constants/colors";

type Props = {
  id: number;
  title: string;
  status: "pending" | "done";
  priority: "high" | "medium" | "low";
  onDelete: (id: number) => void;
  onToggle: (id: number) => void;
};

const TodoItem = ({
  id,
  title,
  status,
  priority,
  onDelete,
  onToggle,
}: Props) => {
  const priorityColor =
    priority === "high"
      ? COLORS.high
      : priority === "medium"
      ? COLORS.medium
      : COLORS.low;

  function renderRightActions() {
    return (
      <Pressable style={styles.deleteBtn} onPress={() => onDelete(id)}>
        <Text style={styles.deleteText}>Delete</Text>
      </Pressable>
    );
  }

  return (
    <Swipeable renderRightActions={renderRightActions}>
      <Pressable onPress={() => onToggle(id)}>
        <View
          style={[
            styles.todoCard,
            status === "done" && styles.todoCardCompleted,
          ]}
        >
          <View style={styles.row}>
            <View
              style={[styles.priority, { backgroundColor: priorityColor }]}
            />

            <Text
              style={[styles.label, status === "done" && styles.labelCompleted]}
            >
              {title}
            </Text>

            <Checkbox
              style={styles.checkBox}
              value={status === "done"}
              onValueChange={() => onToggle(id)}
              color={status === "done" ? COLORS.primary : undefined}
            />
          </View>
        </View>
      </Pressable>
    </Swipeable>
  );
};

const styles = StyleSheet.create({
  todoCard: {
    backgroundColor: "white",
    paddingVertical: 20,
    paddingHorizontal: 10,
    borderRadius: 16,
    marginTop: 10,

    shadowColor: "#272525",
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  todoCardCompleted: {
    opacity: 0.4,
  },
  priority: {
    width: 20,
    height: 20,
    borderRadius: 999,
    marginRight: 10,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  label: {
    fontSize: 16,
    color: "#444",
  },
  labelCompleted: {
    color: "#A6A6A6",
    textDecorationLine: "line-through",
    textDecorationColor: "#A6A6A6",
  },
  checkBox: {
    marginLeft: "auto",
    marginRight: 10,
  },

  deleteBtn: {
    backgroundColor: "red",
    justifyContent: "center",
    alignItems: "center",
    width: 80,
    marginTop: 10,
    borderRadius: 16,
  },
  deleteText: {
    color: "white",
    fontWeight: "600",
  },
});

export default TodoItem;
