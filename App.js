import 'react-native-gesture-handler';
import React from 'react';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {StatusBar} from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';
import {MatchProvider} from './src/context/MatchContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#0F172A" />
      <MatchProvider>
        <AppNavigator />
      </MatchProvider>
    </SafeAreaProvider>
  );
}
