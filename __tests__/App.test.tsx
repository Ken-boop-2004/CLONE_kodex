/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

jest.mock(
  '@react-navigation/native',
  () => ({
    NavigationContainer: ({ children }: { children: React.ReactNode }) => <>{children}</>,
    DefaultTheme: {},
  }),
  { virtual: true },
);

jest.mock(
  '@react-navigation/native-stack',
  () => ({
    createNativeStackNavigator: () => ({
      Navigator: ({ children }: { children: React.ReactNode }) => <>{children}</>,
      Screen: ({ children }: { children: React.ReactNode }) => <>{children}</>,
    }),
  }),
  { virtual: true },
);

jest.mock(
  '@react-navigation/bottom-tabs',
  () => ({
    createBottomTabNavigator: () => ({
      Navigator: ({ children }: { children: React.ReactNode }) => <>{children}</>,
      Screen: ({ children }: { children: React.ReactNode }) => <>{children}</>,
    }),
  }),
  { virtual: true },
);

test('renders correctly', async () => {
  await ReactTestRenderer.act(() => {
    ReactTestRenderer.create(<App />);
  });
});
