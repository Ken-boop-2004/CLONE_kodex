This project is a feature-rich Pokédex inspired experience built with bare React Native.

## What’s Included

- **Pokédex core**: Search by name/ID/type with text or voice, type filters, offline cache for the last 10 searches, and evolution/flavor detail pages.
- **Geolocation hunt mode**: Uses GPS + `react-native-maps` to spawn encounters based on real-world biomes, complete with local notifications.
- **AR/Camera**: Lightweight AR overlay leveraging `react-native-vision-camera` + device sensors for capture and AR exploration.
- **VR-lite**: Gyroscope-driven 360° habitat viewer built on `react-native-sensors`.
- **Mic & multimedia**: Voice search through `react-native-voice`, lazy-loaded sprites, and capture gallery persistence.
- **Sharing & gamification**: Share detail entries or trainer progress, earn biome badges, and complete daily challenges without any external database.

# Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Install native dependencies

After cloning/installing JS deps, install pods for iOS:

```sh
cd ios && pod install
```

Android users should sync Gradle to ensure all native modules (`react-native-maps`, `react-native-vision-camera`, etc.) are registered.

## Step 2: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 3: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Testing & QA

- Run `npm test` for Jest suites (add more tests around hooks/services as needed).
- Hardware-driven features (camera, mic, GPS, notifications) require manual validation on device/emulator with permissions granted (`react-native-permissions` prompts automatically).
- To test offline caching, toggle airplane mode after performing a few searches; the recent search section will still populate the list.

## Environment & Security

- Sensitive keys (e.g., Google Maps) should be managed through `.env` + native config as usual. This project does not ship with any secrets.
- Permissions handled via `react-native-permissions` + module-specific requests (`VisionCamera`, `geolocation`, etc.).

## Reporting

When compiling the final submission, include:

1. A short screen recording walking through Pokédex search, detail view, hunt mode, AR capture, and profile screens.
2. Notable engineering challenges (e.g., AR overlay accuracy, notification scheduling) plus mitigations.
3. Any known limitations or device-specific caveats discovered during manual testing.
