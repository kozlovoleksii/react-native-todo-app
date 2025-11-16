import { RootStackParamList } from "@/app/navigation/AppNavigation";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import React from "react";
import { Image, Pressable, StyleSheet, View } from "react-native";

const BottomTabs = () => {
  const navigation =
      useNavigation <NativeStackNavigationProp<RootStackParamList>>();

  return (
    <View style={styles.bottomTabsContainer}>
      <Pressable onPress={() => navigation.navigate("welcome")}>
        <Image
          source={require("../assets/icons/Home.png")}
          style={styles.btnIcon}
        ></Image>
      </Pressable>
      <Pressable onPress={() => navigation.navigate("addTodo")}>
        <Image
          source={require("../assets/icons/Add.png")}
          style={styles.btnIconPlus}
        ></Image>
      </Pressable>
      <Pressable onPress={() => navigation.navigate("todoList")}>
        <Image
          source={require("../assets/icons/TodoList.png")}
          style={styles.btnIcon}
        ></Image>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  bottomTabsContainer: {
    flexDirection:"row",
    justifyContent:"space-between",
    paddingVertical:40,
    alignItems:"center"
  },
  btnIcon: {
    width: 30,
    height: 30,
  },
  btnIconPlus: {
    width: 80,
    height: 80,
  },
});

export default BottomTabs;
