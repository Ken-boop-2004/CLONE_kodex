const mockAsyncStorageGetItem = jest.fn().mockResolvedValue(null);

jest.mock(
  '@react-native-async-storage/async-storage',
  () => ({
    getItem: mockAsyncStorageGetItem,
    setItem: jest.fn().mockResolvedValue(undefined),
    removeItem: jest.fn().mockResolvedValue(undefined),
  }),
  { virtual: true },
);

jest.mock(
  'react-native-geolocation-service',
  () => ({
    getCurrentPosition: jest.fn((success) =>
      success({
        coords: { latitude: 0, longitude: 0 },
      }),
    ),
  }),
  { virtual: true },
);

jest.mock(
  'react-native-maps',
  () => {
    const View = () => null;
    return {
      __esModule: true,
      default: View,
      Marker: View,
    };
  },
  { virtual: true },
);

jest.mock(
  'react-native-permissions',
  () => ({
    check: jest.fn().mockResolvedValue('granted'),
    request: jest.fn().mockResolvedValue('granted'),
    RESULTS: { GRANTED: 'granted' },
    PERMISSIONS: {
      IOS: { LOCATION_WHEN_IN_USE: 'location' },
      ANDROID: { ACCESS_FINE_LOCATION: 'fine' },
    },
  }),
  { virtual: true },
);

// No push notification mocks needed now; the app uses a JS Alert shim.

jest.mock(
  'react-native-vision-camera',
  () => ({
    Camera: () => null,
    useCameraDevice: () => ({ id: 'mock' }),
    useCameraPermission: () => ({ hasPermission: true, requestPermission: jest.fn() }),
  }),
  { virtual: true },
);

jest.mock(
  'react-native-share',
  () => ({
    open: jest.fn().mockResolvedValue(undefined),
  }),
  { virtual: true },
);

jest.mock(
  'react-native-screens',
  () => ({
    enableScreens: jest.fn(),
  }),
  { virtual: true },
);


