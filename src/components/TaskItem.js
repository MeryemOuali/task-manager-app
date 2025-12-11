import React from "react";
import { View, Text, Switch, StyleSheet } from "react-native";

export default function TaskItem({ title, completed, onToggle }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Switch value={completed} onValueChange={onToggle} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 14,
    marginVertical: 6,
    borderRadius: 10,
    backgroundColor: "#f7f7f7",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  title: {
    fontSize: 16,
    fontWeight: "500",
  },
});


