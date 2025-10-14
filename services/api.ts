// Service API Mock pour PharmaGo Frontend
// Ce service simule les appels API pour le développement frontend

// Types TypeScript
export interface User {
  id: number;
  email: string;
  role: 'pharmacie' | 'client' | 'livreur';
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    user: User;
  };
}

export interface Product {
  id: number;
  nom: string;
  description: string;
  prix: number;
  stock_quantite: number;
  statut: string;
  categorie_nom: string;
  image_principale: string;
}

export interface PharmacyProfile {
  id: number;
  nom: string;
  adresse: string;
  telephone: string;
  email: string;
  latitude: number;
  longitude: number;
  note_moyenne: number;
  statut: string;
}

// Classe Mock pour simuler les appels API
class ApiService {
  private token: string | null = null;

  constructor() {
    console.log('🚀 ApiService Mock initialisé - Mode développement frontend');
  }

  // Méthode générique pour simuler les requêtes
  private async mockRequest<T>(data?: any): Promise<T> {
    // Simulation d'un délai réseau
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return {
      success: true,
      message: 'Opération simulée avec succès',
      data: data || {}
    } as T;
  }

  // ===== AUTHENTIFICATION =====

  async login(email: string, password: string): Promise<AuthResponse> {
    console.log('🔐 Mock login:', { email });
    
    const mockUser: User = {
      id: 1,
      email: email,
      role: 'client'
    };

    const response: AuthResponse = {
      success: true,
      message: 'Connexion simulée avec succès',
      data: {
        token: 'mock_token_' + Date.now(),
        user: mockUser
      }
    };

    this.token = response.data.token;
    return response;
  }

  async registerPharmacy(data: any): Promise<AuthResponse> {
    console.log('🏥 Mock registerPharmacy:', data);
    return this.mockRequest<AuthResponse>();
  }

  async registerClient(data: any): Promise<AuthResponse> {
    console.log('👤 Mock registerClient:', data);
    return this.mockRequest<AuthResponse>();
  }

  async registerDelivery(data: any): Promise<AuthResponse> {
    console.log('🚚 Mock registerDelivery:', data);
    return this.mockRequest<AuthResponse>();
  }

  async verifyToken(): Promise<{ success: boolean; data: { user: User } }> {
    console.log('✅ Mock verifyToken');
    return this.mockRequest();
  }

  async logout(): Promise<void> {
    console.log('🚪 Mock logout');
    this.token = null;
  }

  // ===== PHARMACIE =====

  async getPharmacyProfile(): Promise<{ success: boolean; data: PharmacyProfile }> {
    console.log('🏥 Mock getPharmacyProfile');
    return this.mockRequest();
  }

  async updatePharmacyProfile(data: any): Promise<{ success: boolean; message: string }> {
    console.log('📝 Mock updatePharmacyProfile:', data);
    return this.mockRequest();
  }

  async getPharmacyProducts(params?: any): Promise<any> {
    console.log('📦 Mock getPharmacyProducts:', params);
    return this.mockRequest({
      data: [],
      pagination: { page: 1, limit: 10, total: 0, pages: 0 }
    });
  }

  async createProduct(data: any, imageUri?: string): Promise<{ success: boolean; message: string; data: { id: number } }> {
    console.log('➕ Mock createProduct:', data, imageUri);
    return this.mockRequest({ id: Math.floor(Math.random() * 1000) });
  }

  async getProduct(id: number): Promise<{ success: boolean; data: Product & { images: any[] } }> {
    console.log('🔍 Mock getProduct:', id);
    return this.mockRequest();
  }

  async updateProduct(id: number, data: any, imageUri?: string): Promise<{ success: boolean; message: string }> {
    console.log('✏️ Mock updateProduct:', id, data, imageUri);
    return this.mockRequest();
  }

  async deleteProduct(id: number): Promise<{ success: boolean; message: string }> {
    console.log('🗑️ Mock deleteProduct:', id);
    return this.mockRequest();
  }

  async getPharmacyStatistics(): Promise<any> {
    console.log('📊 Mock getPharmacyStatistics');
    return this.mockRequest();
  }

  // ===== CLIENT =====

  async getClientProfile(): Promise<{ success: boolean; data: any }> {
    console.log('👤 Mock getClientProfile');
    return this.mockRequest();
  }

  async updateClientProfile(data: any): Promise<{ success: boolean; message: string }> {
    console.log('📝 Mock updateClientProfile:', data);
    return this.mockRequest();
  }

  async getClientFavorites(): Promise<{ success: boolean; data: any[] }> {
    console.log('❤️ Mock getClientFavorites');
    return this.mockRequest({ data: [] });
  }

