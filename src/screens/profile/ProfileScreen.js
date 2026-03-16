import React from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, StatusBar, Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../../constants';

const ProfileScreen = ({ navigation }) => {
  const stats = [
    { label: 'Products', value: '12' },
    { label: 'Followers', value: '2.4k' },
    { label: 'Rating', value: '4.9' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <Image 
            source={{ uri: 'https://i.pravatar.cc/200?u=jacob' }} 
            style={styles.profileAvatar} 
          />
          <Text style={styles.profileName}>Jacob Jones</Text>
          <Text style={styles.profileHandle}>@jacob_designs</Text>
          
          <View style={styles.statsContainer}>
            {stats.map((s, i) => (
              <View key={i} style={styles.statBox}>
                <Text style={styles.statValue}>{s.value}</Text>
                <Text style={styles.statLabel}>{s.label}</Text>
              </View>
            ))}
          </View>

          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.editBtn}>
              <Text style={styles.editBtnText}>Edit Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.shareBtn}>
              <Icon name="share-variant-outline" size={20} color="#000" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Categories / Tabs */}
        <View style={styles.tabSection}>
           <Text style={styles.sectionTitle}>My Designs</Text>
           <View style={styles.designGrid}>
              {[1, 2, 3, 4].map(i => (
                <View key={i} style={styles.designCard}>
                   <Image 
                      source={{ uri: `https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=300&auto=format&fit=crop&sig=${i}` }} 
                      style={styles.designImg} 
                   />
                </View>
              ))}
           </View>
        </View>

        <View style={styles.settingsSection}>
           <TouchableOpacity style={styles.settingItem}>
             <Icon name="cog-outline" size={24} color="#555" />
             <Text style={styles.settingLabel}>Settings</Text>
             <Icon name="chevron-right" size={20} color="#BBB" />
           </TouchableOpacity>
           <TouchableOpacity style={styles.settingItem}>
             <Icon name="wallet-outline" size={24} color="#555" />
             <Text style={styles.settingLabel}>Earnings</Text>
             <Icon name="chevron-right" size={20} color="#BBB" />
           </TouchableOpacity>
           <TouchableOpacity style={styles.settingItem} onPress={() => navigation.navigate('Welcome')}>
             <Icon name="logout" size={24} color={COLORS.primary} />
             <Text style={[styles.settingLabel, { color: COLORS.primary }]}>Sign Out</Text>
           </TouchableOpacity>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  profileHeader: { alignItems: 'center', padding: 30, backgroundColor: '#F8F9FE', borderBottomLeftRadius: 40, borderBottomRightRadius: 40 },
  profileAvatar: { width: 120, height: 120, borderRadius: 60, marginBottom: 15, borderWidth: 4, borderColor: '#FFF' },
  profileName: { fontSize: 24, fontWeight: '800', color: '#000' },
  profileHandle: { fontSize: 14, color: '#888', marginTop: 4 },
  
  statsContainer: { flexDirection: 'row', marginTop: 25, width: '100%', justifyContent: 'space-around' },
  statBox: { alignItems: 'center' },
  statValue: { fontSize: 18, fontWeight: '800', color: '#000' },
  statLabel: { fontSize: 12, color: '#888', marginTop: 2 },
  
  actionRow: { flexDirection: 'row', marginTop: 30, width: '100%', paddingHorizontal: 20 },
  editBtn: { flex: 1, height: 50, backgroundColor: '#000', borderRadius: 15, alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  editBtnText: { color: '#FFF', fontSize: 15, fontWeight: '700' },
  shareBtn: { width: 50, height: 50, backgroundColor: '#FFF', borderRadius: 15, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#EEE' },
  
  tabSection: { padding: 25 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#000', marginBottom: 20 },
  designGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  designCard: { width: '48%', height: 150, borderRadius: 20, backgroundColor: '#EEE', marginBottom: 15, overflow: 'hidden' },
  designImg: { width: '100%', height: '100%', resizeMode: 'cover' },
  
  settingsSection: { paddingHorizontal: 25 },
  settingItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  settingLabel: { flex: 1, marginLeft: 15, fontSize: 16, fontWeight: '600', color: '#333' }
});

export default ProfileScreen;
