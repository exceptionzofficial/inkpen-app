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
import { COLORS } from '../../constants';

const WEBSITE_INDUSTRIES = [
  {
    id: 1,
    name: 'Food & Restaurant',
    icon: 'food',
    sites: [
      'Restaurant websites (menu + booking)',
      'Online food ordering websites',
      'Cloud kitchen landing pages',
      'Cafe portfolio websites',
    ],
  },
  {
    id: 2,
    name: 'E-commerce',
    icon: 'cart',
    sites: [
      'Single product landing page',
      'Shopify-style stores',
      'Multi-vendor marketplace',
      'Dropshipping websites',
    ],
  },
  {
    id: 3,
    name: 'Business & Corporate',
    icon: 'briefcase',
    sites: [
      'Company profile websites',
      'Startup landing pages',
      'SaaS product websites',
      'Agency websites',
    ],
  },
  {
    id: 4,
    name: 'Portfolio',
    icon: 'account-box',
    sites: [
      'Developer portfolio',
      'Designer portfolio',
      'Photographer portfolio',
      'Freelancer personal site',
    ],
  },
  {
    id: 5,
    name: 'Education',
    icon: 'school',
    sites: [
      'Online course platforms',
      'Coaching institute websites',
      'School/college websites',
      'LMS dashboards',
    ],
  },
  {
    id: 6,
    name: 'Travel & Hotel',
    icon: 'airplane',
    sites: [
      'Hotel booking websites',
      'Tour agency websites',
      'Travel blogs',
      'Trip planner sites',
    ],
  },
  {
    id: 7,
    name: 'Healthcare',
    icon: 'hospital-box',
    sites: [
      'Clinic websites',
      'Hospital management portals',
      'Doctor booking websites',
      'Pharmacy websites',
    ],
  },
  {
    id: 8,
    name: 'Real Estate',
    icon: 'home-city',
    sites: [
      'Property listing websites',
      'Rental platforms',
      'Real estate agency sites',
    ],
  },
  {
    id: 9,
    name: 'Service-Based',
    icon: 'tools',
    sites: [
      'Cleaning services',
      'Plumbing/electrician services',
      'Digital marketing agency',
      'Freelance services websites',
    ],
  },
  {
    id: 10,
    name: 'Event & Booking',
    icon: 'ticket-confirmation',
    sites: [
      'Event ticket booking',
      'Wedding websites',
      'Conference/event pages',
    ],
  },
  {
    id: 11,
    name: 'Finance & Business Tools',
    icon: 'credit-card',
    sites: [
      'Billing/invoice dashboards',
      'Accounting tools',
      'Investment dashboards',
    ],
  },
  {
    id: 12,
    name: 'Community & Social',
    icon: 'message-text',
    sites: [
      'Forums',
      'Social networks',
      'Membership websites',
      'Blogging platforms',
    ],
  },
  {
    id: 13,
    name: 'Entertainment',
    icon: 'play-circle',
    sites: [
      'Video streaming sites',
      'Music platforms',
      'News/magazine websites',
      'Meme/content platforms',
    ],
  },
  {
    id: 14,
    name: 'Landing Pages',
    icon: 'file-document-outline',
    sites: [
      'Product landing pages',
      'App download pages',
      'Lead generation pages',
    ],
  },
  {
    id: 15,
    name: 'SaaS Platforms',
    icon: 'cloud-braces',
    sites: [
      'Subscription-based tools',
      'Project management SaaS',
      'CRM SaaS',
      'Email tools',
    ],
  },
  {
    id: 16,
    name: 'Local Business',
    icon: 'store',
    sites: [
      'Salon websites',
      'Gym websites',
      'Spa booking sites',
      'Restaurant chains',
    ],
  },
  {
    id: 17,
    name: 'Automobile',
    icon: 'car',
    sites: [
      'Car showroom websites',
      'Rental websites',
      'Service booking',
    ],
  },
  {
    id: 18,
    name: 'NGO & Community',
    icon: 'earth',
    sites: [
      'Donation platforms',
      'Charity websites',
      'Religious/community portals',
    ],
  },
];

const WebsiteCategoriesScreen = ({ navigation }) => {
  const { theme, isDark } = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor={theme.background} />

      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.card, borderBottomColor: theme.border }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color={theme.textPrimary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>Website Categories</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.introBox}>
          <Text style={[styles.introTitle, { color: theme.textPrimary }]}>Choose Your Niche</Text>
          <Text style={[styles.introDesc, { color: theme.textSecondary }]}>
            Find the perfect website template or solution for your specific business needs.
          </Text>
        </View>

        {WEBSITE_INDUSTRIES.map((industry) => (
          <View key={industry.id} style={[styles.industryCard, { backgroundColor: theme.card }]}>
            <View style={styles.cardHeader}>
              <View style={[styles.iconBox, { backgroundColor: isDark ? theme.surfaceLight : '#F0F4FF' }]}>
                <Icon name={industry.icon} size={24} color={theme.primary} />
              </View>
              <Text style={[styles.cardTitle, { color: theme.textPrimary }]}>{industry.name}</Text>
            </View>

            <View style={styles.appsList}>
              {industry.sites.map((site, index) => (
                <View key={index} style={styles.appItem}>
                  <Icon name="check-circle-outline" size={16} color="#4CAF50" style={styles.checkIcon} />
                  <Text style={[styles.appText, { color: theme.textSecondary }]}>{site}</Text>
                </View>
              ))}
            </View>

            <TouchableOpacity style={[styles.viewAppsBtn, { borderTopColor: theme.border }]}>
              <Text style={[styles.viewAppsText, { color: theme.primary }]}>View Marketplace Assets</Text>
              <Icon name="chevron-right" size={18} color={theme.primary} />
            </TouchableOpacity>
          </View>
        ))}

        {/* Custom Request CTA */}
        <TouchableOpacity style={[styles.customRequestBox, { backgroundColor: theme.primary }]}>
          <Icon name="rocket-launch" size={32} color="#FFF" />
          <View style={styles.customRequestTextCol}>
            <Text style={styles.customTitle}>Need something unique?</Text>
            <Text style={styles.customDesc}>Request a custom website design tailored to your specific requirements.</Text>
          </View>
          <Icon name="arrow-right" size={24} color="#FFF" />
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FE' },
  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  backBtn: { width: 40, height: 40, justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '800', color: '#000' },

  scrollContent: { padding: 20 },

  introBox: { marginBottom: 25 },
  introTitle: { fontSize: 24, fontWeight: '900', color: '#000', marginBottom: 8 },
  introDesc: { fontSize: 14, color: '#666', lineHeight: 20 },

  industryCard: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#F0F4FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  cardTitle: { fontSize: 18, fontWeight: '700', color: '#333' },

  appsList: { paddingLeft: 10, marginBottom: 15 },
  appItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  checkIcon: { marginRight: 10 },
  appText: { fontSize: 14, color: '#555' },

  viewAppsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  viewAppsText: { fontSize: 14, fontWeight: '600', color: COLORS.primary },

  customRequestBox: {
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  customRequestTextCol: { flex: 1, marginHorizontal: 15 },
  customTitle: { color: '#FFF', fontSize: 16, fontWeight: '800', marginBottom: 4 },
  customDesc: { color: 'rgba(255,255,255,0.8)', fontSize: 12 },
});

export default WebsiteCategoriesScreen;
