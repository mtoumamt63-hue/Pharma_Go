import { useState, useEffect, useCallback, useMemo } from 'react';
import { apiService } from '@/services/api';
import { CacheService, CACHE_DURATION } from '@/utils/cache';
import { ErrorHandler } from '@/utils/errorHandler';

interface Order {
  id: number;
  numero_commande: string;
  statut: string;
  montant_total: number;
  date_commande: string;
  [key: string]: any;
}

interface UseOrdersOptions {
  role?: 'client' | 'pharmacy' | 'delivery';
  filter?: string;
  cacheEnabled?: boolean;
}

interface UseOrdersReturn {
  orders: Order[];
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  updateOrderStatus: (orderId: number, status: string) => Promise<void>;
}

/**
 * Hook pour gérer les commandes
 * Supporte le cache et la mise à jour des statuts
 */
export function useOrders(options: UseOrdersOptions = {}): UseOrdersReturn {
  const { role = 'client', filter, cacheEnabled = true } = options;
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadOrders = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const cacheKey = `orders:${role}:${filter || 'all'}`;
      
      // Vérifier le cache si activé
      if (cacheEnabled) {
        const cached = await CacheService.get<Order[]>(cacheKey);
        if (cached) {
          setOrders(cached);
          setLoading(false);
          return;
        }
      }

      // Charger depuis l'API
      let response;
      switch (role) {
        case 'client':
          response = await apiService.getClientOrders({ statut: filter });
          break;
        case 'pharmacy':
          response = await apiService.getPharmacyOrders({ statut: filter });
          break;
        case 'delivery':
          response = await apiService.getDeliveryOrders({ statut: filter });
          break;
        default:
          response = await apiService.getClientOrders();
      }

      if (response.success && response.data) {
        const ordersData = Array.isArray(response.data) ? response.data : response.data.data || [];
        setOrders(ordersData);
        
        // Mettre en cache si activé
        if (cacheEnabled) {
          await CacheService.set(cacheKey, ordersData, CACHE_DURATION.SHORT);
        }
      }
    } catch (err) {
      const errorMessage = ErrorHandler.getUserMessage(ErrorHandler.handleApiError(err));
      setError(errorMessage);
      ErrorHandler.logError(ErrorHandler.handleApiError(err), 'useOrders');
    } finally {
      setLoading(false);
    }
  }, [role, filter, cacheEnabled]);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  const refresh = useCallback(async () => {
    const cacheKey = `orders:${role}:${filter || 'all'}`;
    await CacheService.remove(cacheKey);
    await loadOrders();
  }, [role, filter, loadOrders]);

  const updateOrderStatus = useCallback(async (orderId: number, status: string) => {
    try {
      let response;
      if (role === 'pharmacy') {
        response = await apiService.updateOrderStatus(orderId, status);
      } else if (role === 'delivery') {
        response = await apiService.updateDeliveryOrderStatus(orderId, status);
      } else {
        throw new Error('Mise à jour de statut non autorisée pour ce rôle');
      }

      if (response.success) {
        // Rafraîchir les commandes
        await refresh();
      } else {
        throw new Error(response.message || 'Erreur lors de la mise à jour');
      }
    } catch (err) {
      const errorMessage = ErrorHandler.getUserMessage(ErrorHandler.handleApiError(err));
      setError(errorMessage);
      throw err;
    }
  }, [role, refresh]);

  return useMemo(() => ({
    orders,
    loading,
    error,
    refresh,
    updateOrderStatus,
  }), [orders, loading, error, refresh, updateOrderStatus]);
}

