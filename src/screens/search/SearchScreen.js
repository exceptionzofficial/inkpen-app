import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput, StatusBar, Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../../constants';
import { PRODUCTS } from '../../data/mockData';

const SearchScreen = ({ navigation }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  const handleSearch = (text) => {
    setQuery(text);
    if (text.length > 0) {
      const filtered = PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(text.toLowerCase())
      );
      setResults(filtered);
    } else {
      setResults([]);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />

      {/* Modern Search Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Icon name="arrow-left" size={24} color="#000" />
        </TouchableOpacity>
        <View style={styles.searchBar}>
          <Icon name="magnify" size={22} color="#888" />
          <TextInput
            style={styles.input}
            placeholder="Search Marketplace"
            placeholderTextColor="#888"
            value={query}
            onChangeText={handleSearch}
            autoFocus
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => handleSearch('')}>
              <Icon name="close-circle" size={20} color="#CCC" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {query.length === 0 ? (
          <View style={styles.emptyContent}>
             <Text style={styles.sectionTitle}>Recent Searches</Text>
             {['Mobile App Kit', 'Landing Page', 'Icon Pack', 'Logo Template'].map((item, i) => (
               <TouchableOpacity key={i} style={styles.recentItem} onPress={() => handleSearch(item)}>
                 <Icon name="history" size={22} color="#AAA" />
                 <Text style={styles.recentText}>{item}</Text>
                 <Icon name="chevron-right" size={20} color="#EEE" style={{ marginLeft: 'auto' }} />
               </TouchableOpacity>
             ))}
             
             <Text style={[styles.sectionTitle, { marginTop: 40 }]}>Suggested for you</Text>
             <View style={styles.suggestionGrid}>
                {['Apps', 'Webs', 'Logos', 'UI Kits'].map((cat, i) => (
                  <TouchableOpacity key={i} style={styles.suggestTag}>
                    <Text style={styles.suggestText}>{cat}</Text>
                  </TouchableOpacity>
                ))}
             </View>
          </View>
        ) : (
          <View style={styles.resultsContent}>
            {results.map(p => (
              <TouchableOpacity 
                key={p.id} 
                style={styles.resultItem}
                onPress={() => navigation.navigate('ProductDetail', { product: p })}
              >
                <Image source={{ uri: p.image }} style={styles.resultImg} />
                <View style={styles.resultInfo}>
                  <Text style={styles.resultName}>{p.name}</Text>
                  <Text style={styles.resultPrice}>₹{p.price?.toLocaleString('en-IN')}</Text>
                </View>
                <Icon name="chevron-right" size={24} color="#EEE" />
              </TouchableOpacity>
            ))}
            {results.length === 0 && (
              <View style={styles.noResults}>
                <Icon name="magnify-close" size={80} color="#F5F6FA" />
                <Text style={styles.noResultsText}>No results found for "{query}"</Text>
                <Text style={styles.noResultsSub}>Try a different keyword or category</Text>
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: { 
    height: 70, 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 20,
    backgroundColor: '#FFF'
  },
  backBtn: { width: 40, height: 40, justifyContent: 'center' },
  searchBar: { 
    flex: 1, 
    height: 50, 
    backgroundColor: '#F5F6FA', 
    borderRadius: 15, 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 15,
    marginLeft: 5
  },
  input: { flex: 1, marginLeft: 10, fontSize: 16, color: '#000', padding: 0 },
  
  emptyContent: { padding: 25 },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: '#000', marginBottom: 20 },
  recentItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 18, borderBottomWidth: 1, borderBottomColor: '#F8F9FE' },
  recentText: { marginLeft: 15, fontSize: 15, color: '#555', fontWeight: '500' },
  
  suggestionGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  suggestTag: { backgroundColor: '#F5F6FA', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 25 },
  suggestText: { fontSize: 14, color: '#666', fontWeight: '600' },

  resultsContent: { paddingHorizontal: 20, paddingTop: 10 },
  resultItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingVertical: 15, 
    borderBottomWidth: 1, 
    borderBottomColor: '#F8F9FE' 
  },
  resultImg: { width: 55, height: 55, borderRadius: 12, backgroundColor: '#F8F9FE' },
  resultInfo: { flex: 1, marginLeft: 15 },
  resultName: { fontSize: 15, fontWeight: '700', color: '#000', marginBottom: 4 },
  resultPrice: { fontSize: 14, fontWeight: '800', color: COLORS.primary },
  
  noResults: { padding: 60, alignItems: 'center' },
  noResultsText: { fontSize: 18, fontWeight: '800', color: '#000', marginTop: 20 },
  noResultsSub: { fontSize: 14, color: '#AAA', marginTop: 8 }
});

export default SearchScreen;