  async addFavorite(data: any): Promise<{ success: boolean; message: string }> {
    console.log('➕ Mock addFavorite:', data);
    return this.mockRequest();
  }

  async removeFavorite(id: number): Promise<{ success: boolean; message: string }> {
    console.log('🗑️ Mock removeFavorite:', id);
    return this.mockRequest();
  }

  // ===== COMMANDES =====

  async getClientOrders(params?: any): Promise<any> {
    console.log('📋 Mock getClientOrders:', params);
    return this.mockRequest({
      data: [
        {
          id: 1,
          pharmacie_id: 1,
          pharmacie_nom: 'Pharmacie Centrale',
          date_commande: '2024-01-15T10:30:00Z',
          statut: 'livree',
          montant_total: 45.50,
          numero_commande: 'CMD-2024-001',
          type: 'ordonnance'
        },
        {
          id: 2,
          pharmacie_id: 2,
          pharmacie_nom: 'Pharmacie du Centre',
          date_commande: '2024-01-14T14:20:00Z',
          statut: 'en_livraison',
          montant_total: 32.80,
          numero_commande: 'CMD-2024-002',
          type: 'ordonnance'
        },
        {
          id: 3,
          pharmacie_id: 3,
          pharmacie_nom: 'Pharmacie Santé Plus',
          date_commande: '2024-01-13T09:15:00Z',
          statut: 'pret',
          montant_total: 28.90,
          numero_commande: 'CMD-2024-003',
          type: 'ordonnance'
        },
        {
          id: 4,
          pharmacie_id: 1,
          pharmacie_nom: 'Pharmacie Centrale',
          date_commande: '2024-01-12T16:45:00Z',
          statut: 'en_preparation',
          montant_total: 67.20,
          numero_commande: 'CMD-2024-004',
          type: 'ordonnance'
        }
      ],
      pagination: { page: 1, limit: 10, total: 4, pages: 1 }
    });
  }

  async getPharmacyOrders(params?: any): Promise<any> {
    console.log('📋 Mock getPharmacyOrders:', params);
    return this.mockRequest({
      data: [],
      pagination: { page: 1, limit: 10, total: 0, pages: 0 }
    });
  }

  async getOrderDetails(id: number): Promise<{ success: boolean; data: any }> {
    console.log('🔍 Mock getOrderDetails:', id);
    return this.mockRequest();
  }

  async createOrder(data: any): Promise<{ success: boolean; message: string; data: any }> {
    console.log('🛒 Mock createOrder:', data);
    return this.mockRequest();
  }

  async createOrderFromCart(data: any): Promise<{ success: boolean; message: string; data: any }> {
    console.log('🛒 Mock createOrderFromCart:', data);
    return this.mockRequest();
  }

  async updateOrderStatus(id: number, statut: string): Promise<{ success: boolean; message: string }> {
    console.log('📝 Mock updateOrderStatus:', id, statut);
    return this.mockRequest();
  }

  // ===== RECHERCHE =====

  async searchProducts(params: any): Promise<{ success: boolean; data: any[]; pagination: any }> {
    console.log('🔍 Mock searchProducts:', params);
    return this.mockRequest({
      data: [],
      pagination: { page: 1, limit: 10, total: 0, pages: 0 }
    });
  }

  async searchPharmacies(params: any): Promise<{ success: boolean; data: any[]; pagination: any }> {
    console.log('🏥 Mock searchPharmacies:', params);
    return this.mockRequest({
      data: [],
      pagination: { page: 1, limit: 10, total: 0, pages: 0 }
    });
  }

  async getPharmacyProducts(pharmacieId: number, params?: any): Promise<{ success: boolean; data: { pharmacie: any; produits: any[]; pagination: any } }> {
    console.log('📦 Mock getPharmacyProducts:', pharmacieId, params);
    return this.mockRequest({
      pharmacie: {},
      produits: [],
      pagination: { page: 1, limit: 10, total: 0, pages: 0 }
    });
  }

  async getCategories(): Promise<{ success: boolean; data: any[] }> {
    console.log('📂 Mock getCategories');
    return this.mockRequest({ data: [] });
  }

  async getSearchSuggestions(q: string, type: 'produits' | 'pharmacies' = 'produits'): Promise<{ success: boolean; data: string[] }> {
    console.log('💡 Mock getSearchSuggestions:', q, type);
    return this.mockRequest({ data: [] });
  }

  // ===== PANIER =====

  async getCart(): Promise<{ success: boolean; data: { items: any[]; total: number; nombre_items: number } }> {
    console.log('🛒 Mock getCart');
    return this.mockRequest({
      items: [],
      total: 0,
      nombre_items: 0
    });
  }

