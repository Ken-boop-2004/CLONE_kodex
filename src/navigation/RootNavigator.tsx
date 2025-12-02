import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { enableScreens } from 'react-native-screens';
import { PokedexScreen } from '../screens/PokedexScreen';
import { PokemonDetailScreen } from '../screens/PokemonDetailScreen';
import { HuntScreen } from '../screens/HuntScreen';
import { CaptureScreen } from '../screens/CaptureScreen';
import { ARExplorerScreen } from '../screens/ARExplorerScreen';
import { Habitat360Screen } from '../screens/Habitat360Screen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { colors } from '../constants/theme';
import { ARStackParamList, PokedexStackParamList, RootTabParamList } from './types';

// Optimize navigation primitives by using native screens implementation.
enableScreens(true);

const Stack = createNativeStackNavigator<PokedexStackParamList>();
const ARStack = createNativeStackNavigator<ARStackParamList>();
const Tab = createBottomTabNavigator<RootTabParamList>();

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.background,
  },
};

const Icon = ({ label }: { label: string }) => <Text>{label}</Text>;

const PokedexNavigator = () => (
  <Stack.Navigator>
    <Stack.Screen name="Pokedex" component={PokedexScreen} options={{ headerShown: false }} />
    <Stack.Screen
      name="PokemonDetail"
      component={PokemonDetailScreen}
      options={({ route }) => ({
        title: route.params.name.toUpperCase(),
      })}
    />
  </Stack.Navigator>
);

const ARNavigator = () => (
  <ARStack.Navigator>
    <ARStack.Screen name="ARExplorer" component={ARExplorerScreen} options={{ title: 'AR Explorer' }} />
    <ARStack.Screen name="Habitat360" component={Habitat360Screen} options={{ title: 'Habitat 360°' }} />
  </ARStack.Navigator>
);

export default function RootNavigator() {
  return (
    <NavigationContainer theme={navTheme}>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.subtleText,
        }}
      >
        <Tab.Screen
          name="PokedexTab"
          component={PokedexNavigator}
          options={{
            title: 'Pokédex',
            tabBarIcon: () => <Icon label="📘" />,
          }}
        />
        <Tab.Screen
          name="HuntTab"
          component={HuntScreen}
          options={{
            title: 'Hunt',
            tabBarIcon: () => <Icon label="🧭" />,
          }}
        />
        <Tab.Screen
          name="CaptureTab"
          component={CaptureScreen}
          options={{
            title: 'Capture',
            tabBarIcon: () => <Icon label="📷" />,
          }}
        />
        <Tab.Screen
          name="ARTab"
          component={ARNavigator}
          options={{
            title: 'AR/VR',
            tabBarIcon: () => <Icon label="🌀" />,
          }}
        />
        <Tab.Screen
          name="ProfileTab"
          component={ProfileScreen}
          options={{
            title: 'Profile',
            tabBarIcon: () => <Icon label="🎖️" />,
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

