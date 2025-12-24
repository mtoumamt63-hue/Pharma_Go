/**
 * Service d'analytics pour tracker les événements utilisateur
 * Peut être intégré avec Firebase Analytics, Mixpanel, etc.
 */

export enum AnalyticsEvent {
  // Authentification
  LOGIN = 'login',
  LOGOUT = 'logout',
  REGISTER = 'register',
  
  // Navigation
  SCREEN_VIEW = 'screen_view',
  
  // Commandes
  ORDER_CREATED = 'order_created',
  ORDER_CANCELLED = 'order_cancelled',
  ORDER_COMPLETED = 'order_completed',
  
  // Panier
  ADD_TO_CART = 'add_to_cart',
  REMOVE_FROM_CART = 'remove_from_cart',
  CHECKOUT_STARTED = 'checkout_started',
  
  // Recherche
  SEARCH_PERFORMED = 'search_performed',
  PRODUCT_VIEWED = 'product_viewed',
  PHARMACY_VIEWED = 'pharmacy_viewed',
  
  // Favoris
  FAVORITE_ADDED = 'favorite_added',
  FAVORITE_REMOVED = 'favorite_removed',
  
  // Erreurs
  ERROR_OCCURRED = 'error_occurred',
}

interface AnalyticsProperties {
  [key: string]: string | number | boolean | null;
}

class AnalyticsService {
  private enabled: boolean = true;

  /**
   * Activer/désactiver l'analytics
   */
  setEnabled(enabled: boolean) {
    this.enabled = enabled;
  }

  /**
   * Logger un événement
   */
  logEvent(event: AnalyticsEvent, properties?: AnalyticsProperties) {
    if (!this.enabled) {
      return;
    }

    try {
      // Log en console pour le développement
      if (__DEV__) {
        console.log(`[Analytics] ${event}`, properties || {});
      }

      // Ici, vous pourriez envoyer à un service d'analytics
      // Exemple avec Firebase Analytics:
      // firebase.analytics().logEvent(event, properties);
      
      // Exemple avec Mixpanel:
      // mixpanel.track(event, properties);
    } catch (error) {
      console.error('Erreur lors du logging analytics:', error);
    }
  }

  /**
   * Logger une vue d'écran
   */
  logScreenView(screenName: string, properties?: AnalyticsProperties) {
    this.logEvent(AnalyticsEvent.SCREEN_VIEW, {
      screen_name: screenName,
      ...properties,
    });
  }

  /**
   * Définir les propriétés utilisateur
   */
  setUserProperties(properties: AnalyticsProperties) {
    if (!this.enabled) {
      return;
    }

    try {
      // Ici, vous pourriez définir les propriétés utilisateur
      // Exemple avec Firebase:
      // firebase.analytics().setUserProperties(properties);
    } catch (error) {
      console.error('Erreur lors de la définition des propriétés utilisateur:', error);
    }
  }

  /**
   * Définir l'ID utilisateur
   */
  setUserId(userId: string | null) {
    if (!this.enabled) {
      return;
    }

    try {
      // Ici, vous pourriez définir l'ID utilisateur
      // Exemple avec Firebase:
      // firebase.analytics().setUserId(userId);
    } catch (error) {
      console.error('Erreur lors de la définition de l\'ID utilisateur:', error);
    }
  }
}

export const analytics = new AnalyticsService();

