import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

// Screen Imports
import SplashScreen from './screens/SplashScreen';
import LoginScreen from './screens/LoginScreen';
import AuditorDashboardScreen from './screens/AuditorDashboardScreen';
import AuditDetailScreen from './screens/AuditDetailScreen';


export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  AuditorDashboard: undefined;
  AuditDetail: { branchName: string; dateText: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false, 
          animation: 'fade_from_bottom',
        }}
      >
        {/* Splash Page */}
        <Stack.Screen name="Splash" component={SplashScreen} />

        {/* Login Page */}
        <Stack.Screen name="Login" component={LoginScreen} />

       
        <Stack.Screen name="AuditorDashboard" component={AuditorDashboardScreen} />

        {/* Audit Detail Page */}
        <Stack.Screen name="AuditDetail" component={AuditDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}