import { Colors } from '@/constants/colors';
import { useLocalSearchParams } from 'expo-router';
import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function CartScreen() {
  const params = useLocalSearchParams<{ items?: string }>();
  const items = useMemo(() => {
    try {
      return params.items ? JSON.parse(params.items as string) as Record<string, number> : {};
    } catch {
      return {} as Record<string, number>;
    }
  }, [params.items]);

  const count = Object.keys(items).length;

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Panier</Text>
        {count === 0 ? (
          <Text style={styles.empty}>Votre panier est vide.</Text>
        ) : (
          <>
            {Object.entries(items).map(([id, qty]) => (
              <View key={id} style={styles.card}>
                <Text style={styles.cardTitle}>Produit {id}</Text>
                <Text style={styles.cardMeta}>Quantité: {qty}</Text>
              </View>
            ))}
            <TouchableOpacity style={styles.primaryBtn}>
              <Text style={styles.primaryText}>Passer la commande</Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: 16 },
  title: { fontSize: 18, fontWeight: '700', color: Colors.text, marginBottom: 12 },
  empty: { color: Colors.textSecondary },
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 12, marginBottom: 10 },
  cardTitle: { fontSize: 15, fontWeight: '700', color: Colors.text },
  cardMeta: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  primaryBtn: { backgroundColor: Colors.primary, paddingVertical: 14, borderRadius: 14, alignItems: 'center', marginTop: 10 },
  primaryText: { color: '#fff', fontWeight: '700' },
});
