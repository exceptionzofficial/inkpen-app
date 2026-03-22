import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, StatusBar, Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';
import { COLORS } from '../../constants';

const CustomProjectScreen = ({ navigation }) => {
  const { theme, isDark } = useTheme();
  const [published, setPublished] = useState(false);

  if (published) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
        <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor={isDark ? theme.card : theme.background} />
        <View style={styles.successContent}>
          <View style={[styles.successImageWrapper, { backgroundColor: theme.surfaceLight, borderRadius: 100 }]}>
            <Image 
              source={require('../../assets/logo.png')} 
              style={styles.successLogo}
            />
          </View>
          
          <Text style={[styles.successTitle, { color: theme.textPrimary }]}>Product Published!</Text>
          <Text style={[styles.successSub, { color: theme.textSecondary }]}>
            Your product has been successfully published, to is your
          </Text>

          <TouchableOpacity 
            style={[styles.viewProfileBtn, { backgroundColor: '#388E3C' }]}
            onPress={() => {
              setPublished(false);
              navigation.navigate('Profile');
            }}
          >
            <Text style={styles.viewProfileText}>View Profile</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor={isDark ? theme.card : theme.background} />
      <View style={[styles.header, { backgroundColor: theme.card }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
           <Icon name="arrow-left" size={24} color={theme.textPrimary} />
        </TouchableOpacity>
      </View>

      <View style={styles.emptyContent}>
        <View style={[styles.emptyImageWrapper, { backgroundColor: theme.surfaceLight }]}>
          <Image 
            source={require('../../assets/logo.png')} 
            style={styles.emptyLogo}
          />
        </View>
        
        <Text style={[styles.emptyTitle, { color: theme.textPrimary }]}>No Products Yet!</Text>
        <Text style={[styles.emptySub, { color: theme.textSecondary }]}>
          Start creating and be the first st to publish a product.
        </Text>

        <TouchableOpacity 
          style={[styles.publishBtn, { backgroundColor: theme.primary, shadowColor: theme.primary }]}
          onPress={() => setPublished(true)}
        >
          <Text style={styles.publishBtnText}>Publish Your Product</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: { padding: 20 },
  emptyContent: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 30, marginTop: -50 },
  emptyImageWrapper: { 
    width: 200, 
    height: 200, 
    borderRadius: 100, 
    backgroundColor: '#F8F9FE', 
    alignItems: 'center', 
    justifyContent: 'center',
    marginBottom: 40
  },
  emptyLogo: { width: 140, height: 140, resizeMode: 'contain' },
  emptyTitle: { fontSize: 24, fontWeight: '800', color: '#000', marginBottom: 15 },
  emptySub: { fontSize: 14, color: '#888', textAlign: 'center', lineHeight: 22, paddingHorizontal: 20, marginBottom: 40 },
  publishBtn: { 
    backgroundColor: COLORS.primary, 
    width: '100%', 
    height: 55, 
    borderRadius: 15, 
    alignItems: 'center', 
    justifyContent: 'center',
    elevation: 4,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8
  },
  publishBtnText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
  
  successContent: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 30 },
  successImageWrapper: { 
    width: 200, 
    height: 200, 
    alignItems: 'center', 
    justifyContent: 'center',
    marginBottom: 40
  },
  successLogo: { width: 180, height: 180, resizeMode: 'contain' },
  successTitle: { fontSize: 24, fontWeight: '800', color: '#000', marginBottom: 15 },
  successSub: { fontSize: 14, color: '#888', textAlign: 'center', lineHeight: 22, paddingHorizontal: 20, marginBottom: 40 },
  viewProfileBtn: { 
    backgroundColor: '#388E3C', 
    width: '100%', 
    height: 55, 
    borderRadius: 15, 
    alignItems: 'center', 
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#388E3C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8
  },
  viewProfileText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
});

export default CustomProjectScreen;
