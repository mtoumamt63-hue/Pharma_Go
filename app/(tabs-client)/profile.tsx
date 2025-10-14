import { Colors } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function ClientProfileScreen() {
  const [isEditing, setIsEditing] = useState(false);
  const [userInfo, setUserInfo] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+33 6 12 34 56 78',
    address: '15 Rue de la Paix, 75001 Paris',
  });

  const handleSave = () => {
    setIsEditing(false);
    // Here you would typically save to backend
  };

  const menuItems = [
    { icon: 'person-outline', title: 'Informations personnelles', subtitle: 'Gérer vos données' },
    { icon: 'location-outline', title: 'Adresses', subtitle: 'Mes adresses de livraison' },
    { icon: 'card-outline', title: 'Moyens de paiement', subtitle: 'Cartes et portefeuilles' },
    { icon: 'receipt-outline', title: 'Commandes', subtitle: 'Historique des commandes' },
    { icon: 'notifications-outline', title: 'Notifications', subtitle: 'Préférences de notification' },
    { icon: 'help-circle-outline', title: 'Aide & Support', subtitle: 'FAQ et contact' },
    { icon: 'settings-outline', title: 'Paramètres', subtitle: 'Préférences de l&apos;application' },
  ];

  return (
    <View style={styles.container}>
      {/* Enhanced Header */}
      <LinearGradient colors={[Colors.primary, '#3B82F6']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.hero}>
        <View style={styles.heroContent}>
          <View style={styles.avatarContainer}>
        <Image source={require('@/assets/images/2842748-1.jpg')} style={styles.avatar} />
            <TouchableOpacity style={styles.editAvatarButton}>
              <Ionicons name="camera" size={16} color="#fff" />
            </TouchableOpacity>
          </View>
          <Text style={styles.name}>{userInfo.name}</Text>
          <Text style={styles.email}>{userInfo.email}</Text>
          <View style={styles.statusContainer}>
            <View style={styles.statusDot} />
            <Text style={styles.statusText}>Membre depuis 2024</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Commandes</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>2</Text>
            <Text style={styles.statLabel}>Ordonnances</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>4.8</Text>
            <Text style={styles.statLabel}>Note</Text>
          </View>
        </View>

        {/* Profile Information Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Informations personnelles</Text>
            <TouchableOpacity 
              style={styles.editButton}
              onPress={() => setIsEditing(!isEditing)}
            >
              <Ionicons name={isEditing ? "checkmark" : "pencil"} size={16} color={Colors.primary} />
              <Text style={styles.editButtonText}>
                {isEditing ? "Sauvegarder" : "Modifier"}
              </Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.infoRow}>
            <Ionicons name="person-outline" size={20} color={Colors.primary} />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Nom complet</Text>
              {isEditing ? (
                <TextInput 
                  style={styles.input} 
                  value={userInfo.name}
                  onChangeText={(text) => setUserInfo(prev => ({ ...prev, name: text }))}
                />
              ) : (
                <Text style={styles.infoValue}>{userInfo.name}</Text>
              )}
            </View>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="mail-outline" size={20} color={Colors.primary} />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Email</Text>
              {isEditing ? (
                <TextInput 
                  style={styles.input} 
                  value={userInfo.email}
                  onChangeText={(text) => setUserInfo(prev => ({ ...prev, email: text }))}
                  keyboardType="email-address"
                />
              ) : (
                <Text style={styles.infoValue}>{userInfo.email}</Text>
              )}
            </View>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="call-outline" size={20} color={Colors.primary} />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Téléphone</Text>
              {isEditing ? (
                <TextInput 
                  style={styles.input} 
                  value={userInfo.phone}
                  onChangeText={(text) => setUserInfo(prev => ({ ...prev, phone: text }))}
                  keyboardType="phone-pad"
                />
              ) : (
                <Text style={styles.infoValue}>{userInfo.phone}</Text>
              )}
            </View>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="location-outline" size={20} color={Colors.primary} />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Adresse</Text>
              {isEditing ? (
                <TextInput 
                  style={styles.input} 
                  value={userInfo.address}
                  onChangeText={(text) => setUserInfo(prev => ({ ...prev, address: text }))}
                />
              ) : (
                <Text style={styles.infoValue}>{userInfo.address}</Text>
              )}
            </View>
          </View>

          {isEditing && (
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveButtonText}>Enregistrer les modifications</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <TouchableOpacity key={index} style={styles.menuItem}>
              <View style={styles.menuItemLeft}>
                <View style={styles.menuIcon}>
                  <Ionicons name={item.icon as any} size={20} color={Colors.primary} />
                </View>
                <View style={styles.menuText}>
                  <Text style={styles.menuTitle}>{item.title}</Text>
                  <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={16} color={Colors.textSecondary} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton}>
          <Ionicons name="log-out-outline" size={20} color="#EF4444" />
          <Text style={styles.logoutText}>Se déconnecter</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  hero: { paddingTop: 56, paddingBottom: 32, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
  heroContent: { alignItems: 'center' },
  avatarContainer: { position: 'relative' },
  avatar: { width: 100, height: 100, borderRadius: 50, borderWidth: 4, borderColor: '#fff', shadowColor: 'rgba(0,0,0,0.2)', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 8 },
  editAvatarButton: { position: 'absolute', bottom: 0, right: 0, width: 32, height: 32, borderRadius: 16, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: '#fff' },
  name: { color: '#fff', marginTop: 16, fontSize: 22, fontWeight: '800' },
  email: { color: 'rgba(255,255,255,0.9)', marginTop: 4, fontSize: 16 },
  statusContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 8, gap: 6 },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#10B981' },
  statusText: { color: 'rgba(255,255,255,0.8)', fontSize: 14 },

  content: { paddingBottom: 24 },
  
  // Stats Container
  statsContainer: { 
    flexDirection: 'row', 
    backgroundColor: '#fff', 
    marginHorizontal: 16, 
    marginTop: -20, 
    borderRadius: 20, 
    padding: 24, 
    shadowColor: Colors.shadow, 
    shadowOffset: { width: 0, height: 8 }, 
    shadowOpacity: 0.12, 
    shadowRadius: 16, 
    elevation: 8, 
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#F1F5F9'
  },
  statItem: { flex: 1, alignItems: 'center' },
  statNumber: { fontSize: 28, fontWeight: '800', color: Colors.primary, marginBottom: 6 },
  statLabel: { fontSize: 13, color: Colors.textSecondary, fontWeight: '600', textAlign: 'center' },
  statDivider: { width: 1, height: 40, backgroundColor: '#F1F5F9', marginHorizontal: 16 },

  // Card Styles
  card: { 
    backgroundColor: '#fff', 
    borderRadius: 20, 
    padding: 24, 
    marginHorizontal: 16, 
    marginBottom: 20, 
    shadowColor: Colors.shadow, 
    shadowOffset: { width: 0, height: 6 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 12, 
    elevation: 6,
    borderWidth: 1,
    borderColor: '#F1F5F9'
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  cardTitle: { fontSize: 18, fontWeight: '700', color: Colors.text },
  editButton: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 8, 
    paddingHorizontal: 16, 
    paddingVertical: 10, 
    backgroundColor: '#F0F9FF', 
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E0F2FE'
  },
  editButtonText: { color: Colors.primary, fontSize: 14, fontWeight: '600' },

  // Info Rows
  infoRow: { 
    flexDirection: 'row', 
    alignItems: 'flex-start', 
    gap: 16, 
    marginBottom: 24,
    paddingVertical: 8
  },
  infoContent: { flex: 1 },
  infoLabel: { fontSize: 13, color: Colors.textSecondary, fontWeight: '600', marginBottom: 6 },
  infoValue: { fontSize: 16, color: Colors.text, fontWeight: '500', lineHeight: 22 },
  input: { 
    backgroundColor: '#F8FAFC', 
    borderRadius: 14, 
    paddingHorizontal: 18, 
    paddingVertical: 14, 
    color: Colors.text, 
    fontSize: 16, 
    borderWidth: 1, 
    borderColor: '#E2E8F0',
    lineHeight: 22
  },
  saveButton: { 
    backgroundColor: Colors.primary, 
    borderRadius: 16, 
    paddingVertical: 18, 
    alignItems: 'center', 
    marginTop: 12,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4
  },
  saveButtonText: { color: '#fff', fontSize: 16, fontWeight: '700' },

  // Menu Styles
  menuContainer: { marginHorizontal: 16, marginBottom: 24 },
  menuItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    backgroundColor: '#fff', 
    borderRadius: 18, 
    padding: 18, 
    marginBottom: 12, 
    shadowColor: Colors.shadow, 
    shadowOffset: { width: 0, height: 4 }, 
    shadowOpacity: 0.08, 
    shadowRadius: 8, 
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F1F5F9'
  },
  menuItemLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  menuIcon: { 
    width: 44, 
    height: 44, 
    borderRadius: 22, 
    backgroundColor: '#F0F9FF', 
    alignItems: 'center', 
    justifyContent: 'center', 
    marginRight: 16,
    borderWidth: 1,
    borderColor: '#E0F2FE'
  },
  menuText: { flex: 1 },
  menuTitle: { fontSize: 16, fontWeight: '600', color: Colors.text, marginBottom: 4 },
  menuSubtitle: { fontSize: 13, color: Colors.textSecondary, lineHeight: 18 },

  // Logout Button
  logoutButton: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    gap: 10, 
    backgroundColor: '#FEF2F2', 
    marginHorizontal: 16, 
    paddingVertical: 18, 
    borderRadius: 18, 
    borderWidth: 1, 
    borderColor: '#FECACA',
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2
  },
  logoutText: { color: '#EF4444', fontSize: 16, fontWeight: '600' },
});
