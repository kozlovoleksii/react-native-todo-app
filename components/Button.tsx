import { COLORS } from "@/constants/colors";
import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";

type ButtonProps = {
  name: string;
  onPress: () => void;

};

const Button = ({ name, onPress }: ButtonProps) => {
 
  return (
    <Pressable onPress={onPress}>
      <Text style={styles.btn}>{name}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  btn: {
    fontSize: 20,
    fontWeight: 700,
    backgroundColor: COLORS.primary,
    color: COLORS.white,
    paddingVertical: 20,
    borderRadius: 20,
    textAlign: "center",
    marginBottom:40,
  },
});

export default Button;
