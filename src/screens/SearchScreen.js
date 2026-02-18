import React, { useState, useCallback } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet, Alert, TouchableOpacity, Keyboard } from 'react-native';
import { searchCity, fetchWeather } from '../services/weatherService';
import { addLocation, getSavedLocations } from '../db/database';
import { useFocusEffect } from '@react-navigation/native';

const SearchScreen = () => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [selectedCity, setSelectedCity] = useState(null);
    const [weather, setWeather] = useState(null);
    const [savedCount, setSavedCount] = useState(0);

    // Fetch saved count to disable button if needed
    useFocusEffect(
        useCallback(() => {
            const checkCount = async () => {
                const locations = await getSavedLocations();
                setSavedCount(locations.length);
            };
            checkCount();
        }, [])
    );

    const handleSearch = async () => {
        if (!query.trim()) return;
        Keyboard.dismiss();
        try {
            const data = await searchCity(query);
            setResults(data);
            setSelectedCity(null);
            setWeather(null);
        } catch (error) {
            Alert.alert('Error', 'Failed to search city');
        }
    };

    const handleSelectCity = async (city) => {
        setSelectedCity(city);
        setResults([]); // Clear results list
        try {
            const weatherData = await fetchWeather(city.latitude, city.longitude);
            setWeather(weatherData);
        } catch (error) {
            Alert.alert('Error', 'Failed to fetch weather for selected city');
        }
    };

    const handleSaveLocation = async () => {
        if (!selectedCity) return;
        try {
            await addLocation(selectedCity.name, selectedCity.latitude, selectedCity.longitude);
            Alert.alert('Success', 'Location saved successfully');
            setSavedCount(prev => prev + 1);
        } catch (error) {
            Alert.alert('Error', error.message);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.searchContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Search for a city..."
                    value={query}
                    onChangeText={setQuery}
                    returnKeyType="search"
                    onSubmitEditing={handleSearch}
                />
                <Button title="Search" onPress={handleSearch} />
            </View>

            {results.length > 0 && (
                <FlatList
                    data={results}
                    keyExtractor={(item) => item.id.toString()}
                    style={styles.resultsList}
                    renderItem={({ item }) => (
                        <TouchableOpacity style={styles.resultItem} onPress={() => handleSelectCity(item)}>
                            <Text>{item.name}, {item.country}</Text>
                        </TouchableOpacity>
                    )}
                />
            )}

            {selectedCity && weather && (
                <View style={styles.weatherContainer}>
                    <Text style={styles.cityName}>{selectedCity.name}, {selectedCity.country}</Text>
                    <Text style={styles.temp}>{weather.current_weather.temperature}°C</Text>
                    <Text style={styles.desc}>Wind: {weather.current_weather.windspeed} km/h</Text>

                    <Button
                        title={savedCount >= 5 ? "Limit Reached (Max 5)" : "Save Location"}
                        onPress={handleSaveLocation}
                        disabled={savedCount >= 5}
                    />
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
    },
    searchContainer: {
        flexDirection: 'row',
        marginBottom: 20,
        alignItems: 'center',
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        borderRadius: 5,
        marginRight: 10,
    },
    resultsList: {
        maxHeight: 200,
    },
    resultItem: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    weatherContainer: {
        marginTop: 20,
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#f9f9f9',
        borderRadius: 10,
    },
    cityName: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    temp: {
        fontSize: 48,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    desc: {
        fontSize: 16,
        marginBottom: 20,
    },
});

export default SearchScreen;
