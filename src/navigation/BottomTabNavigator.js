import React from 'react';
import { View, StyleSheet, Platform, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS } from '../constants';

import HomeScreen from '../screens/home/HomeScreen';
import CategoriesScreen from '../screens/category/CategoriesScreen';
import CustomProjectScreen from '../screens/custom/CustomProjectScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import ChatScreen from '../screens/chat/ChatScreen';

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textSecondary,
        tabBarShowLabel: true,
        tabBarLabelStyle: styles.tabBarLabel,
      })}>
      <Tab.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{ 
          tabBarLabel: 'Home',
          tabBarIcon: ({ color }) => <Icon name="home-outline" size={24} color={color} />
        }} 
      />
      <Tab.Screen 
        name="Marketplace" 
        component={CategoriesScreen} 
        options={{ 
          tabBarLabel: 'Marketplace',
          tabBarIcon: ({ color }) => <Icon name="store-outline" size={24} color={color} />
        }} 
      />
      <Tab.Screen 
        name="Add" 
        component={CustomProjectScreen} 
        options={{ 
          tabBarLabel: '',
          tabBarIcon: ({ focused }) => (
            <View style={styles.addButton}>
              <Icon name="plus" size={30} color="#FFF" />
            </View>
          )
        }} 
      />
      <Tab.Screen 
        name="Chat" 
        component={ChatScreen} 
        options={{ 
          tabBarLabel: 'Chat',
          tabBarIcon: ({ color }) => <Icon name="chat-outline" size={24} color={color} />
        }} 
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen} 
        options={{ 
          tabBarLabel: 'Profile',
          tabBarIcon: ({ focused, color }) => <Icon name="account-outline" size={24} color={color} />
        }} 
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#FFF',
    height: Platform.OS === 'ios' ? 90 : 70,
    paddingBottom: Platform.OS === 'ios' ? 30 : 10,
    paddingTop: 10,
    borderTopWidth: 0,
    elevation: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    position: 'absolute',
  },
  tabBarLabel: {
    fontSize: 10,
    fontWeight: '600',
    marginBottom: 5,
  },
  addButton: {
    width: 60,
    height: 45,
    backgroundColor: COLORS.primary,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -5,
  }
});

export default BottomTabNavigator;
