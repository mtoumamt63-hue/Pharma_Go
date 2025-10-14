import { Colors, StatusColors } from '@/constants/colors';
import { Delivery } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');

const banners = [
  {
    id: 'b1',
    title: 'SPECIAL OFFER',
    subtitle: 'Get a 35% discount on the first video consultation from now',
    image: require('@/assets/images/2842748-1-removebg-preview.png'),
  },
  {
    id: 'b2',
    title: 'SPECIAL OFFER',
    subtitle: 'Save more on your first online appointment today',
    image: require('@/assets/images/OIP (7).webp'),
  },
  {
    id: 'b3',
    title: 'SPECIAL OFFER',
    subtitle: 'Exclusive deals for new users this month',
    image: require('@/assets/images/OIP (9).webp'),
  },
];

interface ExtDelivery extends Delivery {
  pharmacyLocation?: { latitude: number; longitude: number };
  clientLocation?: { latitude: number; longitude: number };
}

const mockDeliveries: ExtDelivery[] = [
  {
    id: '1',
    clientName: 'Marie Dubois',
    clientPhone: '+33 6 12 34 56 78',
    address: '15 Rue de la Paix, 75001 Paris',
    status: 'pending',
    createdAt: new Date(),
    estimatedTime: '14:30',
    pharmacyName: 'Pharmacie Centrale',
    totalAmount: 45.5,
  },
  {
    id: '2',
    clientName: 'Jean Martin',
    clientPhone: '+33 6 98 76 54 32',
    address: '42 Avenue des Champs, 75008 Paris',
    status: 'inProgress',
    createdAt: new Date(),
    estimatedTime: '15:15',
    pharmacyName: 'Pharmacie du Marais',
    totalAmount: 32.8,
    pharmacyLocation: { latitude: 48.857, longitude: 2.328 },
    clientLocation: { latitude: 48.870, longitude: 2.303 },
  },
  {
    id: '3',
    clientName: 'Sophie Laurent',
    clientPhone: '+33 6 55 44 33 22',
    address: '8 Boulevard Saint-Germain, 75005 Paris',
    status: 'pending',
    createdAt: new Date(),
    estimatedTime: '16:00',
    pharmacyName: 'Pharmacie Saint-Michel',
    totalAmount: 67.2,
  },
];

