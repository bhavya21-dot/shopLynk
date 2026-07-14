import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN = 'user_token';

export const StoreToken = {
  saveToken: async token => {
    try {
      await AsyncStorage.setItem(TOKEN, token);
      console.log('Token saved: ', token);
    } catch (error) {
      console.error('Error saving the token: ', error);
    }
  },
  getToken: async () => {
    try {
      const token = await AsyncStorage.getItem(TOKEN);
      console.log('Fetched the token from storage: ', token);
      return token;
    } catch (error) {
      console.error('Error getting the token: ', error);
    }
  },
  removeToken: async () => {
    try {
      await AsyncStorage.removeItem(TOKEN);
    } catch (error) {
      console.error('Error removing the token: ', error);
    }
  },
};
