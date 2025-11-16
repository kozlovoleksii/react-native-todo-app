import { RootStackParamList } from "@/app/navigation/AppNavigation";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "expo-router";
import React from "react";
import { Image, Pressable, StyleSheet } from "react-native";

const ButtonBack = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <Pressable onPress={() => navigation.goBack()} style={styles.btnBack}>
      <Image source={require("../assets/icons/backArrow.png")}></Image>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  btnBack: {
    marginBottom: 30,
  },
});

export default ButtonBack;
