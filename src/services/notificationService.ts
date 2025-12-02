import { Alert } from 'react-native';

let isConfigured = false;

// Lightweight, JS-only "notification" layer to avoid depending on
// legacy native push libraries that break Gradle (jcenter()).
export const initializePushNotifications = () => {
  if (isConfigured) {
    return;
  }
  // In a real app you could wire this to FCM/APNS or a maintained lib.
  isConfigured = true;
};

export const notifyEncounter = (pokemonName: string) => {
  Alert.alert(
    'Nearby Pokémon spotted!',
    `${pokemonName} is nearby. Open Hunt mode to capture it.`,
  );
};

