import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, Button, ActivityIndicator, Alert, TouchableOpacity } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getSavedLocations, removeLocation } from '../db/database';
import { fetchWeather } from '../services/weatherService';

const SavedLocationsScreen = () => {
    const [locations, setLocations] = useState([]);
    const [loading, setLoading] = useState(false);

    const loadLocations = useCallback(async () => {
        setLoading(true);
        try {
            const savedLocs = await getSavedLocations();
            // Fetch weather for each location
            const locationsWithWeather = await Promise.all(
                savedLocs.map(async (loc) => {
                    try {
                        const weatherData = await fetchWeather(loc.latitude, loc.longitude);
                        return { ...loc, weather: weatherData };
                    } catch (error) {
                        console.error(`Error fetching weather for ${loc.city_name}:`, error);
                        return { ...loc, weather: null };
                    }
                })
            );
            setLocations(locationsWithWeather);
        } catch (error) {
            Alert.alert('Error', 'Failed to load saved locations');
        } finally {
            setLoading(false);
        }
    }, []);

    useFocusEffect(
        useCallback(() => {
            loadLocations();
        }, [loadLocations])
    );

    const handleDelete = async (id) => {
        try {
            await removeLocation(id);
            loadLocations(); // Refresh list
        } catch (error) {
            Alert.alert('Error', 'Failed to remove location');
        }
    };

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#0000ff" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {locations.length === 0 ? (
                <Text style={styles.emptyText}>No saved locations.</Text>
            ) : (
                <FlatList
                    data={locations}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                        <View style={styles.card}>
                            <View style={styles.info}>
                                <Text style={styles.cityName}>{item.city_name}</Text>
                                {item.weather ? (
                                    <>
                                        <Text style={styles.temp}>{item.weather.current_weather.temperature}°C</Text>
                                        <Text style={styles.desc}>Wind: {item.weather.current_weather.windspeed} km/h</Text>
                                    </>
                                ) : (
                                    <Text style={styles.errorText}>Weather unavailable</Text>
                                )}
                            </View>
                            <Button title="Remove" color="red" onPress={() => handleDelete(item.id)} />
                        </View>
                    )}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f5f5f5',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 18,
        textAlign: 'center',
        marginTop: 50,
        color: '#888',
    },
    card: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 20,
        marginBottom: 15,
        borderRadius: 10,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    info: {
        flex: 1,
    },
    cityName: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    temp: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
    },
    desc: {
        fontSize: 14,
        color: '#666',
    },
    errorText: {
        color: 'red',
        fontStyle: 'italic',
    },
});

export default SavedLocationsScreen;
