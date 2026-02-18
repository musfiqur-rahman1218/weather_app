import * as SQLite from 'expo-sqlite';

const dbPromise = SQLite.openDatabaseAsync('weather.db');

export const initDatabase = async () => {
  const db = await dbPromise;
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS locations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      city_name TEXT NOT NULL,
      latitude REAL,
      longitude REAL
    );
  `);
};

export const getSavedLocations = async () => {
  const db = await dbPromise;
  const allRows = await db.getAllAsync('SELECT * FROM locations');
  return allRows;
};

export const addLocation = async (cityName, latitude, longitude) => {
  const db = await dbPromise;
  // Check count
  const countResult = await db.getFirstAsync('SELECT COUNT(*) as count FROM locations');
  if (countResult.count >= 5) {
    throw new Error('Maximum of 5 saved locations reached.');
  }
  
  const result = await db.runAsync(
    'INSERT INTO locations (city_name, latitude, longitude) VALUES (?, ?, ?)',
    [cityName, latitude, longitude]
  );
  return result.lastInsertRowId;
};

export const removeLocation = async (id) => {
  const db = await dbPromise;
  await db.runAsync('DELETE FROM locations WHERE id = ?', [id]);
};
