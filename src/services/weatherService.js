import axios from 'axios';

const WEATHER_API_URL = 'https://api.open-meteo.com/v1/forecast';
const GEOCODING_API_URL = 'https://geocoding-api.open-meteo.com/v1/search';

export const fetchWeather = async (latitude, longitude) => {
    try {
        const response = await axios.get(WEATHER_API_URL, {
            params: {
                latitude,
                longitude,
                current_weather: true,
                // Adding daily max/min for forecast if needed later, but assignment asks for current weather primarily.
                // Let's stick to current_weather for now as per requirements.
            },
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching weather data:', error);
        throw error;
    }
};

export const searchCity = async (cityName) => {
    try {
        const response = await axios.get(GEOCODING_API_URL, {
            params: {
                name: cityName,
                count: 5,
                language: 'en',
                format: 'json',
            },
        });
        return response.data.results || [];
    } catch (error) {
        console.error('Error searching city:', error);
        throw error;
    }
};
