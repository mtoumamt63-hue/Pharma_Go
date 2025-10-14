import { Colors } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Image,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function RegisterDeliveryScreen() {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    mot_de_passe: '',
    adresse: '',
    vehicule_type: 'velo'
  });
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!formData.nom || !formData.prenom || !formData.email || !formData.mot_de_passe || !formData.telephone) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs obligatoires');
      return;
    }

    setLoading(true);

    // Simulation d'inscription pour démo (backend déconnecté)
    setTimeout(() => {
      setLoading(false);
      
      // Validation simple pour la démo
      if (formData.email.includes('@') && formData.mot_de_passe.length >= 6) {
        Alert.alert('Succès', 'Compte livreur créé avec succès ! (Mode Démo)', [
          { text: 'OK', onPress: () => router.replace('/(tabs-delivery)/home') }
        ]);
      } else {
        Alert.alert('Erreur', 'Email invalide ou mot de passe trop court (min 6 caractères)');
      }
    }, 1000);
  };

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <LinearGradient colors={[Colors.primary, '#3B82F6']} style={styles.header}>
          <Image
            source={require('@/assets/images/Register.jpg')}
            style={styles.headerImage}
            resizeMode="contain"
          />
          <View style={styles.logoContainer}>
            <View style={styles.logo}>
              <Ionicons name="bicycle" size={32} color="#fff" />
            </View>
            <Text style={styles.title}>Devenir Livreur</Text>
            <Text style={styles.subtitle}>Rejoignez notre équipe de livreurs</Text>
          </View>
        </LinearGradient>

        <View style={styles.formContainer}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Nom *</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="person-outline" size={20} color={Colors.textSecondary} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Votre nom"
                placeholderTextColor={Colors.textSecondary}
                value={formData.nom}
                onChangeText={(value) => updateFormData('nom', value)}
                autoCapitalize="words"
                autoCorrect={false}
              />
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Prénom *</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="person-outline" size={20} color={Colors.textSecondary} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Votre prénom"
                placeholderTextColor={Colors.textSecondary}
                value={formData.prenom}
                onChangeText={(value) => updateFormData('prenom', value)}
                autoCapitalize="words"
                autoCorrect={false}
              />
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Email *</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="mail-outline" size={20} color={Colors.textSecondary} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Votre email"
                placeholderTextColor={Colors.textSecondary}
                value={formData.email}
                onChangeText={(value) => updateFormData('email', value)}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Téléphone *</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="call-outline" size={20} color={Colors.textSecondary} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Votre numéro de téléphone"
                placeholderTextColor={Colors.textSecondary}
                value={formData.telephone}
                onChangeText={(value) => updateFormData('telephone', value)}
                keyboardType="phone-pad"
              />
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Mot de passe *</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="lock-closed-outline" size={20} color={Colors.textSecondary} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Votre mot de passe"
                placeholderTextColor={Colors.textSecondary}
                value={formData.mot_de_passe}
                onChangeText={(value) => updateFormData('mot_de_passe', value)}
                secureTextEntry
                autoCapitalize="none"
              />
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Adresse</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="location-outline" size={20} color={Colors.textSecondary} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Votre adresse complète"
                placeholderTextColor={Colors.textSecondary}
                value={formData.adresse}
                onChangeText={(value) => updateFormData('adresse', value)}
                multiline
                numberOfLines={2}
              />
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Type de véhicule</Text>
            <View style={styles.vehicleSelector}>
              <TouchableOpacity 
                style={[styles.vehicleOption, formData.vehicule_type === 'velo' && styles.vehicleOptionActive]}
                onPress={() => updateFormData('vehicule_type', 'velo')}
              >
                <Ionicons name="bicycle" size={24} color={formData.vehicule_type === 'velo' ? '#fff' : Colors.textSecondary} />
                <Text style={[styles.vehicleOptionText, formData.vehicule_type === 'velo' && styles.vehicleOptionTextActive]}>
                  Vélo
                </Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.vehicleOption, formData.vehicule_type === 'moto' && styles.vehicleOptionActive]}
                onPress={() => updateFormData('vehicule_type', 'moto')}
              >
                <Ionicons name="bicycle" size={24} color={formData.vehicule_type === 'moto' ? '#fff' : Colors.textSecondary} />
                <Text style={[styles.vehicleOptionText, formData.vehicule_type === 'moto' && styles.vehicleOptionTextActive]}>
                  Moto
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity style={styles.registerButton} onPress={handleRegister} disabled={loading}>
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <Ionicons name="person-add" size={20} color="#fff" />
                <Text style={styles.registerButtonText}>Créer mon compte livreur</Text>
              </>
            )}
          </TouchableOpacity>

          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>ou</Text>
            <View style={styles.dividerLine} />
          </View>

          <View style={styles.roleButtons}>
            <TouchableOpacity 
              style={styles.roleButton}
              onPress={() => router.push('/login-delivery')}
            >
              <Ionicons name="log-in-outline" size={20} color={Colors.primary} />
              <Text style={styles.roleButtonText}>J&apos;ai déjà un compte livreur</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              En créant un compte, vous acceptez nos conditions d&apos;utilisation et notre politique de confidentialité.
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    alignItems: 'center',
  },
  headerImage: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  logoContainer: {
    alignItems: 'center',
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
  },
  formContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  inputIcon: {
    marginLeft: 16,
  },
  input: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
    color: Colors.text,
  },
  vehicleSelector: {
    flexDirection: 'row',
    gap: 12,
  },
  vehicleOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    gap: 8,
  },
  vehicleOptionActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  vehicleOptionText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  vehicleOptionTextActive: {
    color: '#fff',
  },
  registerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    borderRadius: 12,
    marginTop: 20,
    gap: 8,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  registerButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 30,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  dividerText: {
    marginHorizontal: 16,
    fontSize: 14,
    color: Colors.textSecondary,
  },
  roleButtons: {
    gap: 12,
  },
  roleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    gap: 8,
  },
  roleButtonText: {
    color: Colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    marginTop: 40,
    padding: 16,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
  },
});

