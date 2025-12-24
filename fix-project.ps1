# Script pour corriger la configuration du projet
Write-Host "Début de la correction du projet..." -ForegroundColor Green

# 1. Supprimer les dossiers et fichiers problématiques
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item package-lock.json -ErrorAction SilentlyContinue
Remove-Item yarn.lock -ErrorAction SilentlyContinue

# 2. Mettre à jour le fichier package.json
if (Test-Path "package.json.new") {
    Move-Item -Path "package.json.new" -Destination "package.json" -Force
    Write-Host "Fichier package.json mis à jour" -ForegroundColor Green
}

# 3. Vérifier et créer le dossier assets/images s'il n'existe pas
$assetsDir = "./assets/images"
if (-not (Test-Path $assetsDir)) {
    New-Item -ItemType Directory -Path $assetsDir -Force | Out-Null
    Write-Host "Dossier assets/images créé" -ForegroundColor Green
}

# 4. Vérifier l'icône de l'application
$iconPath = "./assets/images/icon.png"
if (-not (Test-Path $iconPath)) {
    # Télécharger une icône par défaut si elle n'existe pas
    Write-Host "Téléchargement d'une icône par défaut..." -ForegroundColor Yellow
    try {
        Invoke-WebRequest -Uri "https://raw.githubusercontent.com/expo/expo/main/templates/expo-template-blank/assets/icon.png" -OutFile $iconPath
        Write-Host "Icône par défaut téléchargée" -ForegroundColor Green
    } catch {
        Write-Host "Impossible de télécharger l'icône par défaut" -ForegroundColor Red
    }
}

# 5. Installer les dépendances
Write-Host "Installation des dépendances..." -ForegroundColor Green
npm install

# 6. Nettoyer le cache d'Expo
expo start --clear

Write-Host "Correction terminée ! Vous pouvez maintenant démarrer l'application avec 'npm start'" -ForegroundColor Green
