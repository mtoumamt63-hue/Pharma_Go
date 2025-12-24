import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { apiService, User, AuthResponse } from '@/services/api';

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: any, role: 'client' | 'pharmacy' | 'delivery') => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEYS = {
  TOKEN: '@pharmago:token',
  USER: '@pharmago:user',
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Charger les données depuis AsyncStorage au démarrage
  useEffect(() => {
    loadStoredAuth();
  }, []);

  const loadStoredAuth = async () => {
    try {
      const [storedToken, storedUser] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.TOKEN),
        AsyncStorage.getItem(STORAGE_KEYS.USER),
      ]);

      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
        // Synchroniser le token avec le service API
        (apiService as any).token = storedToken;
      }
    } catch (error) {
      console.error('Erreur lors du chargement de l\'authentification:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = useCallback(async (email: string, password: string) => {
    try {
      const response: AuthResponse = await apiService.login(email, password);
      
      if (response.success && response.data) {
        const { token: newToken, user: newUser } = response.data;
        
        // Sauvegarder dans AsyncStorage
        await Promise.all([
          AsyncStorage.setItem(STORAGE_KEYS.TOKEN, newToken),
          AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(newUser)),
        ]);

        setToken(newToken);
        setUser(newUser);
        // Le token est déjà géré par apiService.login()

        // Rediriger selon le rôle
        redirectByRole(newUser.role);
      }
    } catch (error) {
      console.error('Erreur de connexion:', error);
      throw error;
    }
  }, []);

  const register = useCallback(async (data: any, role: 'client' | 'pharmacy' | 'delivery') => {
    try {
      let response: AuthResponse;
      
      switch (role) {
        case 'client':
          response = await apiService.registerClient(data);
          break;
        case 'pharmacy':
          response = await apiService.registerPharmacy(data);
          break;
        case 'delivery':
          response = await apiService.registerDelivery(data);
          break;
        default:
          throw new Error('Rôle invalide');
      }

      if (response.success && response.data) {
        const { token: newToken, user: newUser } = response.data;
        
        // Sauvegarder dans AsyncStorage
        await Promise.all([
          AsyncStorage.setItem(STORAGE_KEYS.TOKEN, newToken),
          AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(newUser)),
        ]);

        setToken(newToken);
        setUser(newUser);
        // Le token est déjà géré par les méthodes register du service API

        // Rediriger selon le rôle
        redirectByRole(newUser.role);
      }
    } catch (error) {
      console.error('Erreur d\'inscription:', error);
      throw error;
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await apiService.logout();
      
      // Supprimer de AsyncStorage
      await Promise.all([
        AsyncStorage.removeItem(STORAGE_KEYS.TOKEN),
        AsyncStorage.removeItem(STORAGE_KEYS.USER),
      ]);

      setToken(null);
      setUser(null);
      // Le token est déjà supprimé par apiService.logout()
      
      // Rediriger vers la page de connexion
      router.replace('/login');
    } catch (error) {
      console.error('Erreur de déconnexion:', error);
      throw error;
    }
  }, []);

  const refreshUser = useCallback(async () => {
    try {
      const currentUser = await apiService.getCurrentUser();
      if (currentUser) {
        setUser(currentUser);
        await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(currentUser));
      }
    } catch (error) {
      console.error('Erreur lors du rafraîchissement de l\'utilisateur:', error);
    }
  }, []);

  const redirectByRole = (role: string) => {
    switch (role) {
      case 'client':
        router.replace('/(tabs-client)/home');
        break;
      case 'pharmacie':
      case 'pharmacy':
        router.replace('/(tabs-pharmacy)/home');
        break;
      case 'livreur':
      case 'delivery':
        router.replace('/(tabs-delivery)/home');
        break;
      default:
        router.replace('/(tabs)/home');
    }
  };

  const value: AuthContextType = {
    user,
    token,
    loading,
    isAuthenticated: !!user && !!token,
    login,
    register,
    logout,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider');
  }
  return context;
}

