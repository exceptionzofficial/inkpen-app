import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput, StatusBar, Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';
import { COLORS } from '../../constants';
import { PRODUCTS } from '../../data/mockData';

const SearchScreen = ({ navigation }) => {
  const { theme, isDark } = useTheme();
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
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor={isDark ? theme.card : theme.background} />

      {/* Modern Search Header */}
      <View style={[styles.header, { backgroundColor: theme.card }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Icon name="arrow-left" size={24} color={theme.textPrimary} />
        </TouchableOpacity>
        <View style={[styles.searchBar, { backgroundColor: theme.surfaceLight }]}>
          <Icon name="magnify" size={22} color={theme.textSecondary} />
          <TextInput
            style={[styles.input, { color: theme.textPrimary }]}
            placeholder="Search Marketplace"
            placeholderTextColor={theme.textTertiary}
            value={query}
            onChangeText={handleSearch}
            autoFocus
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => handleSearch('')}>
              <Icon name="close-circle" size={20} color={theme.textTertiary} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {query.length === 0 ? (
          <View style={styles.emptyContent}>
             <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Recent Searches</Text>
             {['Mobile App Kit', 'Landing Page', 'Icon Pack', 'Logo Template'].map((item, i) => (
                <TouchableOpacity key={i} style={[styles.recentItem, { borderBottomColor: theme.divider }]} onPress={() => handleSearch(item)}>
                 <Icon name="history" size={22} color={theme.textTertiary} />
                 <Text style={[styles.recentText, { color: theme.textSecondary }]}>{item}</Text>
                 <Icon name="chevron-right" size={20} color={theme.divider} style={{ marginLeft: 'auto' }} />
               </TouchableOpacity>
             ))}
             
             <Text style={[styles.sectionTitle, { marginTop: 40, color: theme.textPrimary }]}>Suggested for you</Text>
             <View style={styles.suggestionGrid}>
                {['Apps', 'Webs', 'Logos', 'UI Kits'].map((cat, i) => (
                   <TouchableOpacity key={i} style={[styles.suggestTag, { backgroundColor: theme.surfaceLight }]}>
                    <Text style={[styles.suggestText, { color: theme.textSecondary }]}>{cat}</Text>
                  </TouchableOpacity>
                ))}
             </View>
          </View>
        ) : (
          <View style={styles.resultsContent}>
            {results.map(p => (
              <TouchableOpacity 
                key={p.id} 
                style={[styles.resultItem, { borderBottomColor: theme.divider }]}
                onPress={() => navigation.navigate('ProductDetail', { product: p })}
              >
                <Image source={{ uri: p.image }} style={[styles.resultImg, { backgroundColor: theme.surfaceLight }]} />
                <View style={styles.resultInfo}>
                  <Text style={[styles.resultName, { color: theme.textPrimary }]}>{p.name}</Text>
                  <Text style={[styles.resultPrice, { color: theme.primary }]}>₹{p.price?.toLocaleString('en-IN')}</Text>
                </View>
                <Icon name="chevron-right" size={24} color={theme.divider} />
              </TouchableOpacity>
            ))}
            {results.length === 0 && (
              <View style={styles.noResults}>
                <Icon name="magnify-close" size={80} color={theme.surfaceLight} />
                <Text style={[styles.noResultsText, { color: theme.textPrimary }]}>No results found for "{query}"</Text>
                <Text style={[styles.noResultsSub, { color: theme.textSecondary }]}>Try a different keyword or category</Text>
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
