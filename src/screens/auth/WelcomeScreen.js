import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';
import { COLORS } from '../../constants';

const WelcomeScreen = ({ navigation }) => {
  const { theme, isDark } = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDark ? theme.background : '#121212' }]}>
      <StatusBar barStyle="light-content" backgroundColor={isDark ? theme.background : "#121212"} />
      <View style={styles.content}>
        <View style={styles.logoWrapper}>
          <View style={[styles.glow, { backgroundColor: theme.primary }]} />
          <Image
            source={require('../../assets/splash.jpeg')}
            style={styles.logo}
          />
        </View>

        <View style={styles.titleWrapper}>
          <Text style={styles.title}>InkPen</Text>
          <Text style={[styles.subtitle, { color: isDark ? theme.textSecondary : '#AAA' }]}>Create · Build · Sell</Text>
        </View>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: theme.primary }]}
          onPress={() => navigation.navigate('MainTabs')}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <TouchableOpacity><Text style={[styles.footerLink, { color: isDark ? theme.textTertiary : '#888' }]}>Sign Up</Text></TouchableOpacity>
          <View style={[styles.dot, { backgroundColor: isDark ? theme.divider : '#333' }]} />
          <TouchableOpacity><Text style={[styles.footerLink, { color: isDark ? theme.textTertiary : '#888' }]}>Log in</Text></TouchableOpacity>
          <View style={[styles.dot, { backgroundColor: isDark ? theme.divider : '#333' }]} />
          <TouchableOpacity onPress={() => navigation.navigate('MainTabs')}>
            <Text style={[styles.footerLink, { color: isDark ? theme.textTertiary : '#888' }]}>Skip</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },
  logoWrapper: {
    width: 250,
    height: 250,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  glow: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: COLORS.primary,
    opacity: 0.15,
    transform: [{ scale: 1.2 }],
  },
  logo: {
    width: 620,
    height: 620,
    resizeMode: 'contain',
  },
  titleWrapper: {
    alignItems: 'center',
    marginBottom: 60,
  },
  title: {
    fontSize: 48,
    fontWeight: '800',
    color: '#FFF',
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 16,
    color: '#AAA',
    marginTop: 5,
    letterSpacing: 1,
  },
  button: {
    backgroundColor: COLORS.primary,
    width: '100%',
    height: 55,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerLink: {
    color: '#888',
    fontSize: 14,
    fontWeight: '500',
  },
  dot: {
    width: 1,
    height: 15,
    backgroundColor: '#333',
    marginHorizontal: 15,
  },
});

export default WelcomeScreen;
