import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function GoalItem(props: {
  text: string;
  onDeleteItem: () => void;
}) {
  return (
    <View style={styles.goalItem}>
      <Pressable
        android_ripple={{ color: "#6223b5" }}
        onPress={props.onDeleteItem}
        style={({ pressed }) => pressed && styles.pressedItem}
      >
        <Text style={styles.goalText}>{props.text}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  goalItem: {
    margin: 8,
    backgroundColor: "#5e0acc",
  },
  pressedItem: {
    opacity: 0.5,
  },
  goalText: {
    color: "white",
    padding: 8,
  },
});
