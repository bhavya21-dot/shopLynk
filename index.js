/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './src/App';
import { name as appName } from './app.json';
import { setupMockAPI } from './src/Redux/API/api.mock';

// if (__DEV__) {
//   setupMockAPI();
// }

AppRegistry.registerComponent(appName, () => App);
