import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Alert, ScrollView, RefreshControl } from 'react-native';
import * as Location from 'expo-location';
import { fetchWeather } from '../services/weatherService';

const CurrentWeatherScreen = () => {
    const [location, setLocation] = useState(null);
    const [weather, setWeather] = useState(null);
    const [errorMsg, setErrorMsg] = useState(null);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const loadWeatherData = useCallback(async () => {
        setLoading(true);
        setErrorMsg(null);
        try {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                setErrorMsg('Permission to access location was denied');
                setLoading(false);
                return;
            }

            let location = await Location.getCurrentPositionAsync({});
            setLocation(location);

            const weatherData = await fetchWeather(location.coords.latitude, location.coords.longitude);
            setWeather(weatherData);
        } catch (error) {
            setErrorMsg('Error fetching weather data');
            console.error(error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        loadWeatherData();
    }, [loadWeatherData]);

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        loadWeatherData();
    }, [loadWeatherData]);

    if (loading && !refreshing) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" color="#0000ff" />
            </View>
        );
    }

    if (errorMsg) {
        return (
            <View style={styles.container}>
                <Text style={styles.errorText}>{errorMsg}</Text>
                <Text style={styles.retryText} onPress={loadWeatherData}>Tap to Retry</Text>
            </View>
        );
    }

    return (
        <ScrollView
            contentContainerStyle={styles.container}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        >
            {weather && (
                <View style={styles.weatherContainer}>
                    <Text style={styles.title}>Current Location</Text>
                    <Text style={styles.coords}>
                        {location?.coords.latitude.toFixed(2)}, {location?.coords.longitude.toFixed(2)}
                    </Text>

                    <View style={styles.tempContainer}>
                        <Text style={styles.temperature}>
                            {weather.current_weather.temperature}°C
                        </Text>
                        <Text style={styles.condition}>
                            Wind Speed: {weather.current_weather.windspeed} km/h
                        </Text>
                    </View>
                </View>
            )}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 20,
    },
    weatherContainer: {
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    coords: {
        fontSize: 14,
        color: '#666',
        marginBottom: 20,
    },
    tempContainer: {
        alignItems: 'center',
        backgroundColor: '#f0f0f0',
        padding: 30,
        borderRadius: 15,
        width: '100%',
        minWidth: 300,
    },
    temperature: {
        fontSize: 64,
        fontWeight: 'bold',
        color: '#333',
    },
    condition: {
        fontSize: 18,
        marginTop: 10,
        color: '#555',
    },
    errorText: {
        fontSize: 18,
        color: 'red',
        textAlign: 'center',
        marginBottom: 20,
    },
    retryText: {
        fontSize: 16,
        color: 'blue',
        textDecorationLine: 'underline',
    },
});

export default CurrentWeatherScreen;
