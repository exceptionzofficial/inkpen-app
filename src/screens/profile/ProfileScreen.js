import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';
import { useWishlist } from '../../context/WishlistContext';

const ProfileScreen = ({ navigation }) => {
  const { theme, isDark, toggleTheme } = useTheme();
  const { wishlistItems } = useWishlist();
  
  const stats = [
    { label: 'Wishlist', value: wishlistItems.length.toString() },
    { label: 'Followers', value: '2.4k' },
    { label: 'Rating', value: '4.9' },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor={theme.background} />
      
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={[styles.profileHeader, { backgroundColor: isDark ? theme.card : '#F8F9FE' }]}>
          <Image 
            source={{ uri: 'https://i.pravatar.cc/200?u=jacob' }} 
            style={[styles.profileAvatar, { borderColor: theme.card }]} 
          />
          <Text style={[styles.profileName, { color: theme.textPrimary }]}>Jacob Jones</Text>
          <Text style={[styles.profileHandle, { color: theme.textSecondary }]}>@jacob_designs</Text>
          
          <View style={styles.statsContainer}>
            {stats.map((s, i) => (
              <View key={i} style={styles.statBox}>
                <Text style={[styles.statValue, { color: theme.textPrimary }]}>{s.value}</Text>
                <Text style={[styles.statLabel, { color: theme.textSecondary }]}>{s.label}</Text>
              </View>
            ))}
          </View>

          <View style={styles.actionRow}>
            <TouchableOpacity style={[styles.editBtn, { backgroundColor: isDark ? theme.primary : '#000' }]}>
              <Text style={styles.editBtnText}>Edit Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.shareBtn, { backgroundColor: theme.card, borderColor: theme.border }]}>
              <Icon name="share-variant-outline" size={20} color={theme.textPrimary} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.tabSection}>
           <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>My Designs (Wishlist)</Text>
           <View style={styles.designGrid}>
              {wishlistItems.length === 0 ? (
                <View style={styles.emptyWishlist}>
                  <Icon name="heart-outline" size={40} color={theme.textTertiary} />
                  <Text style={[styles.emptyText, { color: theme.textSecondary }]}>No items in wishlist</Text>
                </View>
              ) : (
                wishlistItems.map(item => (
                  <TouchableOpacity 
                    key={item.id} 
                    style={[styles.designCard, { backgroundColor: theme.surfaceLight }]}
                    onPress={() => navigation.navigate('ProductDetail', { product: item })}
                  >
                     <Image 
                        source={{ uri: item.image }} 
                        style={styles.designImg} 
                     />
                     <View style={styles.itemOverlay}>
                        <Icon name="heart" size={16} color="#E53935" />
                     </View>
                  </TouchableOpacity>
                ))
              )}
           </View>
        </View>

        <View style={styles.settingsSection}>
           <TouchableOpacity style={[styles.settingItem, { borderBottomColor: theme.border }]}>
             <Icon name="cog-outline" size={24} color={theme.textSecondary} />
             <Text style={[styles.settingLabel, { color: theme.textPrimary }]}>Settings</Text>
             <Icon name="chevron-right" size={20} color={theme.textTertiary} />
           </TouchableOpacity>
           
           {/* Theme Toggle */}
           <TouchableOpacity style={[styles.settingItem, { borderBottomColor: theme.border }]} onPress={toggleTheme}>
             <Icon name={isDark ? "weather-sunny" : "weather-night"} size={24} color={isDark ? "#FFC107" : "#555"} />
             <Text style={[styles.settingLabel, { color: theme.textPrimary }]}>{isDark ? "Light Mode" : "Dark Mode"}</Text>
             <View style={[styles.toggleSwitch, { backgroundColor: isDark ? theme.primary : '#DDD' }]}>
                <View style={[styles.toggleCircle, { alignSelf: isDark ? 'flex-end' : 'flex-start' }]} />
             </View>
           </TouchableOpacity>

           <TouchableOpacity style={[styles.settingItem, { borderBottomColor: theme.border }]}>
             <Icon name="wallet-outline" size={24} color={theme.textSecondary} />
             <Text style={[styles.settingLabel, { color: theme.textPrimary }]}>Earnings</Text>
             <Icon name="chevron-right" size={20} color={theme.textTertiary} />
           </TouchableOpacity>
           <TouchableOpacity style={[styles.settingItem, { borderBottomColor: theme.border }]} onPress={() => navigation.navigate('Welcome')}>
             <Icon name="logout" size={24} color={theme.primary} />
             <Text style={[styles.settingLabel, { color: theme.primary }]}>Sign Out</Text>
           </TouchableOpacity>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  profileHeader: { alignItems: 'center', padding: 30, borderBottomLeftRadius: 40, borderBottomRightRadius: 40 },
  profileAvatar: { width: 120, height: 120, borderRadius: 60, marginBottom: 15, borderWidth: 4 },
  profileName: { fontSize: 24, fontWeight: '800' },
  profileHandle: { fontSize: 14, marginTop: 4 },
  
  statsContainer: { flexDirection: 'row', marginTop: 25, width: '100%', justifyContent: 'space-around' },
  statBox: { alignItems: 'center' },
  statValue: { fontSize: 18, fontWeight: '800' },
  statLabel: { fontSize: 12, marginTop: 2 },
  
  actionRow: { flexDirection: 'row', marginTop: 30, width: '100%', paddingHorizontal: 20 },
  editBtn: { flex: 1, height: 50, borderRadius: 15, alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  editBtnText: { color: '#FFF', fontSize: 15, fontWeight: '700' },
  shareBtn: { width: 50, height: 50, borderRadius: 15, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  
  tabSection: { padding: 25 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 20 },
  designGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  designCard: { width: '48%', height: 150, borderRadius: 20, marginBottom: 15, overflow: 'hidden' },
  designImg: { width: '100%', height: '100%', resizeMode: 'cover' },
  
  settingsSection: { paddingHorizontal: 25 },
  settingItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15, borderBottomWidth: 1 },
  settingLabel: { flex: 1, marginLeft: 15, fontSize: 16, fontWeight: '600' },
  
  toggleSwitch: { width: 44, height: 24, borderRadius: 12, padding: 2, justifyContent: 'center' },
  toggleCircle: { width: 20, height: 20, borderRadius: 10, backgroundColor: '#FFF' },
  
  emptyWishlist: { width: '100%', padding: 40, alignItems: 'center', justifyContent: 'center' },
  emptyText: { marginTop: 10, fontSize: 14, fontWeight: '600' },
  itemOverlay: { position: 'absolute', top: 10, right: 10, backgroundColor: 'rgba(255,255,255,0.9)', padding: 4, borderRadius: 10 },
});

export default ProfileScreen;
