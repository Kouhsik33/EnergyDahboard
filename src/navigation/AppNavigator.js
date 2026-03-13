import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/FontAwesome6';
import { useTheme } from '../utils/theme';

import HomeScreen from '../screens/HomeScreen';
import AnalyticsScreen from '../screens/AnalyticsScreen';
import ControlsScreen from '../screens/ControlsScreen';

const Tab = createBottomTabNavigator();

const AppNavigator = () => {
  const { theme } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.glassBg,
          borderTopColor: theme.glassBorder,
          borderTopWidth: 1,
          paddingBottom: 8,
          paddingTop: 8,
          height: 70,
        },
        tabBarActiveTintColor: theme.accentBlue,
        tabBarInactiveTintColor: theme.textMuted,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          let iconStyle = {};

          if (route.name === 'Overview') {
            iconName = 'gauge-high';
          } else if (route.name === 'Analytics') {
            iconName = 'chart-line';
          } else if (route.name === 'Controls') {
            iconName = 'sliders';
          }

          return <Icon name={iconName} size={size} color={color} solid={focused} />;
        },
      })}
    >
      <Tab.Screen name="Overview" component={HomeScreen} />
      <Tab.Screen name="Analytics" component={AnalyticsScreen} />
      <Tab.Screen name="Controls" component={ControlsScreen} />
    </Tab.Navigator>
  );
};

export default AppNavigator;