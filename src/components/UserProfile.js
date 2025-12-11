import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

export default function UserProfile({ name, userId, role }) {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: "https://i.pravatar.cc/150?img=5" }}
        style={styles.avatar}
      />

      <View>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.info}>ID : {userId}</Text>
        <Text style={styles.info}>Rôle : {role}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 12,
    elevation: 2,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginRight: 14,
  },
  name: {
    fontSize: 20,
    fontWeight: "700",
  },
  info: {
    fontSize: 14,
    color: "#555",
  },
});