export default function HomeScreen() {
  const { name } = useLocalSearchParams<{ name?: string }>();
  const userName = (name as string) || 'Utilisateur';

  const [search, setSearch] = useState('');
  const [currentBanner, setCurrentBanner] = useState(0);
  const bannerScrollRef = useRef<ScrollView>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return StatusColors.pending;
      case 'inProgress':
        return StatusColors.inProgress;
      case 'completed':
        return StatusColors.completed;
      default:
        return Colors.textSecondary;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return 'En attente';
      case 'inProgress':
        return 'En cours';
      case 'completed':
        return 'Livré';
      default:
        return status;
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Image source={require('@/assets/images/2842748-1.jpg')} style={styles.avatar} />
            <View style={styles.headerTextBlock}>
              <Text style={styles.hiText}>Hi {userName}</Text>
              <Text style={styles.lightText}>Find a doctor easily</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications-outline" size={22} color={Colors.text} />
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color={Colors.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search Doctors"
            placeholderTextColor={Colors.textSecondary}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* Promotional Banner Carousel */}
        <View style={styles.bannerWrapper}>
          <ScrollView
            ref={bannerScrollRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(e) => {
              const index = Math.round(e.nativeEvent.contentOffset.x / (width - 40));
              setCurrentBanner(index);
            }}
          >
            {banners.map((item) => (
              <View key={item.id} style={[styles.bannerCard, { width: width - 40 }]}>
                <View style={styles.bannerText}>
                  <Text style={styles.bannerTitle}>SPECIAL OFFER</Text>
                  <Text style={styles.bannerSubtitle}>
                    Get a 35% discount on the first video consultation from now
                  </Text>
                  <TouchableOpacity style={styles.bannerButton}>
                    <Text style={styles.bannerButtonText}>Book Now</Text>
                  </TouchableOpacity>
                </View>
                <Image source={item.image} style={styles.bannerImage} />
              </View>
            ))}
          </ScrollView>

          <View style={styles.pagination}>
            {banners.map((_, i) => (
              <View
                key={i}
                style={[styles.dot, i === currentBanner ? styles.dotActive : null]}
              />
            ))}
          </View>
        </View>

        {/* Deliveries / Courses */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Courses disponibles</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>Voir tout</Text>
            </TouchableOpacity>
          </View>

          {mockDeliveries.map((delivery) => (
            <View key={delivery.id} style={styles.deliveryCard}>
              <View style={styles.deliveryHeader}>
                <View style={styles.clientInfo}>
                  <Text style={styles.clientName}>{delivery.clientName}</Text>
                  <Text style={styles.clientPhone}>{delivery.clientPhone}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(delivery.status) }]}>
                  <Text style={styles.statusText}>{getStatusText(delivery.status)}</Text>
                </View>
              </View>

              <View style={styles.deliveryDetails}>
                <View style={styles.detailRow}>
                  <Ionicons name="location-outline" size={16} color={Colors.textSecondary} />
                  <Text style={styles.detailText}>{delivery.address}</Text>
                </View>

                <View style={styles.detailRow}>
                  <Ionicons name="storefront-outline" size={16} color={Colors.textSecondary} />
                  <Text style={styles.detailText}>{delivery.pharmacyName}</Text>
                </View>

                <View style={styles.detailRow}>
                  <Ionicons name="time-outline" size={16} color={Colors.textSecondary} />
                  <Text style={styles.detailText}>Livraison prévue à {delivery.estimatedTime}</Text>
                </View>
              </View>

              <View style={styles.deliveryFooter}>
                <Text style={styles.amountText}>{delivery.totalAmount}€</Text>
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => {
                    const payload = {
                      ...delivery,
                      pharmacyLocation: delivery.pharmacyLocation || { latitude: 48.8566, longitude: 2.3522 },
                      clientLocation: delivery.clientLocation || { latitude: 48.8606, longitude: 2.3376 },
                    };
                    router.push({ pathname: '/delivery/[id]', params: { id: delivery.id, data: JSON.stringify(payload) } });
                  }}
                >
                  <Text style={styles.actionButtonText}>Voir détails</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerTextBlock: {
    marginLeft: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.white,
  },
  hiText: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
  },
  lightText: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    marginHorizontal: 20,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    color: Colors.text,
  },
  bannerWrapper: {
    marginTop: 16,
  },
  bannerCard: {
    backgroundColor: Colors.primary,
    borderRadius: 20,
    marginHorizontal: 20,
    padding: 20,
    overflow: 'hidden',
    height: 150,
  },
  bannerText: {
    width: '60%',
  },
  bannerTitle: {
    color: Colors.white,
    fontWeight: '800',
    letterSpacing: 1,
    fontSize: 12,
  },
  bannerSubtitle: {
    color: Colors.white,
    opacity: 0.95,
    fontSize: 14,
    marginTop: 8,
    marginBottom: 14,
  },
  bannerButton: {
    backgroundColor: '#4DA3FF',
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  bannerButtonText: {
    color: Colors.white,
    fontWeight: '700',
  },
  bannerImage: {
    position: 'absolute',
    right: -10,
    bottom: 0,
    width: 140,
    height: 140,
    resizeMode: 'contain',
    opacity: 0.95,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#BBD4FF',
    marginHorizontal: 4,
  },
  dotActive: {
    backgroundColor: Colors.primary,
    width: 8,
  },
  section: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
  },
  seeAllText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
  },
  deliveryCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  deliveryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  clientInfo: {
    flex: 1,
  },
  clientName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 2,
  },
  clientPhone: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.white,
  },
  deliveryDetails: {
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  detailText: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginLeft: 8,
    flex: 1,
  },
  deliveryFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  amountText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  actionButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.white,
  },
});
