import i18next from '../../i18n/index';
import { useDispatch, useSelector } from 'react-redux';
import { setLng } from '../../Redux/Slices/authSlice';

export const useToggleLng = () => {
  const dispatch = useDispatch();
  const currentLng = useSelector(state => state.auth.lng);
  console.log('Current Language: ', currentLng);
  const toggleLng = async () => {
    const nextLng = currentLng === 'en' ? 'arabic' : 'en';
    console.log('Next Language: ', nextLng);
    dispatch(setLng(nextLng));
    await i18next.changeLanguage(nextLng);
  };
  return toggleLng;
};
