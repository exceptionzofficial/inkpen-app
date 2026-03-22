import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, StatusBar, Image, TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';
import { COLORS } from '../../constants';

const ChatScreen = ({ navigation }) => {
  const { theme, isDark } = useTheme();
  const [search, setSearch] = useState('');

  const chats = [
    {
      id: 1,
      name: "David's Design",
      avatar: 'https://i.pravatar.cc/100?u=david',
      lastMsg: "I've updated the source files for you.",
      time: '2m ago',
      unread: 2
    },
    {
      id: 2,
      name: 'PixelPerfect',
      avatar: 'https://i.pravatar.cc/100?u=pixel',
      lastMsg: "The logo looks great on the app!",
      time: '1h ago',
      unread: 0
    },
    {
      id: 3,
      name: 'Shara.J',
      avatar: 'https://i.pravatar.cc/100?u=shara',
      lastMsg: "Can we hop on a quick call?",
      time: '3h ago',
      unread: 0
    },
    {
      id: 4,
      name: 'CreativeWave',
      avatar: 'https://i.pravatar.cc/100?u=creative',
      lastMsg: "Payment received, thank you!",
      time: 'Yesterday',
      unread: 0
    }
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor={isDark ? theme.card : theme.background} />
      
      <View style={[styles.header, { backgroundColor: theme.card }]}>
        <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>Messages</Text>
        <TouchableOpacity style={styles.moreBtn}>
          <Icon name="dots-vertical" size={24} color={theme.textPrimary} />
        </TouchableOpacity>
      </View>

      <View style={[styles.searchSection, { backgroundColor: theme.surfaceLight }]}>
        <Icon name="magnify" size={22} color={theme.textSecondary} style={styles.searchIcon} />
        <TextInput 
          placeholder="Search chats" 
          placeholderTextColor={theme.textTertiary}
          value={search}
          onChangeText={setSearch}
          style={[styles.searchInput, { color: theme.textPrimary }]}
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.chatList}>
          {chats.map(chat => (
            <TouchableOpacity key={chat.id} style={[styles.chatRow, { borderBottomColor: theme.divider }]}>
              <Image source={{ uri: chat.avatar }} style={[styles.avatar, { backgroundColor: theme.surfaceLight }]} />
              <View style={styles.chatInfo}>
                <View style={styles.chatHeader}>
                  <Text style={[styles.chatName, { color: theme.textPrimary }]}>{chat.name}</Text>
                  <Text style={[styles.chatTime, { color: theme.textTertiary }]}>{chat.time}</Text>
                </View>
                <View style={styles.chatFooter}>
                  <Text style={[styles.lastMsg, { color: theme.textSecondary }]} numberOfLines={1}>{chat.lastMsg}</Text>
                  {chat.unread > 0 && (
                    <View style={[styles.unreadBadge, { backgroundColor: theme.primary }]}>
                      <Text style={styles.unreadText}>{chat.unread}</Text>
                    </View>
                  )}
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 20, 
    height: 60 
  },
  headerTitle: { fontSize: 24, fontWeight: '800', color: '#000' },
  moreBtn: { width: 40, height: 40, alignItems: 'flex-end', justifyContent: 'center' },
  
  searchSection: { 
    height: 50, 
    margin: 20,
    backgroundColor: '#F5F6FA', 
    borderRadius: 15, 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 15 
  },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, fontSize: 16, color: '#000' },

  chatList: { paddingHorizontal: 20 },
  chatRow: { 
    flexDirection: 'row', 
    paddingVertical: 15, 
    borderBottomWidth: 1, 
    borderBottomColor: '#F0F0F0',
    alignItems: 'center'
  },
  avatar: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#EEE' },
  chatInfo: { flex: 1, marginLeft: 15 },
  chatHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  chatName: { fontSize: 16, fontWeight: '700', color: '#000' },
  chatTime: { fontSize: 12, color: '#AAA' },
  chatFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  lastMsg: { fontSize: 14, color: '#888', flex: 1, marginRight: 10 },
  unreadBadge: { 
    backgroundColor: COLORS.primary, 
    width: 20, 
    height: 20, 
    borderRadius: 10, 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  unreadText: { color: '#FFF', fontSize: 10, fontWeight: '700' }
});

export default ChatScreen;
