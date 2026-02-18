# Weather App

A React Native application built with Expo (SDK 54) that provides weather information based on current location and saved cities.

## Features

- **Current Location Weather**: Automatically detects your location and displays current weather conditions using Open-Meteo API.
- **City Search**: Search for any city worldwide using Open-Meteo Geocoding API.
- **Save Locations**: Save up to 5 favorite cities for quick access. Persisted locally using SQLite.
- **Saved Locations List**: View weather for all your saved cities in one place. Remove cities you no longer need.
- **Navigation**: Clean Bottom Tab Navigation for easy access to all features.

## Setup Instructions

1.  **Prerequisites**:
    - Node.js installed.
    - Expo Go app installed on your Android/iOS device.

2.  **Installation**:
    ```bash
    npm install
    ```

3.  **Run the App**:
    ```bash
    npm start
    ```
    - Scan the QR code with Expo Go (Android) or Camera app (iOS).

## Dependencies

- `expo` (~54.0.0)
- `expo-location`: For fetching device location.
- `expo-sqlite`: For local storage of saved cities.
- `axios`: For API requests.
- `@react-navigation/bottom-tabs`: For app navigation.

## API Usage

- **Weather Data**: [Open-Meteo API](https://open-meteo.com/) (No API key required).
- **Geocoding**: Open-Meteo Geocoding API.

## Assumptions

- The app uses the free Open-Meteo API which does not require an API key.
- "Current Weather" is defined as the current temperature and wind speed for simplicity.
- Location permissions are granted by the user. If denied, an error message is shown.

## Troubleshooting

- **Location Error**: Ensure location services are enabled on your device and permissions are granted to Expo Go.
- **Database Error**: If saved locations do not persist, ensure you are not running in a restricted environment (though Expo Go handles SQLite well).

## Tested On

- Android (Expo Go)
- iOS (Simulator/Expo Go)
