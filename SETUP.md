# Configuration PharmaGo - Guide d'installation

## 🚀 Configuration complète de l'application PharmaGo

Ce guide vous explique comment configurer et utiliser l'application PharmaGo avec le backend et frontend connectés.

## 📋 Prérequis

- Node.js (version 16 ou plus récente)
- MySQL (version 8.0 ou plus récente)
- Expo CLI installé globalement
- Un compte Cloudinary (pour l'upload d'images)

## 🔧 Configuration Backend

### 1. Installation des dépendances

```bash
cd backend
npm install
```

### 2. Configuration de la base de données

1. Créez une base de données MySQL :
```sql
CREATE DATABASE pharmago_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

2. Exécutez le script SQL pour créer les tables :
```bash
mysql -u root -p pharmago_db < database/schema.sql
```

### 3. Configuration des variables d'environnement

Copiez le fichier `env.example` vers `.env` et configurez les variables :

```bash
cp env.example .env
```

Éditez le fichier `.env` avec vos informations :

```env
# Base de données MySQL
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=votre_mot_de_passe_mysql
DB_NAME=pharmago_db

# JWT Configuration
JWT_SECRET=votre_secret_jwt_tres_long_et_securise_ici
JWT_EXPIRES_IN=7d

# Serveur
PORT=3000
NODE_ENV=development

# CORS
CORS_ORIGIN=http://localhost:8081

# Cloudinary (optionnel)
CLOUDINARY_CLOUD_NAME=votre_cloud_name
CLOUDINARY_API_KEY=votre_api_key
CLOUDINARY_API_SECRET=votre_api_secret
```

### 4. Démarrage du serveur backend

```bash
npm run dev
```

Le serveur sera accessible sur `http://localhost:3000`

## 📱 Configuration Frontend

### 1. Installation des dépendances

```bash
npm install
```

### 2. Configuration des variables d'environnement

Copiez le fichier `env.example` vers `.env` :

```bash
cp env.example .env
```

Éditez le fichier `.env` :

```env
# URL du backend
API_BASE_URL=http://localhost:3000/api

# Configuration Expo
EXPO_PUBLIC_API_URL=http://localhost:3000/api
EXPO_PUBLIC_APP_NAME=PharmaGo
EXPO_PUBLIC_APP_VERSION=1.0.0
```

### 3. Démarrage de l'application

```bash
npx expo start
```

## 🔐 Fonctionnalités implémentées

### ✅ Authentification
- ✅ Connexion client/pharmacie
- ✅ Inscription client/pharmacie/livreur
- ✅ Gestion des rôles (client/pharmacie/livreur)
- ✅ JWT tokens avec expiration
- ✅ Déconnexion sécurisée

### ✅ Gestion des pharmacies
- ✅ Profil pharmacie complet
- ✅ Modification du profil
- ✅ Gestion des produits/médicaments
- ✅ Ajout/modification/suppression de produits
- ✅ Upload d'images (avec Cloudinary)
- ✅ Gestion des stocks

### ✅ Gestion des commandes
- ✅ Création de commandes (clients)
- ✅ Gestion des commandes (pharmacies)
- ✅ Mise à jour des statuts
- ✅ Affichage des commandes selon l'utilisateur
- ✅ Historique des commandes

### ✅ Gestion des clients
- ✅ Profil client
- ✅ Favoris (pharmacies et produits)
- ✅ Historique des commandes

### ✅ Interface utilisateur
- ✅ Design moderne et responsive
- ✅ Navigation par onglets selon le rôle
- ✅ Indicateurs de chargement
- ✅ Messages d'erreur et de succès
- ✅ Interface intuitive

## 🎯 Utilisation de l'application

### Pour les clients :
1. **Inscription** : Créez un compte client
2. **Connexion** : Connectez-vous avec vos identifiants
3. **Navigation** : Accédez aux pharmacies, produits, commandes et favoris
4. **Commandes** : Passez des commandes et suivez leur statut

### Pour les pharmacies :
1. **Inscription** : Créez un compte pharmacie
2. **Connexion** : Connectez-vous avec vos identifiants
3. **Produits** : Gérez votre catalogue de médicaments
4. **Commandes** : Gérez les commandes reçues et mettez à jour les statuts
5. **Profil** : Modifiez les informations de votre pharmacie

## 🔧 API Endpoints

### Authentification
- `POST /api/auth/connexion` - Connexion
- `POST /api/auth/inscription/client` - Inscription client
- `POST /api/auth/inscription/pharmacie` - Inscription pharmacie
- `POST /api/auth/inscription/livreur` - Inscription livreur
- `GET /api/auth/verifier-token` - Vérification token

### Pharmacies
- `GET /api/pharmacie/profil` - Profil pharmacie
- `PUT /api/pharmacie/profil` - Mise à jour profil
- `GET /api/pharmacie/produits` - Liste des produits
- `POST /api/pharmacie/produits` - Créer un produit
- `PUT /api/pharmacie/produits/:id` - Modifier un produit
- `DELETE /api/pharmacie/produits/:id` - Supprimer un produit
- `GET /api/pharmacie/statistiques` - Statistiques

### Clients
- `GET /api/clients/profil` - Profil client
- `PUT /api/clients/profil` - Mise à jour profil
- `GET /api/clients/favoris` - Favoris du client
- `POST /api/clients/favoris` - Ajouter un favori
- `DELETE /api/clients/favoris/:id` - Supprimer un favori

### Commandes
- `GET /api/commandes/client` - Commandes du client
- `GET /api/commandes/pharmacie` - Commandes de la pharmacie
- `GET /api/commandes/:id` - Détails d'une commande
- `POST /api/commandes` - Créer une commande
- `PUT /api/commandes/:id/statut` - Mettre à jour le statut

## 🚨 Résolution des problèmes

### Erreur de connexion à la base de données
- Vérifiez que MySQL est démarré
- Vérifiez les informations de connexion dans `.env`
- Assurez-vous que la base de données `pharmago_db` existe

### Erreur CORS
- Vérifiez que `CORS_ORIGIN` dans `.env` correspond à l'URL de votre app
- Pour Expo, utilisez `http://localhost:8081`

### Erreur d'upload d'images
- Configurez Cloudinary dans le fichier `.env`
- Ou désactivez l'upload d'images en commentant le code correspondant

### Token expiré
- Les tokens JWT expirent après 7 jours par défaut
- L'utilisateur devra se reconnecter

## 📝 Notes importantes

- Les mots de passe sont hashés avec bcrypt
- Les tokens JWT sont utilisés pour l'authentification
- L'upload d'images nécessite un compte Cloudinary
- La base de données utilise des transactions pour les opérations critiques
- Le système de rôles est implémenté avec des middlewares de sécurité

## 🎉 Félicitations !

Votre application PharmaGo est maintenant entièrement fonctionnelle avec :
- Backend et frontend connectés
- Gestion des rôles
- Authentification sécurisée
- Gestion des produits et commandes
- Interface utilisateur moderne

Vous pouvez maintenant utiliser l'application pour gérer une pharmacie en ligne complète !
