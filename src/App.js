import './i18n';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Routes from './Routes';
import { Provider } from 'react-redux';
import { store } from './Redux/store';

function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <Routes />
      </SafeAreaProvider>
    </Provider>
  );
}

export default App;
