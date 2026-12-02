/**
 * @format
 */

import { persistor, store } from './src/Redux/Store';
import App from './App';
import { AppRegistry } from 'react-native';
import { PersistGate } from 'redux-persist/integration/react';
import { Provider } from 'react-redux';
import { name as appName } from './app.json';



const Root = () => (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <App />
      </PersistGate>
    </Provider>

);

AppRegistry.registerComponent(appName, () => Root);
