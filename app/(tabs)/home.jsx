import React from "react";
import { StyleSheet, Text, View, Button, Alert } from "react-native";
import { router } from "expo-router";
import * as SecureStore from "expo-secure-store";

const Home = () => {
  const handleLogout = async () => {
    await SecureStore.deleteItemAsync("token");
    await SecureStore.deleteItemAsync("biometric");

    Alert.alert("Success", "Logged out successfully");
    router.replace("/login");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏠 Home Screen</Text>

      <Button title="Logout" onPress={handleLogout} />
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#121212",
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 30,
  },
});