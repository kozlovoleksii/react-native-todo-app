import { COLORS } from "@/constants/colors";
import React from "react";
import {
  ImageBackground,
  StyleSheet,
  Text,
  View,
} from "react-native";

import Button from "@/components/Button";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigation";

const WelcomeScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <View style={styles.homeContainer}>
      <ImageBackground
        source={require("../../assets/images/bgHome.png")}
        style={styles.bgImage}
        imageStyle={styles.image}
      ></ImageBackground>
      <View style={styles.whiteCard}>
        <Text style={styles.title}>Building Better Workplaces</Text>
        <Text style={styles.subtitle}>
          Create a unique emotional story that describes better than words
        </Text>
        <Button
          name={"Get Started"}
          onPress={()=>navigation.navigate("home")}
        ></Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  homeContainer: {
    flex: 1,
    backgroundColor: COLORS.secondary,
  },
  bgImage: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "62%",
    justifyContent: "flex-start",
  },
  image: {
    resizeMode: "contain",
  },
  whiteCard: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "white",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 37,
    fontWeight: 700,
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 24,
    color: COLORS.grey,
    textAlign: "center",
    marginBottom: 42,
  },
  btn: {
    fontSize: 20,
    fontWeight: 700,
    backgroundColor: COLORS.primary,
    color: COLORS.white,
    paddingVertical: 20,
    borderRadius: 20,
    textAlign: "center",
  },
});

export default WelcomeScreen;
