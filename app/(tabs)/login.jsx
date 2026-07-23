import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  Alert,
} from "react-native";
import * as SecureStore from "expo-secure-store";
import * as LocalAuthentication from "expo-local-authentication";
import { router } from "expo-router";

const Login = () => {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (name === "jilan" && password === "12345") {
      await SecureStore.setItemAsync("token", "bharat");
      await SecureStore.setItemAsync("biometric", "true");

      Alert.alert("Success", "Login Successful");
      router.replace("/home");
    } else {
      Alert.alert("Invalid Credentials", "Username or Password is incorrect.");
    }
  };

  const handleLoginWithFace = async () => {
    const biometric = await SecureStore.getItemAsync("biometric");
    const token = await SecureStore.getItemAsync("token");

    if (!token || biometric !== "true") {
      Alert.alert(
        "Biometric Login",
        "Please login with username and password first."
      );
      return;
    }

    const hasHardware = await LocalAuthentication.hasHardwareAsync();

    if (!hasHardware) {
      Alert.alert(
        "Unsupported",
        "Your device does not support Face ID or Fingerprint."
      );
      return;
    }

    const enrolled = await LocalAuthentication.isEnrolledAsync();

    if (!enrolled) {
      Alert.alert(
        "Not Enrolled",
        "Please enroll your Face ID or Fingerprint in device settings."
      );
      return;
    }

    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: "Authenticate",
      fallbackLabel: "Use Password",
      cancelLabel: "Cancel",
    });

    if (result.success) {
      Alert.alert("Success", "Login Successful");
      router.replace("/home");
    } else {
      Alert.alert("Failed", "Authentication Failed");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login Screen</Text>

      <TextInput
        placeholder="Enter Name"
        placeholderTextColor="#888"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <TextInput
        placeholder="Enter Password"
        placeholderTextColor="#888"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />

      <Button title="Login" onPress={handleLogin} />

      <View style={{ height: 20 }} />

      <Button
        title="Login With Face ID / Fingerprint"
        onPress={handleLoginWithFace}
      />
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#121212",
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 30,
  },

  input: {
    width: "90%",
    backgroundColor: "#1E1E1E",
    borderWidth: 1,
    borderColor: "#333",
    borderRadius: 12,
    padding: 14,
    marginBottom: 18,
    color: "#fff",
    fontSize: 16,
  },
});