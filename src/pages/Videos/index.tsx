import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import YoutubeIframe from 'react-native-youtube-iframe';

export default function Videos() {
    return (
    <View style={styles.container}>
        <Text style={styles.title}>Videos</Text>

        <YoutubeIframe
            videoId="CpkuUx9Gadk"
            height={180}
        />
    </View>
    )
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
});