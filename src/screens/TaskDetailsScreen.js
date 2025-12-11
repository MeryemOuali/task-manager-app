import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function TaskDetailsScreen({ route }) {
  const { taskId, task } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Détails de la tâche</Text>

      <Text style={styles.label}>ID :</Text>
      <Text style={styles.value}>{taskId}</Text>

      <Text style={styles.label}>Titre :</Text>
      <Text style={styles.value}>{task.title}</Text>

      <Text style={styles.label}>Description :</Text>
      <Text style={styles.value}>{task.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 20 },
  label: { fontSize: 14, fontWeight: "600", marginTop: 10 },
  value: { fontSize: 16 },
});

