import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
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

export default function LoginClientScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }
    setLoading(true);

    // Simulation de connexion pour démo (backend déconnecté)
    setTimeout(() => {
      setLoading(false);
      
      // Comptes de démo
      const demoAccounts = {
        'client@demo.com': 'demo123',
        'demo@client.com': 'demo123',
        'test@client.com': 'test123'
      };

      if (demoAccounts[email] === password || email === 'client@pharmago.com' && password === 'admin123') {
        Alert.alert('Succès', 'Connexion réussie ! (Mode Démo)', [
          { text: 'OK', onPress: () => router.replace('/(tabs-client)/home') }
        ]);
      } else {
        Alert.alert('Erreur', 'Email ou mot de passe incorrect\n\nComptes de démo :\nclient@demo.com / demo123');
      }
    }, 1000);
  };

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* --- Image d’en-tête --- */}
          <Image
            source={require('@/assets/images/young-woman-working-laptop-home-office_604472-91452.jpg')}
            style={styles.headerImage}
            resizeMode="contain"
          />

          {/* --- Titre principal --- */}
          <View style={styles.titleContainer}>
            <Text style={styles.title}>Connectez-vous</Text>
            <Text style={styles.subtitle}>
              Connectez-vous pour accéder à votre espace.
            </Text>
          </View>

          {/* --- Formulaire --- */}
          <View style={styles.form}>
            {/* Email */}
            <View style={styles.inputContainer}>
              <Ionicons name="mail-outline" size={20} color="#00796B" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Adresse e-mail"
                placeholderTextColor="#999"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            {/* Mot de passe */}
            <View style={styles.inputContainer}>
              <Ionicons name="lock-closed-outline" size={20} color="#00796B" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Mot de passe"
                placeholderTextColor="#999"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>

            {/* Bouton de connexion */}
            <TouchableOpacity
              style={styles.loginButton}
              onPress={handleLogin}
              disabled={loading}
            >
              <Text style={styles.loginButtonText}>
                {loading ? 'Connexion...' : 'Se connecter'}
              </Text>
            </TouchableOpacity>

            {/* Mot de passe oublié */}
            <TouchableOpacity style={styles.forgotPasswordLink}>
              <Text style={styles.forgotPasswordText}>Mot de passe oublié ?</Text>
            </TouchableOpacity>

            {/* Inscription */}
            <TouchableOpacity
              style={styles.signupLink}
              onPress={() => router.push('/register-client')}
            >
              <Text style={styles.signupText}>
                Pas encore de compte ? <Text style={styles.signupLinkText}>Créer un compte</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 60,
  },
  headerImage: {
    width: '100%',
    height: 180,
    marginTop: 60,
    marginBottom: 20,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#00796B',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: '#555',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 22,
  },
  form: {
    flex: 1,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomColor: '#E0E0E0',
    borderBottomWidth: 1,
    marginBottom: 24,
  },
  inputIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#1E1E1E',
    paddingVertical: 12,
  },
  loginButton: {
    backgroundColor: '#00796B',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
    elevation: 2,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  forgotPasswordLink: {
    alignItems: 'center',
    marginBottom: 24,
  },
  forgotPasswordText: {
    fontSize: 14,
    color: '#00796B',
  },
  signupLink: {
    alignItems: 'center',
  },
  signupText: {
    fontSize: 14,
    color: '#666',
  },
  signupLinkText: {
    color: '#00796B',
    fontWeight: '600',
  },
});
