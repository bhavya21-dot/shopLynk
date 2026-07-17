import i18next from '../../i18n/index';
import { useDispatch, useSelector } from 'react-redux';
import { setLng } from '../../Redux/Slices/authSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useToggleLng = () => {
  const dispatch = useDispatch();
  const currentLng = useSelector(state => state.auth.lng);
  //console.log('Current Language: ', currentLng);
  const toggleLng = async () => {
    try {
      const nextLng = currentLng === 'en' ? 'arabic' : 'en';
      await AsyncStorage.setItem('user-language', nextLng);
      //console.log('Next Language: ', nextLng);
      dispatch(setLng(nextLng));
      await i18next.changeLanguage(nextLng);
    } catch (error) {}
  };
  return toggleLng;
};
