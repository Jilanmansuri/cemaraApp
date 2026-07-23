import React, { useState } from "react";
import {
  ActivityIndicator,
  Button,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import * as Contacts from "expo-contacts";

const ContactsScreen = () => {
  const [contactsList, setContactsList] = useState([]);
  const [loading, setLoading] = useState(false);

  const getContacts = async () => {
    setLoading(true);

    const { status } = await Contacts.requestPermissionsAsync();

    if (status !== "granted") {
      alert("Contacts permission denied!");
      setLoading(false);
      return;
    }

    const { data } = await Contacts.getContactsAsync({
      fields: [Contacts.Fields.PhoneNumbers],
    });

    setContactsList(data);
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>📱 Contact List</Text>

      <Button title="Get Contacts" onPress={getContacts} />

      {loading && (
        <ActivityIndicator
          size="large"
          style={{ marginTop: 20 }}
        />
      )}

      {!loading && contactsList.length === 0 && (
        <Text style={styles.emptyText}>No contacts loaded.</Text>
      )}

      <FlatList
        data={contactsList}
        keyExtractor={(item) => item.id}
        style={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>

            <Text style={styles.phone}>
              {item.phoneNumbers?.length > 0
                ? item.phoneNumbers[0].number
                : "No Number"}
            </Text>
          </View>
        )}
      />
    </View>
  );
};

export default ContactsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },

  heading: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  emptyText: {
    textAlign: "center",
    marginTop: 20,
    color: "gray",
    fontSize: 16,
  },

  list: {
    marginTop: 20,
  },

  card: {
    backgroundColor: "#f2f2f2",
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    elevation: 3,
  },

  name: {
    fontSize: 18,
    fontWeight: "bold",
  },

  phone: {
    fontSize: 15,
    color: "#555",
    marginTop: 5,
  },
});