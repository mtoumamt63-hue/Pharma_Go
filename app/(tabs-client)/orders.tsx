import { Colors } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { apiService } from '../../services/api';

type Order = {
  id: number;
  pharmacie_id: number;
  pharmacie_nom: string;
  date_commande: string;
  statut: 'en_attente' | 'confirmee' | 'en_preparation' | 'pret' | 'en_livraison' | 'livree' | 'annulee';
  montant_total: number;
  numero_commande: string;
};

export default function ClientOrdersScreen() {
  const [data, setData] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | Order['statut']>('all');
  const [q, setQ] = useState('');

  // Charger les commandes depuis l'API
  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const response = await apiService.getClientOrders();
      if (response.success && response.data) {
        setData(Array.isArray(response.data) ? response.data : []);
      } else {
        setData([]);
      }
    } catch (error) {
      console.error('Erreur chargement commandes:', error);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  const filtered = useMemo(() => {
    if (!Array.isArray(data)) return [];
    let list = filter === 'all' ? data : data.filter(o => o.statut === filter);
    const s = q.trim().toLowerCase();
    if (s) list = list.filter(o => o.pharmacie_nom.toLowerCase().includes(s));
    return list;
  }, [data, filter, q]);

  const statusLabel = (s: Order['statut']) => ({
    en_attente: 'En attente', 
    confirmee: 'Confirmée', 
    en_preparation: 'En préparation', 
    pret: 'Prête',
    en_livraison: 'En livraison', 
    livree: 'Livrée',
    annulee: 'Annulée'
  }[s]);
  
  const statusColor = (s: Order['statut']) => ({
    en_attente: '#F59E0B', 
    confirmee: '#0EA5E9', 
    en_preparation: '#3B82F6', 
    pret: '#10B981',
    en_livraison: '#F97316', 
    livree: '#22C55E',
    annulee: '#EF4444'
  }[s]);

  const renderHeader = () => (
    <>
      <LinearGradient colors={[Colors.primary, '#3B82F6']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.hero}>
        <Text style={styles.heroTitle}>Mes commandes</Text>
        <Text style={styles.heroSubtitle}>Suivez vos ordonnances et commandes</Text>
        <View style={styles.kpis}>
          <View style={styles.kpi}><Text style={styles.kpiValue}>{data.length}</Text><Text style={styles.kpiLabel}>Total</Text></View>
          <View style={styles.kpi}><Text style={styles.kpiValue}>{data.filter(d=>d.statut!=='livree' && d.statut!=='annulee').length}</Text><Text style={styles.kpiLabel}>En cours</Text></View>
          <View style={styles.kpi}><Text style={styles.kpiValue}>{data.filter(d=>d.statut==='livree').length}</Text><Text style={styles.kpiLabel}>Livrées</Text></View>
        </View>
      </LinearGradient>

      <View style={styles.searchWrap}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={18} color={Colors.textSecondary} />
            <TextInput
              style={styles.searchInput}
              placeholder="Rechercher par pharmacie ou numéro"
              placeholderTextColor={Colors.textSecondary}
              value={q}
              onChangeText={setQ}
              returnKeyType="search"
            />
          </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
          {(['all', 'en_attente', 'confirmee', 'en_preparation', 'pret', 'en_livraison', 'livree'] as const).map(key => (
            <TouchableOpacity key={key} style={[styles.chip, filter === key && styles.chipActive]} onPress={() => setFilter(key)}>
              <Text style={[styles.chipText, filter === key && styles.chipTextActive]}>
                {key === 'all' ? 'Toutes' : statusLabel(key)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </>
  );

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={{ marginTop: 10, color: Colors.textSecondary }}>Chargement des commandes...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={filtered}
        keyExtractor={(i) => i.id.toString()}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={{ paddingBottom: 24 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardTop}>
              <View style={styles.pharmacyInfo}>
                <View style={styles.pharmacyHeader}>
                  <Ionicons name="medical" size={20} color={Colors.primary} />
                  <Text style={styles.cardTitle}>{item.pharmacie_nom}</Text>
                </View>
                <Text style={styles.cardMeta}>
                  {new Date(item.date_commande).toLocaleDateString('fr-FR')} à {new Date(item.date_commande).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                </Text>
                <Text style={styles.orderNumber}>Commande #{item.numero_commande}</Text>
              </View>
              <View style={[styles.badge, { backgroundColor: statusColor(item.statut) }]}>
                <Text style={styles.badgeText}>{statusLabel(item.statut)}</Text>
              </View>
            </View>
            <View style={styles.cardBottom}>
              <View style={styles.orderInfo}>
                <View style={styles.orderType}>
                  <Ionicons name="document-text" size={16} color={Colors.primary} />
                  <Text style={styles.orderTypeText}>Ordonnance</Text>
                </View>
                <View style={styles.priceBadge}>
                  <Ionicons name="card-outline" size={14} color={Colors.primary} />
                  <Text style={styles.priceText}>{item.montant_total.toFixed(2)}€</Text>
                </View>
              </View>
              <TouchableOpacity style={styles.detailBtn} onPress={() => router.push({ pathname: '/pharmacy/[id]', params: { id: item.pharmacie_id, data: JSON.stringify({ id: item.pharmacie_id, name: item.pharmacie_nom, address: 'Adresse indisponible', status: 'open', distanceKm: 1.2 }) } })}>
                <Text style={styles.detailText}>Voir détails</Text>
                <Ionicons name="chevron-forward" size={16} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.empty}> 
            <Ionicons name="document-text-outline" size={64} color={Colors.textSecondary} />
            <Text style={styles.emptyTitle}>Aucune ordonnance</Text>
            <Text style={styles.emptyText}>Envoyez une photo d&apos;ordonnance pour commencer une commande.</Text>
            <TouchableOpacity style={styles.emptyButton} onPress={() => router.push('/(tabs-client)/home')}>
              <Ionicons name="camera" size={20} color="#fff" />
              <Text style={styles.emptyButtonText}>Prendre une photo</Text>
            </TouchableOpacity>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  hero: { paddingHorizontal: 16, paddingTop: 56, paddingBottom: 16 },
  heroTitle: { color: '#fff', fontSize: 22, fontWeight: '900' },
  heroSubtitle: { color: 'rgba(255,255,255,0.9)', marginTop: 6 },
  kpis: { flexDirection: 'row', gap: 10, marginTop: 12 },
  kpi: { backgroundColor: 'rgba(255,255,255,0.18)', borderRadius: 12, padding: 12, alignItems: 'center', flex: 1 },
  kpiValue: { color: '#fff', fontWeight: '900', fontSize: 16 },
  kpiLabel: { color: '#fff' },

  searchWrap: { paddingHorizontal: 16, paddingTop: 12 },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 10, gap: 8, shadowColor: 'rgba(0,0,0,0.06)', shadowOpacity: 1, shadowRadius: 6, elevation: 2 },
  searchInput: { flex: 1, color: Colors.text },
  filters: { gap: 8, paddingVertical: 12 },
  chip: { backgroundColor: '#EEF2FF', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 16 },
  chipActive: { backgroundColor: Colors.primary },
  chipText: { color: '#334155', fontWeight: '700' },
  chipTextActive: { color: '#fff' },

  card: { 
    backgroundColor: '#fff', 
    borderRadius: 20, 
    padding: 20, 
    marginHorizontal: 16, 
    marginTop: 16, 
    shadowColor: Colors.shadow, 
    shadowOffset: { width: 0, height: 6 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 12, 
    elevation: 6,
    borderWidth: 1,
    borderColor: '#F1F5F9'
  },
  cardTop: { 
    flexDirection: 'row', 
    alignItems: 'flex-start',
    marginBottom: 16
  },
  pharmacyInfo: { flex: 1 },
  pharmacyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6
  },
  cardTitle: { fontSize: 18, fontWeight: '700', color: Colors.text },
  cardMeta: { fontSize: 14, color: Colors.textSecondary, marginBottom: 4 },
  orderNumber: { fontSize: 13, color: Colors.primary, fontWeight: '600' },
  badge: { 
    paddingHorizontal: 12, 
    paddingVertical: 8, 
    borderRadius: 16, 
    marginLeft: 'auto',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2
  },
  badgeText: { color: '#fff', fontWeight: '700', fontSize: 12 },
  cardBottom: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between'
  },
  orderInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16
  },
  orderType: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#F0F9FF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12
  },
  orderTypeText: {
    fontSize: 12,
    color: Colors.primary,
    fontWeight: '600'
  },
  priceBadge: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 6, 
    backgroundColor: '#EFF6FF', 
    paddingHorizontal: 12, 
    paddingVertical: 8, 
    borderRadius: 14 
  },
  priceText: { color: Colors.primary, fontWeight: '700', fontSize: 14 },
  detailBtn: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 8, 
    backgroundColor: Colors.primary, 
    borderRadius: 16, 
    paddingHorizontal: 16, 
    paddingVertical: 12,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4
  },
  detailText: { color: '#fff', fontWeight: '700', fontSize: 14 },

  empty: { 
    alignItems: 'center', 
    marginTop: 60, 
    paddingHorizontal: 40 
  },
  emptyTitle: { 
    marginTop: 20, 
    fontSize: 20, 
    fontWeight: '700', 
    color: Colors.text,
    textAlign: 'center'
  },
  emptyText: { 
    color: Colors.textSecondary, 
    marginTop: 8, 
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22
  },
  emptyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 16,
    marginTop: 20,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4
  },
  emptyButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15
  },
});
