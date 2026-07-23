import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Home = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Expo Notifications Demo </Text>

            <TextInput placeholder='Enter title' value={title} onChangeText={setTitle} style={styles.input} />

            < TextInput keyboardType='numeric' placeholder='Enter time in sec' value={second} onChangeText={setSecond} style={styles.input} />
            < Button title="Schedule Notification" onPress={scheduleNotification} />

            < View style={{ height: 20 }} />

            <BUtton title="clear ALL" onPress={clearAll} />

        </View >
    )
}

export default Home;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: "20",
        backgroundColor: "red",
        marginEnd: 20
    },
    title: {
        fontSize: 22,

    }
})