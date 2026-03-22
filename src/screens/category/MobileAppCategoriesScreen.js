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

const INDUSTRIES = [
  {
    id: 1,
    name: 'Food & Restaurant',
    icon: 'food',
    apps: [
      'Food delivery apps',
      'Restaurant ordering systems',
      'Cloud kitchen management',
      'Table booking apps',
      'QR menu apps',
    ],
  },
  {
    id: 2,
    name: 'E-commerce & Retail',
    icon: 'cart',
    apps: [
      'Multi-vendor marketplace',
      'Single store apps',
      'Grocery delivery apps',
      'Fashion store apps',
      'Subscription box apps',
    ],
  },
  {
    id: 3,
    name: 'Transport & Logistics',
    icon: 'taxi',
    apps: [
      'Taxi booking (like Uber)',
      'Bike taxi apps',
      'Parcel delivery apps',
      'Fleet management systems',
      'Driver tracking apps',
    ],
  },
  {
    id: 4,
    name: 'Healthcare & Medical',
    icon: 'hospital-box',
    apps: [
      'Doctor appointment booking',
      'Telemedicine apps',
      'Pharmacy delivery apps',
      'Fitness tracking apps',
      'Clinic management systems',
    ],
  },
  {
    id: 5,
    name: 'Education & E-learning',
    icon: 'school',
    apps: [
      'Online course platforms',
      'Live class apps',
      'Quiz/mock test apps',
      'Student management systems',
      'Notes sharing apps',
    ],
  },
  {
    id: 6,
    name: 'Travel & Hospitality',
    icon: 'airplane',
    apps: [
      'Hotel booking apps',
      'Tour package apps',
      'Travel itinerary planners',
      'Ticket booking apps',
    ],
  },
  {
    id: 7,
    name: 'Real Estate',
    icon: 'home-city',
    apps: [
      'Property listing apps',
      'Rental apps',
      'PG/Hostel finder',
      'Property management dashboards',
    ],
  },
  {
    id: 8,
    name: 'Business & Productivity',
    icon: 'briefcase',
    apps: [
      'CRM apps',
      'Inventory management',
      'Billing & invoicing apps',
      'Employee management',
      'Task/project management tools',
    ],
  },
  {
    id: 9,
    name: 'Social & Communication',
    icon: 'message-text',
    apps: ['Chat apps', 'Community apps', 'Dating apps', 'Forum apps'],
  },
  {
    id: 10,
    name: 'Entertainment & Media',
    icon: 'play-circle',
    apps: ['OTT/streaming apps', 'Music apps', 'Video sharing apps', 'Meme/content apps'],
  },
  {
    id: 11,
    name: 'Fitness & Lifestyle',
    icon: 'dumbbell',
    apps: ['Workout apps', 'Diet planner apps', 'Yoga/meditation apps', 'Habit tracker apps'],
  },
  {
    id: 12,
    name: 'Finance & FinTech',
    icon: 'credit-card',
    apps: ['Expense tracker', 'Wallet apps', 'Loan management apps', 'Investment tracking apps'],
  },
  {
    id: 14,
    name: 'Services Marketplace',
    icon: 'tools',
    apps: ['Home services (plumber, electrician)', 'Freelancer marketplace', 'Booking services apps'],
  },
  {
    id: 15,
    name: 'Local Business Apps',
    icon: 'store',
    apps: ['Salon booking', 'Gym management', 'Spa booking', 'Laundry services'],
  },
  {
    id: 16,
    name: 'Automobile Industry',
    icon: 'car',
    apps: [
      'Car rental apps',
      'Bike rental apps',
      'Vehicle service booking',
      'EV charging station apps',
    ],
  },
  {
    id: 17,
    name: 'Enterprise Solutions',
    icon: 'office-building',
    apps: ['ERP systems', 'HR management', 'Internal tools', 'Analytics dashboards'],
  },
  {
    id: 18,
    name: 'Events & Ticketing',
    icon: 'ticket-confirmation',
    apps: ['Event booking apps', 'Wedding planning apps', 'Ticketing platforms'],
  },
  {
    id: 19,
    name: 'On-Demand Apps',
    icon: 'lightning-bolt',
    apps: ['On-demand delivery', 'On-demand services', 'Multi-service apps (Urban Company style)'],
  },
  {
    id: 20,
    name: 'NGO / Community / Religious',
    icon: 'earth',
    apps: ['Donation apps', 'Community apps', 'Event & volunteer management'],
  },
];

const MobileAppCategoriesScreen = ({ navigation }) => {
  const { theme, isDark } = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor={theme.background} />

      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.card, borderBottomColor: theme.border }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color={theme.textPrimary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>Mobile App Industries</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.introBox}>
          <Text style={[styles.introTitle, { color: theme.textPrimary }]}>Choose Your Industry</Text>
          <Text style={[styles.introDesc, { color: theme.textSecondary }]}>
            Discover specialized app solutions tailored for your business niche.
          </Text>
        </View>

        {INDUSTRIES.map((industry) => (
          <View key={industry.id} style={[styles.industryCard, { backgroundColor: theme.card }]}>
            <View style={styles.cardHeader}>
              <View style={[styles.iconBox, { backgroundColor: isDark ? theme.surfaceLight : '#F0F4FF' }]}>
                <Icon name={industry.icon} size={24} color={theme.primary} />
              </View>
              <Text style={[styles.cardTitle, { color: theme.textPrimary }]}>{industry.name}</Text>
            </View>

            <View style={styles.appsList}>
              {industry.apps.map((app, index) => (
                <View key={index} style={styles.appItem}>
                  <Icon name="check-circle-outline" size={16} color="#4CAF50" style={styles.checkIcon} />
                  <Text style={[styles.appText, { color: theme.textSecondary }]}>{app}</Text>
                </View>
              ))}
            </View>

            <TouchableOpacity style={[styles.viewAppsBtn, { borderTopColor: theme.border }]}>
              <Text style={[styles.viewAppsText, { color: theme.primary }]}>View Marketplace Assets</Text>
              <Icon name="chevron-right" size={18} color={theme.primary} />
            </TouchableOpacity>
          </View>
        ))}

        <TouchableOpacity style={[styles.customRequestBox, { backgroundColor: theme.primary }]}>
          <Icon name="rocket-launch" size={32} color="#FFF" />
          <View style={styles.customRequestTextCol}>
            <Text style={styles.customTitle}>Don't see your niche?</Text>
            <Text style={styles.customDesc}>Request a custom app development from our top-rated developers.</Text>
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

export default MobileAppCategoriesScreen;
