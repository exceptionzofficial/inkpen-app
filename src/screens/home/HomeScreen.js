import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  FlatList,
  Dimensions,
  Animated,
  Image,
  ImageBackground,
  TextInput,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SIZES } from '../../constants';
import { SearchBar, ProductCard, CategoryCard, SectionHeader } from '../../components/common';
import {
  MAIN_CATEGORIES,
  BANNERS,
  TRENDING_PRODUCTS,
  FEATURED_PRODUCTS,
  NEW_ARRIVALS,
  PRODUCTS,
} from '../../data/mockData';
const BRAND_LOGO = require('../../assets/logo.png');

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const [search, setSearch] = useState('');

  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.headerTop}>
        <View style={styles.userSection}>
          <Image 
            source={{ uri: 'https://i.pravatar.cc/100?u=jacob' }} 
            style={styles.avatar} 
          />
          <View style={styles.welcomeTextWrapper}>
            <Text style={styles.welcomeTitle}>Welcome to InkPen, Jacob!</Text>
            <Text style={styles.notificationText}>You have 3 new notifications</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.bellBtn}>
          <Icon name="bell-outline" size={24} color="#000" />
          <View style={styles.bellBadge} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchSection}>
        <Icon name="magnify" size={22} color="#888" style={styles.searchIcon} />
        <TextInput 
          placeholder="Search" 
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>
    </View>
  );

  const categories = [
    { id: 1, name: 'Apps', icon: 'cellphone', color: '#E3F2FD', iconColor: '#2196F3' },
    { id: 2, name: 'Websites', icon: 'web', color: '#FCE4EC', iconColor: '#FF4081' },
    { id: 3, name: 'Logos', icon: 'palette', color: '#F3E5F5', iconColor: '#7C4DFF' },
    { id: 4, name: 'Graphics', icon: 'brush', color: '#FFEBEE', iconColor: '#FF5252' },
    { id: 5, name: 'Automation', icon: 'robot', color: '#FFF3E0', iconColor: '#FFAB40' },
  ];

  const creators = [
    { id: 1, name: "David's Design", avatar: 'https://i.pravatar.cc/100?u=david' },
    { id: 2, name: 'PixelPerfect', avatar: 'https://i.pravatar.cc/100?u=pixel' },
    { id: 3, name: 'Shara.J', avatar: 'https://i.pravatar.cc/100?u=shara' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      {renderHeader()}
      
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Category horizontal scroll */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll}>
          {categories.map(cat => (
            <TouchableOpacity key={cat.id} style={styles.catItem}>
              <View style={[styles.catIconBox, { backgroundColor: cat.color }]}>
                <Icon name={cat.icon} size={24} color={cat.iconColor} />
              </View>
              <Text style={styles.catName}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Products</Text>
          <TouchableOpacity><Text style={styles.moreLink}>More {'>'}</Text></TouchableOpacity>
        </View>

        {/* Featured Products horizontal scroll */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.featuredScroll}>
          {PRODUCTS.map(p => (
            <TouchableOpacity 
              key={p.id} 
              style={styles.productCard}
              onPress={() => navigation.navigate('ProductDetail', { product: p })}
            >
              <Image source={{ uri: p.image }} style={styles.productImg} />
              <View style={styles.productBody}>
                <Text style={styles.pName} numberOfLines={1}>{p.name}</Text>
                <View style={styles.ratingRow}>
                   <Icon name="star" size={14} color="#FFC107" />
                   <Text style={styles.pRating}>{p.rating}</Text>
                   <Text style={styles.pSales}>  (48)</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Top Creators</Text>
          <TouchableOpacity><Text style={styles.moreLink}>More {'>'}</Text></TouchableOpacity>
        </View>

        {/* Top Creators horizontal list */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.creatorsScroll}>
          {creators.map(c => (
            <TouchableOpacity key={c.id} style={styles.creatorCard}>
              <Image source={{ uri: c.avatar }} style={styles.creatorAvatar} />
              <Text style={styles.creatorName}>{c.name}</Text>
              <Text style={styles.creatorHandle}>@creator</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  scrollContent: { paddingBottom: 20 },
  header: { padding: 20, paddingTop: 10 },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  userSection: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 45, height: 45, borderRadius: 22.5, backgroundColor: '#EEE' },
  welcomeTextWrapper: { marginLeft: 12 },
  welcomeTitle: { fontSize: 16, fontWeight: '700', color: '#000' },
  notificationText: { fontSize: 12, color: '#888', marginTop: 2 },
  bellBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  bellBadge: { position: 'absolute', top: 10, right: 10, width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.primary },
  
  searchSection: { 
    height: 50, 
    width: '100%', 
    backgroundColor: '#F5F6FA', 
    borderRadius: 15, 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 15 
  },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, fontSize: 16, color: '#000' },

  catScroll: { paddingLeft: 20, marginBottom: 25 },
  catItem: { alignItems: 'center', marginRight: 22 },
  catIconBox: { width: 55, height: 50, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  catName: { fontSize: 12, color: '#555', fontWeight: '500' },

  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 15 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#000' },
  moreLink: { color: '#888', fontSize: 12 },

  featuredScroll: { paddingLeft: 20, marginBottom: 25 },
  productCard: { width: 140, marginRight: 15, backgroundColor: '#FFF', borderRadius: 15, borderWidth: 1, borderColor: '#F0F0F0', overflow: 'hidden' },
  productImg: { width: '100%', height: 120, resizeMode: 'cover' },
  productBody: { padding: 10 },
  pName: { fontSize: 13, fontWeight: '600', color: '#333' },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 5 },
  pRating: { fontSize: 12, fontWeight: '700', color: '#000', marginLeft: 4 },
  pSales: { fontSize: 11, color: '#AAA' },

  creatorsScroll: { paddingLeft: 20 },
  creatorCard: { alignItems: 'center', marginRight: 20, backgroundColor: '#F8F9FE', padding: 15, borderRadius: 20, width: 110 },
  creatorAvatar: { width: 60, height: 60, borderRadius: 30, marginBottom: 10 },
  creatorName: { fontSize: 13, fontWeight: '700', color: '#000', textAlign: 'center' },
  creatorHandle: { fontSize: 11, color: '#AAA', marginTop: 2 }
});

export default HomeScreen;
