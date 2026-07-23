import { StyleSheet, View, Image, Alert, TouchableOpacity, Text } from 'react-native';
import React, { useRef, useState } from 'react';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as MediaLibrary from 'expo-media-library';

const Camera = () => {
    const CameraRef = useRef(null);
    const [facing, setFacing] = useState("back");
    const [permission, requestPermission] = useCameraPermissions();
    const [mediaPermission, requestMediaLibraryPermission] = MediaLibrary.usePermissions({
        writeOnly: true,
    });
    const [photo, setPhoto] = useState(null);

    if (!permission) {
        return <View />;
    }

    if (!permission.granted) {
        return (
            <View style={styles.permissionContainer}>
                <TouchableOpacity
                    style={styles.permissionButton}
                    onPress={requestPermission}
                >
                    <Text style={styles.buttonText}>Grant Camera Permission</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const takePhoto = async () => {
        if (!CameraRef.current) return;

        try {
            const result = await CameraRef.current.takePictureAsync();
            if (!result) return;

            setPhoto(result.uri);

            const libraryPermission = mediaPermission?.granted
                ? mediaPermission
                : await requestMediaLibraryPermission();

            if (!libraryPermission.granted) {
                Alert.alert("Permission Denied", "Gallery permission is required.");
                return;
            }

            await MediaLibrary.saveToLibraryAsync(result.uri);
            Alert.alert("Success", "Photo Saved Successfully!");
        } catch (error) {
            console.log(error);
            Alert.alert("Error", "Failed to capture photo.");
        }
    };

    return (
        <View style={styles.container}>
            <CameraView
                ref={CameraRef}
                style={styles.camera}
                facing={facing}
            />

            <View style={styles.buttonContainer}>
                <TouchableOpacity
                    style={styles.button}
                    onPress={() =>
                        setFacing(facing === "back" ? "front" : "back")
                    }
                >
                    <Text style={styles.buttonText}>Flip Camera</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.button, styles.captureButton]}
                    onPress={takePhoto}
                >
                    <Text style={styles.buttonText}>Click Picture</Text>
                </TouchableOpacity>
            </View>

            {photo && (
                <Image
                    source={{ uri: photo }}
                    style={styles.image}
                />
            )}
        </View>
    );
};

export default Camera;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    camera: {
        flex: 1,
    },
    permissionContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    buttonContainer: {
        padding: 15,
        gap: 12,
        backgroundColor: "#fff",
    },
    button: {
        backgroundColor: "#007AFF",
        height: 55,
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 12,
        elevation: 4,
    },
    captureButton: {
        backgroundColor: "#28A745",
    },
    permissionButton: {
        backgroundColor: "#007AFF",
        paddingHorizontal: 25,
        height: 55,
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
    },
    buttonText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "600",
    },
    image: {
        width: 120,
        height: 120,
        marginTop: 20,
        alignSelf: "center",
        borderRadius: 10,
        borderWidth: 2,
        borderColor: "#ccc",
    },
});