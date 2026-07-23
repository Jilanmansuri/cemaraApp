import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Button,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AsyncStorageScreen = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [savedData, setSavedData] = useState(null);

  
  // Save Data
  const handleSaveData = async () => {
    try {
      const user = {
        name,
        email,
        password,
      };

      await AsyncStorage.setItem("user", JSON.stringify(user));

      alert("Data Saved");
      setSavedData(user);
    } catch (err) {
      console.log(err);
    }
  };

  // Get Data
  const handleGetData = async () => {
    try {
      const value = await AsyncStorage.getItem("user");

      if (value !== null) {
        const user = JSON.parse(value);
        setSavedData(user);
      }
    } catch (err) {
      console.log(err);
    }
  };

  // Remove Data
  const handleRemoveData = async () => {
    try {
      await AsyncStorage.removeItem("user");

      setName("");
      setEmail("");
      setPassword("");
      setSavedData(null);

      alert("Data Removed");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <View style={styles.container}>

      <TextInput
        placeholder="Enter Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <TextInput
        placeholder="Enter Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

      <TextInput
        placeholder="Enter Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />

      <Button title="Save Data" onPress={handleSaveData} />

      <View style={{ height: 20 }} />

      <Button title="Get Data" onPress={handleGetData} />

      <View style={{ height: 20 }} />

      <Button title="Remove Data" onPress={handleRemoveData} />

      <View style={{ marginTop: 20 }}>
        <Text>Name: {savedData?.name}</Text>
        <Text>Email: {savedData?.email}</Text>
        <Text>Password: {savedData?.password}</Text>
      </View>

    </View>
  );
};

export default AsyncStorageScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: "gray",
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
  },
});