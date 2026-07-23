import { StyleSheet, Text, TextInput, View, Pressable } from 'react-native';
import React, { useState } from 'react';
import * as Clipboard from 'expo-clipboard';

const clipboard = () => {
    const [text, setText] = useState('');
    const [pastedText, setPastedText] = useState('');

    const handleCopyText = async () => {
        await Clipboard.setStringAsync(text);
        alert('Text copied to clipboard!');
    }


    const handlePasteText = async () => {
        const clipboardText = await Clipboard.getStringAsync();

        setText(clipboardText);
    }


    return (
        <View style={styles.container}>
            <Text style={styles.title}>Clipboard Demo</Text>
            <TextInput
                value={text}
                onChangeText={setText}
                placeholder="Enter text to copy"
                style={styles.input}
            />


            <Pressable style={styles.button} onPress={handleCopyText}>
                <Text style={styles.buttonText}>Copy to Clipboard</Text>
            </Pressable>


            <Pressable style={styles.button} onPress={handlePasteText}>
                <Text style={styles.buttonText}>Paste from Clipboard</Text>
            </Pressable>

            {pastedText ? (
                <View style={styles.pastedContainer}>
                    <Text style={styles.label}>Pasted Text :</Text>
                    <Text style={styles.pastedText}>{pastedText}</Text>
                </View>
            ) : null}

        </View>
    );
};

export default clipboard;
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 50,
        justifyContent: 'center',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10,
        textAlign: 'center',
    },
    input: {
        borderWidth: 1,
        borderColor: 'gray',
        padding: 10,
        marginBottom: 10,
    },
    button: {
        backgroundColor: 'lightblue',
        padding: 10,
        borderRadius: 5,
        marginTop: 10,
    },
    buttonText: {
        textAlign: 'center',
        fontSize: 16,
        fontWeight: 'bold',
    }
})
