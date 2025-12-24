import { useAnalytics, useTrackEvent } from '@/hooks/useAnalytics';
import { useAuth } from '@/hooks/useAuth';
import { AnalyticsEvent } from '@/utils/analytics';
import { ErrorHandler } from '@/utils/errorHandler';
import { validateLogin } from '@/utils/validation';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useCallback, useState } from 'react';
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
  useAnalytics('login-client');
  const trackEvent = useTrackEvent();
  
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleLogin = useCallback(async () => {
    // Validation
    const validation = validateLogin({ email, password });
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setLoading(true);

    try {
      await login(email, password);
      trackEvent.track(AnalyticsEvent.LOGIN, { role: 'client' });
    } catch (error) {
      const errorMessage = ErrorHandler.getUserMessage(ErrorHandler.handleApiError(error));
      Alert.alert('Erreur', errorMessage);
      trackEvent.track(AnalyticsEvent.ERROR_OCCURRED, { 
        context: 'login', 
        error: errorMessage 
      });
    } finally {
      setLoading(false);
    }
  }, [email, password, login, trackEvent]);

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
            <View style={styles.inputGroup}>
              <View style={[styles.inputContainer, errors.email && styles.inputError]}>
                <Ionicons name="mail-outline" size={20} color="#03691b" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Adresse e-mail"
                  placeholderTextColor="#999"
                  value={email}
                  onChangeText={(text) => {
                    setEmail(text);
                    if (errors.email) {
                      setErrors(prev => ({ ...prev, email: '' }));
                    }
                  }}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoComplete="email"
                  accessibilityLabel="Champ email"
                  accessibilityHint="Saisissez votre adresse email"
                />
              </View>
              {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
            </View>

            {/* Mot de passe */}
            <View style={styles.inputGroup}>
              <View style={[styles.inputContainer, errors.password && styles.inputError]}>
                <Ionicons name="lock-closed-outline" size={20} color="#03691b" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Mot de passe"
                  placeholderTextColor="#999"
                  value={password}
                  onChangeText={(text) => {
                    setPassword(text);
                    if (errors.password) {
                      setErrors(prev => ({ ...prev, password: '' }));
                    }
                  }}
                  secureTextEntry
                  autoComplete="password"
                  accessibilityLabel="Champ mot de passe"
                  accessibilityHint="Saisissez votre mot de passe"
                />
              </View>
              {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
            </View>

            {/* Bouton de connexion */}
            <TouchableOpacity
              style={[styles.loginButton, loading && styles.loginButtonDisabled]}
              onPress={handleLogin}
              disabled={loading}
              accessibilityLabel="Bouton de connexion"
              accessibilityHint="Appuyez pour vous connecter"
              accessibilityRole="button"
              accessibilityState={{ disabled: loading }}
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
    color: '#03691b',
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
  inputGroup: {
    marginBottom: 8,
  },
  inputError: {
    borderBottomColor: '#FF4444',
  },
  errorText: {
    color: '#FF4444',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 28,
  },
  loginButton: {
    backgroundColor: '#03691b',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
    elevation: 2,
  },
  loginButtonDisabled: {
    opacity: 0.6,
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
    color: '#03691b',
  },
  signupLink: {
    alignItems: 'center',
  },
  signupText: {
    fontSize: 14,
    color: '#666',
  },
  signupLinkText: {
    color: '#03691b',
    fontWeight: '600',
  },
});
