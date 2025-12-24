import { Colors } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
    ActivityIndicator,
    Animated,
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

type PharmacyStats = {
  commandes: {
    total_commandes: number;
    en_attente: number;
    confirmees: number;
    en_preparation: number;
    livrees: number;
    chiffre_affaires: number;
  };
  produits: {
    total_produits: number;
    disponibles: number;
    rupture: number;
    stock_faible: number;
  };
  top_produits: Array<{
    nom: string;
    quantite_vendue: number;
    chiffre_affaires: number;
  }>;
};

const { width } = Dimensions.get('window');

export default function PharmacyHomeScreen() {
  const [search, setSearch] = useState('');
  const [mode, setMode] = useState<'orders' | 'products'>('orders');
  const [stats, setStats] = useState<PharmacyStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [pharmacyName, setPharmacyName] = useState('Pharmacie');

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    loadDashboardData();
    startAnimations();
  }, []);

  const startAnimations = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      
      // Simulation de données pour mode démo (backend déconnecté)
      setTimeout(() => {
        setPharmacyName('Pharmacie Centrale Demo');
        setStats({
          commandes: {
            total_commandes: 45,
            en_attente: 8,
            confirmees: 15,
            en_preparation: 12,
            livrees: 25,
            chiffre_affaires: 2450.75
          },
          produits: {
            total_produits: 156,
            disponibles: 142,
            rupture: 5,
            stock_faible: 9
          },
          top_produits: [
            { nom: 'Paracétamol 500mg', quantite_vendue: 45, chiffre_affaires: 89.50 },
            { nom: 'Vitamine D3', quantite_vendue: 32, chiffre_affaires: 156.80 },
            { nom: 'Ibuprofène 400mg', quantite_vendue: 28, chiffre_affaires: 67.20 }
          ]
        });
        setLoading(false);
      }, 1500);
      
    } catch (error) {
      console.error('Erreur chargement dashboard:', error);
      // En cas d'erreur, utiliser des données par défaut
      setPharmacyName('Pharmacie Demo');
      setStats({
        commandes: {
          total_commandes: 0,
          en_attente: 0,
          confirmees: 0,
          en_preparation: 0,
          livrees: 0,
          chiffre_affaires: 0
        },
        produits: {
          total_produits: 0,
          disponibles: 0,
          rupture: 0,
          stock_faible: 0
        },
        top_produits: []
      });
      setLoading(false);
    }
  };

  const doSearch = () => {
    if (mode === 'orders') router.push('/(tabs-pharmacy)/orders');
    else router.push('/pharmacy/products' as any);
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={{ marginTop: 10, color: Colors.textSecondary }}>Chargement du tableau de bord...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Header avec animations */}
      <Animated.View 
        style={[
          styles.heroContainer,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }, { scale: scaleAnim }]
          }
        ]}
      >
        <LinearGradient colors={[Colors.primary, '#3B82F6', '#8B5CF6']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.hero}>
          <View style={styles.heroTop}>
            <View style={styles.heroTitleContainer}>
              <Text style={styles.heroTitle}>{pharmacyName}</Text>
              <View style={styles.statusIndicator}>
                <View style={styles.statusDot} />
                <Text style={styles.statusText}>En ligne</Text>
              </View>
            </View>
            <TouchableOpacity 
              style={styles.notifBtn} 
              onPress={() => router.push('/(tabs-pharmacy)/orders')}
              activeOpacity={0.8}
            >
              <Ionicons name="notifications-outline" size={20} color="#fff" />
              {stats && stats.commandes?.en_attente > 0 && (
                <View style={styles.notifBadge}>
                  <Text style={styles.notifBadgeText}>{stats.commandes.en_attente}</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
          <Text style={styles.heroSubtitle}>Tableau de bord professionnel</Text>

          {/* Stats row avec animations */}
          <View style={styles.statsRow}>
            <Animated.View style={[styles.statCard, styles.statPending, { transform: [{ scale: scaleAnim }] }]}> 
              <View style={styles.statIconContainer}>
                <Ionicons name="time-outline" size={20} color="#EA580C" />
              </View>
              <Text style={styles.statValue}>{stats?.commandes.en_attente || 0}</Text>
              <Text style={styles.statLabel}>En attente</Text>
              <View style={styles.statTrend}>
                <Ionicons name="trending-up" size={10} color="#10B981" />
                <Text style={styles.trendText}>+12%</Text>
              </View>
            </Animated.View>
            
            <Animated.View style={[styles.statCard, styles.statPrep, { transform: [{ scale: scaleAnim }] }]}> 
              <View style={styles.statIconContainer}>
                <Ionicons name="reload-outline" size={20} color="#2563EB" />
              </View>
              <Text style={styles.statValue}>{stats?.commandes.en_preparation || 0}</Text>
              <Text style={styles.statLabel}>En préparation</Text>
              <View style={styles.statTrend}>
                <Ionicons name="trending-up" size={10} color="#10B981" />
                <Text style={styles.trendText}>+8%</Text>
              </View>
            </Animated.View>
            
            <Animated.View style={[styles.statCard, styles.statDone, { transform: [{ scale: scaleAnim }] }]}> 
              <View style={styles.statIconContainer}>
                <Ionicons name="checkmark-done-outline" size={20} color="#10B981" />
              </View>
              <Text style={styles.statValue}>{stats?.commandes.livrees || 0}</Text>
              <Text style={styles.statLabel}>Livrées</Text>
              <View style={styles.statTrend}>
                <Ionicons name="trending-up" size={10} color="#10B981" />
                <Text style={styles.trendText}>+15%</Text>
              </View>
            </Animated.View>
          </View>

          {/* KPIs avec design amélioré */}
          <View style={styles.kpiRow}>
            <View style={styles.kpiCard}>
              <View style={styles.kpiIconContainer}>
                <Ionicons name="cash-outline" size={20} color="#fff" />
              </View>
              <View style={styles.kpiContent}>
                <Text style={styles.kpiValue}>{stats?.commandes.chiffre_affaires?.toFixed(2) || '0.00'}€</Text>
                <Text style={styles.kpiLabel}>Chiffre d&apos;affaires</Text>
              </View>
            </View>
            <View style={styles.kpiCard}>
              <View style={styles.kpiIconContainer}>
                <Ionicons name="medkit-outline" size={20} color="#fff" />
              </View>
              <View style={styles.kpiContent}>
                <Text style={styles.kpiValue}>{stats?.produits.total_produits || 0}</Text>
                <Text style={styles.kpiLabel}>Produits actifs</Text>
              </View>
            </View>
          </View>
        </LinearGradient>
      </Animated.View>

      {/* Search + Mode toggle avec animations */}
      <Animated.View 
        style={[
          styles.searchBlock,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }]
          }
        ]}
      >
        <View style={styles.modeTabs}>
          <TouchableOpacity 
            style={[styles.modeTab, mode === 'orders' && styles.modeActive]} 
            onPress={() => setMode('orders')}
            activeOpacity={0.7}
          >
            <Ionicons 
              name="clipboard-outline" 
              size={16} 
              color={mode === 'orders' ? Colors.primary : Colors.textSecondary} 
            />
            <Text style={[styles.modeText, mode === 'orders' && styles.modeTextActive]}>Commandes</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.modeTab, mode === 'products' && styles.modeActive]} 
            onPress={() => setMode('products')}
            activeOpacity={0.7}
          >
            <Ionicons 
              name="medkit-outline" 
              size={16} 
              color={mode === 'products' ? Colors.primary : Colors.textSecondary} 
            />
            <Text style={[styles.modeText, mode === 'products' && styles.modeTextActive]}>Produits</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color={Colors.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder={mode === 'orders' ? 'Rechercher une commande...' : 'Rechercher un produit...'}
            placeholderTextColor={Colors.textSecondary}
            value={search}
            onChangeText={setSearch}
            onSubmitEditing={doSearch}
            returnKeyType="search"
          />
          <TouchableOpacity 
            style={styles.searchBtn} 
            onPress={doSearch}
            activeOpacity={0.8}
          >
            <Ionicons name="arrow-forward" size={18} color="#fff" />
          </TouchableOpacity>
        </View>
      </Animated.View>

      {/* Quick actions avec design professionnel */}
      <Animated.View 
        style={[
          styles.quickActionsContainer,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }]
          }
        ]}
      >
        <Text style={styles.quickActionsTitle}>Actions rapides</Text>
        <View style={styles.quickRow}>
          <TouchableOpacity 
            style={styles.quickAction} 
            onPress={() => router.push('/(tabs-pharmacy)/prescriptions')}
            activeOpacity={0.8}
          >
            <LinearGradient colors={['#E0F2FE', '#BAE6FD']} style={styles.quickIcon}>
              <Ionicons name="document-text" size={24} color="#0284C7" />
            </LinearGradient>
            <Text style={styles.quickText}>Ordonnances</Text>
            <Text style={styles.quickSubtext}>Gérer les ordonnances</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.quickAction} 
            onPress={() => router.push('/(tabs-pharmacy)/orders')}
            activeOpacity={0.8}
          >
            <LinearGradient colors={['#ECFDF5', '#D1FAE5']} style={styles.quickIcon}>
              <Ionicons name="clipboard" size={24} color="#10B981" />
            </LinearGradient>
            <Text style={styles.quickText}>Gérer Commandes</Text>
            <Text style={styles.quickSubtext}>Suivre les livraisons</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.quickAction} 
            onPress={() => router.push('/(tabs-pharmacy)/profile')}
            activeOpacity={0.8}
          >
            <LinearGradient colors={['#FEF3C7', '#FDE68A']} style={styles.quickIcon}>
              <Ionicons name="settings" size={24} color="#F59E0B" />
            </LinearGradient>
            <Text style={styles.quickText}>Paramètres</Text>
            <Text style={styles.quickSubtext}>Configuration</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>

      {/* Section Analytics avec design professionnel */}
      <Animated.View 
        style={[
          styles.analyticsContainer,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }]
          }
        ]}
      >
        <Text style={styles.analyticsTitle}>Performance du jour</Text>
        <View style={styles.analyticsRow}>
          <View style={styles.analyticsCard}>
            <View style={styles.analyticsIcon}>
              <Ionicons name="trending-up" size={20} color="#10B981" />
            </View>
            <Text style={styles.analyticsValue}>+23%</Text>
            <Text style={styles.analyticsLabel}>Commandes</Text>
          </View>
          <View style={styles.analyticsCard}>
            <View style={styles.analyticsIcon}>
              <Ionicons name="cash" size={20} color="#059669" />
            </View>
            <Text style={styles.analyticsValue}>+18%</Text>
            <Text style={styles.analyticsLabel}>Revenus</Text>
          </View>
          <View style={styles.analyticsCard}>
            <View style={styles.analyticsIcon}>
              <Ionicons name="people" size={20} color="#7C3AED" />
            </View>
            <Text style={styles.analyticsValue}>+12%</Text>
            <Text style={styles.analyticsLabel}>Clients</Text>
          </View>
        </View>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  
  // Hero Section
  heroContainer: { marginBottom: 20 },
  hero: { 
    paddingHorizontal: 20, 
    paddingTop: 60, 
    paddingBottom: 24, 
    borderBottomLeftRadius: 24, 
    borderBottomRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8
  },
  heroTop: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'flex-start',
    marginBottom: 16
  },
  heroTitleContainer: { flex: 1 },
  heroTitle: { 
    color: '#fff', 
    fontSize: 24, 
    fontWeight: '800',
    marginBottom: 4
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981'
  },
  statusText: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 12,
    fontWeight: '600'
  },
  heroSubtitle: { 
    color: 'rgba(255,255,255,0.9)', 
    fontSize: 16,
    marginBottom: 20
  },
  notifBtn: { 
    width: 44, 
    height: 44, 
    borderRadius: 22, 
    backgroundColor: 'rgba(255,255,255,0.2)', 
    alignItems: 'center', 
    justifyContent: 'center',
    position: 'relative'
  },
  notifBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: '#EF4444',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center'
  },
  notifBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700'
  },

  // Stats Cards
  statsRow: { flexDirection: 'row', gap: 12, marginTop: 20 },
  statCard: { 
    flex: 1, 
    borderRadius: 16, 
    padding: 12, 
    backgroundColor: '#fff', 
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    minHeight: 80
  },
  statIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6
  },
  statValue: { 
    color: '#1E293B', 
    fontWeight: '900', 
    fontSize: 20, 
    marginBottom: 2
    
  },
  statLabel: { 
    color: '#64748B', 
    fontSize: 11, 
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 4
  },
  statTrend: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4
  },
  trendText: {
    color: '#10B981',
    fontSize: 10,
    fontWeight: '700'
  },
  statPending: { borderLeftWidth: 4, borderLeftColor: '#EA580C' },
  statPrep: { borderLeftWidth: 4, borderLeftColor: '#2563EB' },
  statDone: { borderLeftWidth: 4, borderLeftColor: '#10B981' },

  // KPIs
  kpiRow: { flexDirection: 'row', gap: 12, marginTop: 16 },
  kpiCard: { 
    flex: 1, 
    backgroundColor: 'rgba(255,255,255,0.2)', 
    borderRadius: 16, 
    padding: 16, 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)'
  },
  kpiIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center'
  },
  kpiContent: { flex: 1 },
  kpiValue: { color: '#fff', fontWeight: '800', fontSize: 16 },
  kpiLabel: { color: 'rgba(255,255,255,0.8)', fontSize: 12, marginTop: 2 },

  // Search Section
  searchBlock: { paddingHorizontal: 20, paddingTop: 20 },
  modeTabs: { 
    flexDirection: 'row', 
    backgroundColor: '#F1F5F9', 
    borderRadius: 16, 
    padding: 6, 
    gap: 6,
    marginBottom: 16
  },
  modeTab: { 
    flex: 1, 
    paddingVertical: 12, 
    paddingHorizontal: 16,
    borderRadius: 12, 
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center'
  },
  modeActive: { 
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2
  },
  modeText: { color: '#64748B', fontWeight: '600', fontSize: 14 },
  modeTextActive: { color: Colors.primary, fontWeight: '700' },

  searchBar: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#fff', 
    borderRadius: 16, 
    paddingHorizontal: 16, 
    paddingVertical: 14, 
    gap: 12, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#E2E8F0'
  },
  searchInput: { 
    flex: 1, 
    color: Colors.text,
    fontSize: 16
  },
  searchBtn: { 
    width: 40, 
    height: 40, 
    borderRadius: 20, 
    backgroundColor: Colors.primary, 
    alignItems: 'center', 
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3
  },

  // Quick Actions
  quickActionsContainer: { paddingHorizontal: 20, paddingTop: 24 },
  quickActionsTitle: { 
    fontSize: 20, 
    fontWeight: '800', 
    color: '#1E293B', 
    marginBottom: 16
  },
  quickRow: { flexDirection: 'row', gap: 16 },
  quickAction: { 
    flex: 1, 
    backgroundColor: '#fff', 
    borderRadius: 16, 
    paddingVertical: 16, 
    paddingHorizontal: 12,
    alignItems: 'center', 
    gap: 8, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    minHeight: 120
  },
  quickIcon: { 
    width: 48, 
    height: 48, 
    borderRadius: 24, 
    alignItems: 'center', 
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2
  },
  quickText: { 
    color: '#1E293B', 
    fontWeight: '700', 
    fontSize: 14, 
    textAlign: 'center' 
  },
  quickSubtext: { 
    color: '#64748B', 
    fontSize: 12, 
    textAlign: 'center',
    lineHeight: 16
  },

  // Analytics Section
  analyticsContainer: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 40 },
  analyticsTitle: { 
    fontSize: 20, 
    fontWeight: '800', 
    color: '#1E293B', 
    marginBottom: 16
  },
  analyticsRow: { flexDirection: 'row', gap: 16 },
  analyticsCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#F1F5F9'
  },
  analyticsIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F0FDF4',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8
  },
  analyticsValue: {
    color: '#1E293B',
    fontWeight: '800',
    fontSize: 18,
    marginBottom: 4
  },
  analyticsLabel: {
    color: '#64748B',
    fontSize: 12,
    fontWeight: '600'
  }
});
