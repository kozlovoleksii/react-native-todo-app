import ButtonBack from "@/components/ButtonBack";
import { COLORS } from "@/constants/colors";
import React, { useContext } from "react";
import { StyleSheet, Text, View } from "react-native";
import BottomTabs from "../../components/BottomTabs";
import { TodoContext } from "@/context/TodoContext";

const getStatusMessage = (total: number, completed: number) => {
  if (total === 0) {
    return "No tasks here yet 🫥";
  }

  if (completed === total) {
    return "All tasks are done! Great job 🤩";
  }

  if (completed > total / 2) {
    return "More than halfway — nice progress 💪";
  }

  return "Still some work to do! You can do it ⚡";
};

const Home = () => {
  const { tasks } = useContext(TodoContext);
  const total = tasks.length;
  const completed = tasks.filter(item=>item.status==="done").length;
  const pending = tasks.filter((item) => item.status === "pending").length;
  const message = getStatusMessage(total, completed);
  const today = new Date();
  const formatredDate = today.toLocaleDateString("us-US", {
    day: "numeric",
    month: "long",
  });

  return (
    <View style={styles.container}>
      <ButtonBack />
      <View style={styles.dateBlock}>
        <Text style={styles.date}>{formatredDate} ✍</Text>
        <Text style={styles.motivation}>You're doing great today! 🌟</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.statsCard}>
          <Text style={styles.statsTitle}>Your progress</Text>

          <View style={styles.row}>
            <Text style={styles.label}>Total tasks:</Text>
            <Text style={styles.value}>{total} 📋</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Completed:</Text>
            <Text style={styles.completedValue}>{completed} ✅</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Pending:</Text>
            <Text style={styles.pendingValue}>{pending} ⏳</Text>
          </View>
        </View>
        <View style={styles.messageCard}>
          <Text style={styles.messageText}>{message}</Text>
        </View>
      </View>

      <BottomTabs />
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

  dateBlock: {
    alignItems: "center",
  },
  date: {
    fontSize: 26,
    fontWeight: "600",
    marginBottom: 4,
  },
  content: {
    flex: 1,
  },

  motivation: {
    fontSize: 16,
    color: "#666",
    marginBottom: 20,
  },

  statsCard: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 16,
    marginTop: 10,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 5,
  },

  statsTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  label: {
    fontSize: 16,
    color: "#444",
  },

  value: {
    fontSize: 16,
    fontWeight: "500",
  },

  completedValue: {
    fontSize: 16,
    fontWeight: "600",
    color: "green",
  },

  pendingValue: {
    fontSize: 16,
    fontWeight: "600",
    color: "#C29B00",
  },

  messageCard: {
    backgroundColor: "#ccd8f7c6",
    padding: 16,
    borderRadius: 12,
    marginTop: 100,

    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },

  messageText: {
    fontSize: 16,
    textAlign: "center",
    color: "#3A3A3A",
    fontWeight: "500",
  },
});

export default Home;