  async addToCart(produitId: number, quantite: number): Promise<{ success: boolean; message: string }> {
    console.log('➕ Mock addToCart:', produitId, quantite);
    return this.mockRequest();
  }

  async updateCartItem(produitId: number, quantite: number): Promise<{ success: boolean; message: string }> {
    console.log('✏️ Mock updateCartItem:', produitId, quantite);
    return this.mockRequest();
  }

  async removeFromCart(produitId: number): Promise<{ success: boolean; message: string }> {
    console.log('🗑️ Mock removeFromCart:', produitId);
    return this.mockRequest();
  }

  async clearCart(): Promise<{ success: boolean; message: string }> {
    console.log('🗑️ Mock clearCart');
    return this.mockRequest();
  }

  async validateCart(): Promise<{ success: boolean; data: { pharmacies: any[]; problemes: any[]; panier_valide: boolean } }> {
    console.log('✅ Mock validateCart');
    return this.mockRequest({
      pharmacies: [],
      problemes: [],
      panier_valide: true
    });
  }

  // ===== VALIDATION PHARMACIE =====

  async submitPharmacyValidation(data: any): Promise<{ success: boolean; message: string; data?: any }> {
    console.log('📋 Mock submitPharmacyValidation:', data);
    return this.mockRequest();
  }

  async getValidationStatus(): Promise<{ success: boolean; data: any }> {
    console.log('📊 Mock getValidationStatus');
    return this.mockRequest();
  }

  async updateValidatedProfile(): Promise<{ success: boolean; message: string }> {
    console.log('✅ Mock updateValidatedProfile');
    return this.mockRequest();
  }

  // ===== LIVREURS =====

  async getDeliveryProfile(): Promise<{ success: boolean; data: any }> {
    console.log('🚚 Mock getDeliveryProfile');
    return this.mockRequest();
  }

  async updateDeliveryProfile(data: any): Promise<{ success: boolean; message: string }> {
    console.log('📝 Mock updateDeliveryProfile:', data);
    return this.mockRequest();
  }

  async getDeliveryOrders(params?: any): Promise<{ success: boolean; data: any[]; pagination: any }> {
    console.log('📋 Mock getDeliveryOrders:', params);
    return this.mockRequest({
      data: [],
      pagination: { page: 1, limit: 10, total: 0, pages: 0 }
    });
  }

  async getDeliveryOrderDetails(id: number): Promise<{ success: boolean; data: any }> {
    console.log('🔍 Mock getDeliveryOrderDetails:', id);
    return this.mockRequest();
  }

  async updateDeliveryOrderStatus(id: number, statut: string): Promise<{ success: boolean; message: string }> {
    console.log('📝 Mock updateDeliveryOrderStatus:', id, statut);
    return this.mockRequest();
  }

  async getDeliveryStatistics(): Promise<{ success: boolean; data: any }> {
    console.log('📊 Mock getDeliveryStatistics');
    return this.mockRequest();
  }

  // ===== NOTIFICATIONS =====

  async getNotifications(params?: any): Promise<{ success: boolean; data: any[]; pagination: any; unread_count: number }> {
    console.log('🔔 Mock getNotifications:', params);
    return this.mockRequest({
      data: [],
      pagination: { page: 1, limit: 10, total: 0, pages: 0 },
      unread_count: 0
    });
  }

  async markNotificationAsRead(id: number): Promise<{ success: boolean; message: string }> {
    console.log('✅ Mock markNotificationAsRead:', id);
    return this.mockRequest();
  }

  async markAllNotificationsAsRead(): Promise<{ success: boolean; message: string }> {
    console.log('✅ Mock markAllNotificationsAsRead');
    return this.mockRequest();
  }

  async deleteNotification(id: number): Promise<{ success: boolean; message: string }> {
    console.log('🗑️ Mock deleteNotification:', id);
    return this.mockRequest();
  }

  async deleteReadNotifications(): Promise<{ success: boolean; message: string }> {
    console.log('🗑️ Mock deleteReadNotifications');
    return this.mockRequest();
  }

  // ===== UTILITAIRES =====

  async getCurrentUser(): Promise<User | null> {
    console.log('👤 Mock getCurrentUser');
    return {
      id: 1,
      email: 'demo@example.com',
      role: 'client'
    };
  }

  async isLoggedIn(): Promise<boolean> {
    console.log('🔐 Mock isLoggedIn');
    return !!this.token;
  }

  getToken(): string | null {
    return this.token;
  }
}

// Instance singleton
export const apiService = new ApiService();

// Export des types
export type { AuthResponse, PharmacyProfile, Product, User };
