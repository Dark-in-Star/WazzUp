import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import ContactsScreen from '../screens/ContactsScreen';
import ScheduledListScreen from '../screens/ScheduledListScreen';
import { Home, CalendarClock } from 'lucide-react-native';

export type BottomTabParamList = {
  Contacts: undefined;
  Scheduled: undefined;
};

const Tab = createBottomTabNavigator<BottomTabParamList>();

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          if (route.name === 'Contacts')
            return <Home color={color} size={size} />;
          if (route.name === 'Scheduled')
            return <CalendarClock color={color} size={size} />;
          return null;
        },
        tabBarActiveTintColor: '#25D366',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: { paddingBottom: 4, height: 60 },
      })}
    >
      <Tab.Screen name="Contacts" component={ContactsScreen} />
      <Tab.Screen name="Scheduled" component={ScheduledListScreen} />
    </Tab.Navigator>
  );
}
