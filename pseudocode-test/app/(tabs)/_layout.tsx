import { Tabs } from 'expo-router';
import { StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function TabsLayout() {
  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#0f172a',
          tabBarInactiveTintColor: '#6b7280',
          tabBarStyle: {
            backgroundColor: '#ffffff',
            borderTopColor: '#e5e7eb',
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="home" color={color} size={size} />
            ),
          }}
        />

        <Tabs.Screen
          name="pseudocode"
          options={{
            title: 'Soal Pseudocode',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="code-slash" color={color} size={size} />
            ),
          }}
        />

        <Tabs.Screen
          name="utama"
          options={{
            title: 'Soal Utama',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="list-circle" color={color} size={size} />
            ),
          }}
        />
      </Tabs>
    </>
  );
}
