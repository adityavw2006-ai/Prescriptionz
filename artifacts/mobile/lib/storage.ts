import { Platform } from 'react-native';

let AsyncStorage: any;

if (Platform.OS === 'web') {
  // Use localStorage on web
  AsyncStorage = {
    async getItem(key: string) {
      return localStorage.getItem(key);
    },
    async setItem(key: string, value: string) {
      localStorage.setItem(key, value);
    },
    async removeItem(key: string) {
      localStorage.removeItem(key);
    },
    async clear() {
      localStorage.clear();
    },
  };
} else {
  // Use react-native AsyncStorage on native
  AsyncStorage = require('@react-native-async-storage/async-storage').default;
}

export default AsyncStorage;
