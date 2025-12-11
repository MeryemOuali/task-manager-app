import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import LoginScreen from "../screens/LoginScreen";
import TasksScreen from "../screens/TasksScreen";
import TaskDetailsScreen from "../screens/TaskDetailsScreen";
import ProfileScreen from "../screens/ProfileScreen";

const RootStack = createNativeStackNavigator();
const TasksStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function TasksStackNavigator() {
  return (
    <TasksStack.Navigator>
      <TasksStack.Screen
        name="TasksList"
        component={TasksScreen}
        options={{ title: "Mes tâches" }}
      />
      <TasksStack.Screen
        name="TaskDetails"
        component={TaskDetailsScreen}
        options={{ title: "Détails" }}
      />
    </TasksStack.Navigator>
  );
}

function MainTabs({ route }) {
  const { userId, role } = route.params;

  return (
    <Tab.Navigator>
      <Tab.Screen name="Tasks" component={TasksStackNavigator} />
      <Tab.Screen name="Profile">
        {(props) => (
          <ProfileScreen {...props} userId={userId} role={role} />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <RootStack.Navigator screenOptions={{ headerShown: false }}>
      <RootStack.Screen name="Login" component={LoginScreen} />
      <RootStack.Screen name="MainApp" component={MainTabs} />
    </RootStack.Navigator>
  );
}
