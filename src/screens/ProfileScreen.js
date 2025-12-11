import React from "react";
import { View, Text, StyleSheet } from "react-native";
import UserProfile from "../components/UserProfile";

export default function ProfileScreen({ userId, role }) {
  return (
    <View style={styles.container}>
      <UserProfile
        name="Utilisateur connecté"
        userId={userId}
        role={role}
      />

      <Text style={styles.subtitle}>Profil</Text>
      <Text>Bienvenue dans votre espace personnel.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  subtitle: { fontSize: 18, fontWeight: "700", marginTop: 20 },
});

