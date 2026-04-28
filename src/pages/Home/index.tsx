import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Home() {
    return (
    <View style={styles.container}>
        <Text style={styles.title}>Prototipo de Lucas</Text>
        <Text style={styles.paragraph}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</Text>
    </View>
    );
}

const styles = StyleSheet.create({
    container: {
    flex: 1,
    padding: 32,
    },
    title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000', 
    },
    titparagraphle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000', 
    }
});