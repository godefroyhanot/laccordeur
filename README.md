# 🎓 L'accordeur

Application web de correction orthographique et grammaticale assistée par IA (Google Gemini), avec explications pédagogiques.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)
![React](https://img.shields.io/badge/react-18.3.1-blue.svg)

## 📸 Aperçu

*Application développée dans le cadre du module "Projet Gemini Enhanced" à la NWS.*

## ✨ Fonctionnalités

- ✅ Correction grammaticale et syntaxique automatique
- 📖 Explications pédagogiques détaillées pour chaque erreur
- 🎨 Interface moderne et responsive
- 🔒 Architecture sécurisée (clé API côté backend)
- ⚡ Limite intelligente de 2000 caractères
- 🎯 Feedback en temps réel avec compteur de caractères

## 🚀 Technologies utilisées

### Frontend
- **React 18** - Interface utilisateur
- **Lucide React** - Icônes modernes
- **Tailwind CSS** - Styling responsive

### Backend
- **Node.js** - Environnement d'exécution
- **Express** - Framework serveur
- **Google Gemini API** - Intelligence artificielle

## 📦 Installation

### Prérequis

- Node.js >= 18.0.0
- npm ou yarn
- Une clé API Google Gemini (gratuite)

### 1. Cloner le projet
```bash
git clone https://github.com/votre-username/laccordeur.git
cd correcteur-bienveillant
```

### 2. Configuration du Backend
```bash
cd server
npm install
```

Créez un fichier `.env` basé sur `.env.example` :
```bash
cp .env.example .env
```

Éditez `.env` et ajoutez votre clé API Gemini :

GEMINI_API_KEY=votre_vraie_cle_api_ici
PORT=3001

**Obtenir une clé API :** [Google AI Studio](https://makersuite.google.com/app/apikey)

### 3. Configuration du Frontend
```bash
cd ../client
npm install
```

## 🎮 Lancement

### Développement

Ouvrez **deux terminaux** :

**Terminal 1 - Backend :**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend :**
```bash
cd client
npm start
```

L'application s'ouvre automatiquement sur `http://localhost:3000`

### Production

**Backend :**
```bash
cd server
npm start
```

**Frontend :**
```bash
cd client
npm run build
```

## 🏗️ Architecture

Frontend (React:3000)
↓ HTTP POST
Backend (Express:3001)
↓ API Call
Google Gemini AI
↓ JSON Response
Backend → Frontend

### Sécurité

- ✅ Clé API stockée dans `.env` (backend uniquement)
- ✅ Validation des données côté serveur
- ✅ Limite de 2000 caractères
- ✅ Gestion d'erreurs robuste
- ✅ CORS configuré

## 🎯 Utilisation

1. **Saisir le texte** : Collez ou écrivez votre texte (max 2000 caractères)
2. **Corriger** : Cliquez sur "Corriger et Expliquer"
3. **Apprendre** : Consultez le texte corrigé et les explications pédagogiques

### Exemple

**Texte original :**

Je voudrais savoir si vous pouvez m'aidé avec se projet.

**Texte corrigé :**

Je voudrais savoir si vous pouvez m'aider avec ce projet.

**Explications :**
- ❌ "m'aidé" → ✅ "m'aider" : *Infinitif après "pouvez"*
- ❌ "se projet" → ✅ "ce projet" : *Déterminant démonstratif*

## 🐛 Résolution de problèmes

### Le backend ne démarre pas
- Vérifiez que le port 3001 est libre
- Assurez-vous que `.env` contient `GEMINI_API_KEY`

### Erreur "Service momentanément indisponible"
- Vérifiez votre clé API Gemini
- Vérifiez votre connexion internet
- Vérifiez les limites de l'API gratuite

### Le frontend ne se connecte pas au backend
- Vérifiez que le backend tourne sur le port 3001
- Vérifiez le proxy dans `client/package.json`

## 📄 Licence

Ce projet est sous licence MIT.