import ButtonBack from "@/components/ButtonBack";
import TodoItem from "@/components/TodoItem";
import { COLORS } from "@/constants/colors";
import { TodoContext } from "@/context/TodoContext";
import React, { useContext } from "react";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

const TodoList = () => {
  const { tasks, deleteTask, deleteCompletedTasks, toggleTaskStatus } =
    useContext(TodoContext);

  return (
    <View style={styles.container}>
      <ButtonBack />

      {tasks.length === 0 ? (
        <View style={styles.emptyState}>
          <Image
            source={require("../../assets/images/empty.png")}
            style={styles.emptyIcon}
          />
          <Text style={styles.emptyTitle}>Here is empty...</Text>
          <Text style={styles.emptySubtitle}>Add your first task ✨</Text>
        </View>
      ) : (
        <>
          <View style={styles.headerBlock}>
            <Text style={styles.headerTitle}>My Todo List </Text>
          </View>

          <FlatList
            data={tasks}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <TodoItem
                id={item.id}
                title={item.title}
                status={item.status}
                priority={item.priority}
                onDelete={deleteTask}
                onToggle={toggleTaskStatus}
              />
            )}
          />
          {tasks.filter((item) => item.status === "done").length > 0 && (
            <Pressable style={styles.removeBtn} onPress={deleteCompletedTasks}>
              <Image
                source={require("../../assets/icons/delete.png")}
                style={styles.btnIconRemoveTask}
              ></Image>
            </Pressable>
          )}
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: "20%",
    backgroundColor: COLORS.backgroundScreensColor,
  },
  headerBlock: {
    alignItems: "center",
  },
  headerTitle: { fontSize: 26, fontWeight: "600", marginBottom: 4 },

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
    backgroundColor: "red",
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

  value: {
    fontSize: 16,
    fontWeight: "500",
  },
  removeBtn: {
    marginBottom: "30%",
    alignItems: "center",
  },
  btnIconRemoveTask: {
    width: 35,
    height: 35,
  },

  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    opacity: 0.7,
    marginBottom: "50%",
  },

  emptyIcon: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },

  emptyTitle: {
    fontSize: 22,
    fontWeight: "600",
    color: COLORS.grey,
  },

  emptySubtitle: {
    marginTop: 8,
    fontSize: 16,
    color: COLORS.grey,
  },
});

export default TodoList;
