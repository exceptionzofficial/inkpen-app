import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { COLORS } from '../constants';

import BottomTabNavigator from './BottomTabNavigator';
import CategoryDetailScreen from '../screens/category/CategoryDetailScreen';
import ProductDetailScreen from '../screens/product/ProductDetailScreen';
import SearchScreen from '../screens/search/SearchScreen';
import MobileAppCategoriesScreen from '../screens/category/MobileAppCategoriesScreen';
import WebsiteCategoriesScreen from '../screens/category/WebsiteCategoriesScreen';

import WelcomeScreen from '../screens/auth/WelcomeScreen';
import VideoSplashScreen from '../screens/auth/VideoSplashScreen';
import { useTheme } from '../context/ThemeContext';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  const { theme } = useTheme();
  
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="VideoSplash"
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: theme.background },
          animation: 'slide_from_right',
        }}>
        <Stack.Screen name="VideoSplash" component={VideoSplashScreen} />
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="MainTabs" component={BottomTabNavigator} />
        <Stack.Screen name="CategoryDetail" component={CategoryDetailScreen} />
        <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
        <Stack.Screen name="Search" component={SearchScreen} />
        <Stack.Screen name="MobileAppCategories" component={MobileAppCategoriesScreen} />
        <Stack.Screen name="WebsiteCategories" component={WebsiteCategoriesScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
