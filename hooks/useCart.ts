import { useState, useEffect, useCallback, useMemo } from 'react';
import { StorageService, STORAGE_KEYS } from '@/utils/storage';
import { apiService } from '@/services/api';
import { ErrorHandler } from '@/utils/errorHandler';

interface CartItem {
  produitId: number;
  quantite: number;
  nom?: string;
  prix?: number;
  image?: string;
}

interface UseCartReturn {
  items: CartItem[];
  total: number;
  itemCount: number;
  loading: boolean;
  addItem: (produitId: number, quantite: number) => Promise<void>;
  updateItem: (produitId: number, quantite: number) => Promise<void>;
  removeItem: (produitId: number) => Promise<void>;
  clearCart: () => Promise<void>;
  syncWithServer: () => Promise<void>;
}

/**
 * Hook pour gérer le panier
 * Persiste les données localement et synchronise avec le serveur
 */
export function useCart(): UseCartReturn {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Charger le panier depuis le stockage local
  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      const stored = await StorageService.getItem<CartItem[]>(STORAGE_KEYS.CART);
      if (stored) {
        setItems(stored);
      } else {
        // Essayer de charger depuis le serveur
        await syncWithServer();
      }
    } catch (error) {
      console.error('Erreur lors du chargement du panier:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveCart = async (newItems: CartItem[]) => {
    try {
      await StorageService.setItem(STORAGE_KEYS.CART, newItems);
      setItems(newItems);
    } catch (error) {
      console.error('Erreur lors de la sauvegarde du panier:', error);
    }
  };

  const addItem = useCallback(async (produitId: number, quantite: number) => {
    try {
      await apiService.addToCart(produitId, quantite);
      
      const existingItem = items.find(item => item.produitId === produitId);
      const newItems = existingItem
        ? items.map(item =>
            item.produitId === produitId
              ? { ...item, quantite: item.quantite + quantite }
              : item
          )
        : [...items, { produitId, quantite }];
      
      await saveCart(newItems);
    } catch (error) {
      const errorMessage = ErrorHandler.getUserMessage(ErrorHandler.handleApiError(error));
      throw new Error(errorMessage);
    }
  }, [items]);

  const updateItem = useCallback(async (produitId: number, quantite: number) => {
    try {
      if (quantite <= 0) {
        await removeItem(produitId);
        return;
      }

      await apiService.updateCartItem(produitId, quantite);
      
      const newItems = items.map(item =>
        item.produitId === produitId ? { ...item, quantite } : item
      );
      
      await saveCart(newItems);
    } catch (error) {
      const errorMessage = ErrorHandler.getUserMessage(ErrorHandler.handleApiError(error));
      throw new Error(errorMessage);
    }
  }, [items]);

  const removeItem = useCallback(async (produitId: number) => {
    try {
      await apiService.removeFromCart(produitId);
      
      const newItems = items.filter(item => item.produitId !== produitId);
      await saveCart(newItems);
    } catch (error) {
      const errorMessage = ErrorHandler.getUserMessage(ErrorHandler.handleApiError(error));
      throw new Error(errorMessage);
    }
  }, [items]);

  const clearCart = useCallback(async () => {
    try {
      await apiService.clearCart();
      await saveCart([]);
    } catch (error) {
      const errorMessage = ErrorHandler.getUserMessage(ErrorHandler.handleApiError(error));
      throw new Error(errorMessage);
    }
  }, []);

  const syncWithServer = useCallback(async () => {
    try {
      const response = await apiService.getCart();
      if (response.success && response.data) {
        const serverItems = response.data.items || [];
        await saveCart(serverItems);
      }
    } catch (error) {
      console.error('Erreur lors de la synchronisation du panier:', error);
    }
  }, []);

  const total = useMemo(() => {
    return items.reduce((sum, item) => sum + (item.prix || 0) * item.quantite, 0);
  }, [items]);

  const itemCount = useMemo(() => {
    return items.reduce((sum, item) => sum + item.quantite, 0);
  }, [items]);

  return useMemo(() => ({
    items,
    total,
    itemCount,
    loading,
    addItem,
    updateItem,
    removeItem,
    clearCart,
    syncWithServer,
  }), [items, total, itemCount, loading, addItem, updateItem, removeItem, clearCart, syncWithServer]);
}

