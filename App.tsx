import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { LogBox } from 'react-native';
import { AppRegistry } from 'react-native';
import { name as appName } from './app.json';
import MainNavigation from './src/Navigation/MainNavigation';

LogBox.ignoreLogs(['Warning: ...']);
LogBox.ignoreAllLogs();

const App = () => {
  AppRegistry.registerComponent(appName, () => App);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <MainNavigation />
    </GestureHandlerRootView>
  );
};

export default App;
