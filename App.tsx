import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import RootNavigator from './src/navigation/RootNavigator';
import { initializePushNotifications } from './src/services/notificationService';

function App() {
  useEffect(() => {
    initializePushNotifications();
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#ef5350" />
      <RootNavigator />
    </SafeAreaProvider>
  );
}

export default App;
