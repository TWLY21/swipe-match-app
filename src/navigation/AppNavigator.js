import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {Text, View} from 'react-native';
import HomeScreen from '../screens/HomeScreen';
import MatchesScreen from '../screens/MatchesScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

function TabGlyph({focused, label}) {
  return (
    <View
      style={{
        width: 24,
        height: 24,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: focused ? '#0EA5E9' : '#334155',
      }}>
      <Text style={{color: '#fff', fontSize: 11, fontWeight: '700'}}>
        {label}
      </Text>
    </View>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({route}) => ({
          headerStyle: {backgroundColor: '#0F172A'},
          headerTitleStyle: {color: '#E2E8F0', fontWeight: '700'},
          headerTintColor: '#E2E8F0',
          tabBarStyle: {
            backgroundColor: '#020617',
            borderTopColor: '#1E293B',
            height: 64,
            paddingBottom: 8,
            paddingTop: 6,
          },
          tabBarActiveTintColor: '#38BDF8',
          tabBarInactiveTintColor: '#64748B',
          tabBarIcon: ({focused}) => {
            if (route.name === 'Home') {
              return <TabGlyph focused={focused} label="H" />;
            }
            if (route.name === 'Matches') {
              return <TabGlyph focused={focused} label="M" />;
            }
            return <TabGlyph focused={focused} label="P" />;
          },
        })}>
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Matches" component={MatchesScreen} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
