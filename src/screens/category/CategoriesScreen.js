import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, StatusBar, Image, TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import LottieView from 'lottie-react-native';
import { COLORS } from '../../constants';
import { PRODUCTS } from '../../data/mockData';

const CategoriesScreen = ({ navigation }) => {
  const [search, setSearch] = useState('');

  const categories = [
    { id: 'cat_1', name: 'Apps', anim: require('../../assets/app.json'), color: '#FFFFFF', borderColor: '#2196F3', animSize: 62 },
    { id: 'cat_2', name: 'Websites', anim: require('../../assets/website.json'), color: '#FFFFFF', borderColor: '#87CEEB', animSize: 52 },
    { id: 'cat_3', name: 'Logos', anim: require('../../assets/logo.json'), color: '#FFFFFF', borderColor: '#9C27B0', animSize: 45 },
    { id: 'cat_4', name: 'Graphics', anim: require('../../assets/graphics.json'), color: '#FFFFFF', borderColor: '#009688', animSize: 45 },
    { id: 'cat_5', name: 'Automation', anim: require('../../assets/automations.json'), color: '#FFFFFF', borderColor: '#FF5722', animSize: 45 },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />

      {/* Simplified Header */}
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <View style={styles.searchSection}>
            <Icon name="magnify" size={22} color="#999" style={styles.searchIcon} />
            <TextInput
              placeholder="Search Marketplace"
              placeholderTextColor="#999"
              value={search}
              onChangeText={setSearch}
              style={styles.searchInput}
            />
          </View>
          <TouchableOpacity style={styles.bellBtn}>
            <Icon name="bell-outline" size={26} color="#000" />
            <View style={styles.bellBadge} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Category Grid */}
        <View style={styles.catGrid}>
          {categories.map(cat => (
            <TouchableOpacity
              key={cat.id}
              style={styles.catCard}
              onPress={() => {
                if (cat.name === 'Apps') {
                  navigation.navigate('MobileAppCategories');
                } else {
                  navigation.navigate('CategoryDetail', { category: cat });
                }
              }}
            >
              <View style={[styles.catIconBox, { backgroundColor: cat.color, borderColor: cat.borderColor, borderWidth: 1 }]}>
                <LottieView
                  source={cat.anim}
                  autoPlay
                  loop
                  style={{ width: cat.animSize, height: cat.animSize }}
                />
              </View>
              <Text style={styles.catName}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Products</Text>
          <TouchableOpacity><Text style={styles.moreLink}>More {'>'}</Text></TouchableOpacity>
        </View>

        {/* Featured Products list */}
        <View style={styles.featuredList}>
          {PRODUCTS.map(p => (
            <TouchableOpacity
              key={p.id}
              style={styles.productRow}
              onPress={() => navigation.navigate('ProductDetail', { product: p })}
            >
              <Image source={{ uri: p.image }} style={styles.productImg} />
              <View style={styles.productInfo}>
                <Text style={styles.pName}>{p.name}</Text>
                <View style={styles.pMeta}>
                  <Text style={styles.pPrice}>₹{p.price?.toLocaleString('en-IN')}</Text>
                  <View style={styles.pRating}>
                    <Icon name="star" size={14} color="#FFC107" />
                    <Text style={styles.pRatingText}>{p.rating}</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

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
  subtitle: { fontSize: 12, color: '#888', marginTop: 2 },
  bellBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },

  header: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 15 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  bellBtn: { width: 45, height: 45, alignItems: 'flex-end', justifyContent: 'center' },
  bellBadge: {
    position: 'absolute',
    top: 10,
    right: 0,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
  },
  searchSection: {
    flex: 1,
    height: 48,
    backgroundColor: '#F5F6FA',
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginRight: 10
  },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, fontSize: 16, color: '#000' },

  catGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 15,
    justifyContent: 'space-between',
    marginBottom: 20
  },
  catCard: {
    width: '18%',
    alignItems: 'center',
    marginBottom: 15
  },
  catIconBox: {
    width: 60,
    height: 55,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8
  },
  catName: { fontSize: 11, color: '#555', fontWeight: '600', textAlign: 'center' },

  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 15 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#000' },
  moreLink: { color: '#888', fontSize: 12 },

  featuredList: { paddingHorizontal: 20 },
  productRow: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    alignItems: 'center'
  },
  productImg: { width: 70, height: 70, borderRadius: 15, backgroundColor: '#F8F9FE' },
  productInfo: { flex: 1, marginLeft: 15 },
  pName: { fontSize: 15, fontWeight: '700', color: '#000', marginBottom: 5 },
  pMeta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  pPrice: { fontSize: 16, fontWeight: '800', color: COLORS.primary },
  pRating: { flexDirection: 'row', alignItems: 'center' },
  pRatingText: { fontSize: 13, fontWeight: '600', color: '#000', marginLeft: 4 }
});

export default CategoriesScreen;
