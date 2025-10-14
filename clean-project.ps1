# Script de nettoyage complet pour PharmaGo
Write-Host "🧹 Nettoyage complet du projet PharmaGo..." -ForegroundColor Green

# Arrêter tous les processus Node.js
Write-Host "⏹️ Arrêt des processus Node.js..." -ForegroundColor Yellow
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force

# Supprimer les dossiers de cache
Write-Host "🗑️ Suppression des caches..." -ForegroundColor Yellow
if (Test-Path "node_modules") {
    Remove-Item -Recurse -Force node_modules
    Write-Host "✅ node_modules supprimé"
}

if (Test-Path ".expo") {
    Remove-Item -Recurse -Force .expo
    Write-Host "✅ .expo supprimé"
}

if (Test-Path "backend/node_modules") {
    Remove-Item -Recurse -Force backend/node_modules
    Write-Host "✅ backend/node_modules supprimé"
}

# Supprimer les fichiers problématiques
Write-Host "🧹 Suppression des fichiers problématiques..." -ForegroundColor Yellow
if (Test-Path "InternalBytecode.js") {
    Remove-Item -Force InternalBytecode.js
    Write-Host "✅ InternalBytecode.js supprimé"
}

# Nettoyer le cache npm
Write-Host "📦 Nettoyage du cache npm..." -ForegroundColor Yellow
npm cache clean --force

# Réinstaller les dépendances
Write-Host "📥 Réinstallation des dépendances..." -ForegroundColor Green
npm install

Write-Host "🎉 Nettoyage terminé ! Vous pouvez maintenant démarrer le projet avec 'npm start'" -ForegroundColor Green

