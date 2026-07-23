import React, { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import * as Location from "expo-location";
import MapView, { Marker } from "react-native-maps";

const LocationScreen = () => {
    const [location, setLocation] = useState(null);

    const getCurrentLocation = async () => {
        let { status } = await Location.requestForegroundPermissionsAsync();

        if (status !== "granted") {
            Alert.alert("Access Denied", "Location Permission Required");
            return;
        }

        const currentLocation = await Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.High,
        });
2
        Alert.alert(
            "Location",
            `Latitude: ${currentLocation.coords.latitude}\nLongitude: ${currentLocation.coords.longitude}`
        );

        setLocation(currentLocation);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Location Demo Class</Text>

            <Pressable style={({ pressed }) => [
                styles.button,
                pressed && styles.buttonPressed,
            ]} onPress={getCurrentLocation}>
                <Text style={styles.buttonText}>Get Current Location</Text>
            </Pressable>

            {location && (
                <>
                    <Text style={styles.location}>
                        Latitude: {location.coords.latitude}
                    </Text>

                    <Text style={styles.location}>
                        Longitude: {location.coords.longitude}
                    </Text>
                </>
            )}

            {location && (
                <MapView
                    style={ styles.map}
                    region={{
                        latitude: location.coords.latitude,
                        longitude: location.coords.longitude,
                        latitudeDelta: 0.01,
                        longitudeDelta: 0.01,
                    }}
                >
                    <Marker
                        coordinate={{
                            latitude: location.coords.latitude,
                            longitude: location.coords.longitude,
                        }}
                        title="My Current Location"
                    />
                </MapView>
            )}
        </View>
    );
};

export default LocationScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "black",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        color: "white",
    },
    button: {
        backgroundColor: "white",
        padding: 15,
        margin: 20,
        borderRadius: 10,
    },
    buttonPressed: {
        backgroundColor: "gray",
        transform: [{ scale: 0.95 }],
    },
    buttonText: {
        fontSize: 16,
        fontWeight: "bold",
    },
    location: {
        color: "white",
        fontSize: 18,
        marginTop: 10,
    },
    map: {
        width: "90%",
        height: 250,
        marginTop: 40
       
    },
});