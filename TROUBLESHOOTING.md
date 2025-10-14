# 🔧 Guide de Résolution des Problèmes - PharmaGo

## 🚨 **Erreurs Metro Courantes et Solutions**

### **1. Erreur "Cannot find module"**
```bash
# Solution 1: Nettoyage complet
./clean-project.ps1

# Solution 2: Réinstallation manuelle
Remove-Item -Recurse -Force node_modules
Remove-Item -Recurse -Force .expo
npm install
npx expo start --clear
```

### **2. Erreur "InternalBytecode.js"**
```bash
# Le fichier metro.config.js a été configuré pour ignorer ce fichier
# Si l'erreur persiste :
Remove-Item -Force InternalBytecode.js
npx expo start --reset-cache
```

### **3. Erreur "TypeError: fetch failed"**
```bash
# Problème de réseau - vérifier la connexion
# Redémarrer le serveur
npm start
```

### **4. Port déjà utilisé**
```bash
# Tuer les processus sur le port
netstat -ano | findstr :8081
taskkill /PID <PID> /F

# Ou utiliser un autre port
npx expo start --port 8082
```

## 🔄 **Redémarrage Complet du Système**

### **Étape 1: Arrêter tous les processus**
```powershell
# Arrêter Node.js
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force

# Arrêter Expo
Get-Process expo -ErrorAction SilentlyContinue | Stop-Process -Force
```

### **Étape 2: Nettoyage complet**
```powershell
# Exécuter le script de nettoyage
./clean-project.ps1
```

### **Étape 3: Redémarrage**
```powershell
# Terminal 1: Backend
cd backend
npm start

# Terminal 2: Frontend
npm start
```

## 🗄️ **Configuration Base de Données**

### **Créer les tables manquantes**
```sql
-- Exécuter dans MySQL
mysql -u root -p < backend/database/livreurs_system.sql
```

### **Comptes de test**
- **Pharmacie**: `pharmacie@pharmago.com` / `admin123`
- **Client**: `client@pharmago.com` / `admin123`  
- **Livreur**: `livreur@pharmago.com` / `admin123`

## 📱 **Test du Système Complet**

### **1. Test Pharmacie**
1. Se connecter avec le compte pharmacie
2. Vérifier le profil et les statistiques
3. Gérer les produits
4. Voir les commandes

### **2. Test Client**
1. Se connecter avec le compte client
2. Rechercher des produits
3. Ajouter au panier
4. Passer une commande

### **3. Test Livreur**
1. Se connecter avec le compte livreur
2. Vérifier les livraisons assignées
3. Mettre à jour les statuts
4. Utiliser la carte de navigation

## 🔍 **Diagnostic des Problèmes**

### **Vérifier les serveurs**
```bash
# Backend (port 3000)
curl http://localhost:3000/api/health

# Frontend (port 8081/8082)
curl http://localhost:8081
```

### **Logs utiles**
```bash
# Logs Expo
npx expo logs

# Logs Metro
npx expo start --verbose
```

### **Vérifier les dépendances**
```bash
# Vérifier les versions
npm list expo
npm list react-native

# Mettre à jour si nécessaire
npx expo install --fix
```

## 🆘 **Solutions d'Urgence**

### **Si rien ne fonctionne**
1. Redémarrer l'ordinateur
2. Vérifier l'antivirus (peut bloquer les ports)
3. Utiliser un VPN si problème de réseau
4. Créer un nouveau projet Expo et copier le code

### **Contact Support**
- Vérifier la documentation Expo
- Consulter les issues GitHub
- Redémarrer avec un environnement propre

## ✅ **Vérification du Fonctionnement**

### **Backend OK si :**
- Serveur démarre sur port 3000
- Pas d'erreurs dans les logs
- API répond aux requêtes

### **Frontend OK si :**
- Metro démarre sans erreur
- QR code affiché
- Application se charge sur l'émulateur

### **Base de données OK si :**
- Tables créées
- Connexion établie
- Données de test insérées

---

**🎯 Le système est fonctionnel quand tous les composants communiquent correctement !**

