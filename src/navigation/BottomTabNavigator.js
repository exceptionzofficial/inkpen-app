import React from 'react';
import { View, StyleSheet, Platform, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS } from '../constants';

import HomeScreen from '../screens/home/HomeScreen';
import CategoriesScreen from '../screens/category/CategoriesScreen';
import CustomProjectScreen from '../screens/custom/CustomProjectScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import CartScreen from '../screens/cart/CartScreen';

import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
  const { theme, isDark } = useTheme();
  const { cartItems } = useCart();
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: [
          styles.tabBar, 
          { 
            backgroundColor: theme.card, 
            shadowColor: isDark ? '#000' : '#000',
            height: (Platform.OS === 'ios' ? 88 : 65) + insets.bottom,
            paddingBottom: insets.bottom > 0 ? insets.bottom : 10,
          }
        ],
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.textSecondary,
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
            <View style={[styles.addButton, { backgroundColor: theme.primary }]}>
              <Icon name="plus" size={30} color="#FFF" />
            </View>
          )
        }} 
      />
      <Tab.Screen 
        name="Cart" 
        component={CartScreen} 
        options={{ 
          tabBarLabel: 'Cart',
          tabBarIcon: ({ color }) => <Icon name="cart-outline" size={24} color={color} />,
          tabBarBadge: cartItems.length > 0 ? cartItems.length : null,
          tabBarBadgeStyle: {
            backgroundColor: theme.primary,
            color: '#FFF',
            fontSize: 10,
            fontWeight: '900',
          }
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
    paddingTop: 12,
    borderTopWidth: 0,
    elevation: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
  },
  tabBarLabel: {
    fontSize: 10,
    fontWeight: '700',
    marginBottom: 4,
  },
  addButton: {
    width: 58,
    height: 44,
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -8,
  }
});

export default BottomTabNavigator;
