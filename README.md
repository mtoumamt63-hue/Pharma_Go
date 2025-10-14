# PharmaGo - Application Mobile Frontend

## 📱 Description

PharmaGo est une application mobile React Native/Expo pour la gestion de pharmacies en ligne. Cette application permet aux clients de commander des médicaments, aux pharmacies de gérer leurs produits et commandes, et aux livreurs de gérer leurs livraisons.

## 🚀 Fonctionnalités

### 👤 Client
- Recherche de produits et pharmacies
- Ajout de produits au panier
- Passage de commandes
- Suivi des commandes
- Gestion des favoris

### 🏥 Pharmacie
- Gestion du profil pharmacie
- Gestion des produits (ajout, modification, suppression)
- Gestion des commandes
- Statistiques et tableaux de bord

### 🚚 Livreur
- Gestion du profil livreur
- Consultation des livraisons
- Mise à jour du statut des livraisons
- Suivi en temps réel

## 🛠️ Technologies

- **React Native** - Framework mobile
- **Expo** - Plateforme de développement
- **TypeScript** - Langage de programmation
- **React Navigation** - Navigation
- **Expo Router** - Routage basé sur les fichiers
- **React Native Maps** - Cartes et géolocalisation
- **AsyncStorage** - Stockage local

## 📦 Installation

1. **Cloner le repository**
   ```bash
   git clone <repository-url>
   cd pharmacie-app
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Démarrer l'application**
   ```bash
   npm start
   ```

## 🏃‍♂️ Démarrage rapide

```bash
# Installer les dépendances
npm install

# Démarrer en mode développement
npm start

# Lancer sur Android
npm run android

# Lancer sur iOS
npm run ios

# Lancer sur Web
npm run web
```

## 📁 Structure du projet

```
pharmacie-app/
├── app/                    # Pages de l'application (Expo Router)
│   ├── (tabs-client)/     # Interface client
│   ├── (tabs-pharmacy)/   # Interface pharmacie
│   ├── (tabs-delivery)/   # Interface livreur
│   └── ...
├── components/            # Composants réutilisables
├── constants/             # Constantes et thèmes
├── hooks/                 # Hooks personnalisés
├── services/              # Services (API mock)
├── types/                 # Types TypeScript
└── assets/                # Images et ressources
```

## 🔧 Configuration

### Variables d'environnement

Copiez `env.example` vers `.env` et configurez :

```env
EXPO_PUBLIC_APP_NAME=PharmaGo
EXPO_PUBLIC_APP_VERSION=1.0.0
EXPO_PUBLIC_APP_ENV=development
EXPO_PUBLIC_DEBUG_MODE=true
```

## 🎨 Interface utilisateur

L'application utilise un design moderne avec :
- Thème sombre/clair adaptatif
- Interface intuitive et accessible
- Animations fluides
- Responsive design

## 📱 Compatibilité

- **Android** : 6.0+ (API 23+)
- **iOS** : 11.0+
- **Web** : Navigateurs modernes

## 🧪 Mode développement

L'application fonctionne en mode mock pour le développement frontend :
- Tous les appels API sont simulés
- Pas de connexion backend requise
- Données de test intégrées

## 📋 Scripts disponibles

```bash
npm start          # Démarrer le serveur de développement
npm run android    # Lancer sur Android
npm run ios        # Lancer sur iOS
npm run web        # Lancer sur Web
npm run lint       # Vérifier le code
```

## 🐛 Dépannage

### Problèmes courants

1. **Erreur de cache**
   ```bash
   npx expo start --clear
   ```

2. **Problèmes de dépendances**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Problèmes de build**
   ```bash
   npx expo install --fix
   ```

## 📄 Licence

Ce projet est sous licence MIT.

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📞 Support

Pour toute question ou problème, veuillez ouvrir une issue sur GitHub.

---

**Note** : Cette application fonctionne actuellement en mode frontend uniquement avec des données mockées. Pour une utilisation en production, connectez-vous à votre backend API.