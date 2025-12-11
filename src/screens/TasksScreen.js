import React from "react";
import { View, FlatList } from "react-native";
import TaskCard from "../components/TaskCard";

const TASKS = [
  { id: 1, title: "Préparer la présentation", description: "Slides, structure..." },
  { id: 2, title: "Réviser le code", description: "Refactor des composants" },
  { id: 3, title: "Planifier la roadmap", description: "MVP, priorités" },
];

export default function TasksScreen({ navigation }) {
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <FlatList
        data={TASKS}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TaskCard
            title={item.title}
            description={item.description}
            onPressDetails={() =>
              navigation.navigate("TaskDetails", {
                taskId: item.id,
                task: item,
              })
            }
          />
        )}
      />
    </View>
  );
}
