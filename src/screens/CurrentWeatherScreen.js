import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const CurrentWeatherScreen = () => {
    return (
        <View style={styles.container}>
            <Text>Current Weather Screen</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default CurrentWeatherScreen;
