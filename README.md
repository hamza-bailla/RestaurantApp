# 🍴 RestaurantApp - Fullstack Application

Une solution complète de gestion de restaurant avec une architecture découplée (Backend API & Frontend dynamique).



## 🏗️ Architecture du Projet

Le projet est organisé en **Monorepo** pour faciliter le développement et le déploiement :

* **`retApp_backend/`** : API REST robuste développée avec **NestJS**.
    * **ORM** : Prisma pour la communication avec la base de données.
    * **Base de données** : PostgreSQL.
    * **Sécurité** : Gestion des JWT et hachage des mots de passe.
* **`retApp_front/`** : Interface utilisateur réactive et moderne.
    * **Design** : Bootstrap & SCSS pour un rendu professionnel.
    * **Logique** : JavaScript Vanilla pour une manipulation rapide du DOM et des appels Fetch API.

---

## 🚀 Fonctionnalités Clés

- **Système d'Authentification** : Inscription et connexion avec gestion des rôles (Admin, Client).
- **Profil Utilisateur Dynamique** : Récupération des données en temps réel via le backend et persistance locale via `localStorage`.
- **Catalogue de Produits** : Affichage dynamique du menu avec prix et descriptions.
- **Gestion du Panier** : Ajout d'articles et calcul automatique du total.
- **Tableau de Bord Admin** : Interface dédiée pour la gestion des commandes et des stocks.

---

## 🛠️ Installation et Démarrage

### 1. Prérequis
- Node.js (v18+)
- PostgreSQL installé et en cours d'exécution
- Git

### 2. Configuration du Backend
```bash
cd retApp_backend/restaurant_backend
npm install

Créez un fichier .env à la racine du dossier restaurant_backend :
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/restaurant_db?schema=public"

Synchronisez la base de données et lancez le serveur :
npx prisma generate
npx prisma db push
npm run start:dev

Le frontend est statique. Vous pouvez l'ouvrir directement ou utiliser une extension type Live Server sur VS Code.
cd ../../retApp_front
# Ouvrir index.html dans votre navigateur
**Technologies Utilisées:**
Secteur,Technologies
Langage,"TypeScript (Backend), JavaScript (Frontend)"
Framework API,NestJS
Base de Données,PostgreSQL & Prisma ORM
Style,"CSS3, SCSS, Bootstrap 5"
Outils,"Git, GitHub, Postman"

Projet réalisé dans le cadre du développement d'une application Fullstack moderne.
---

### Comment mettre à jour ton GitHub avec ce fichier ?

Tape ces commandes l'une après l'autre dans ton terminal VS Code :

1.  `git add README.md`
2.  `git commit -m "Docs: Ajout du fichier README professionnel"`
3.  `git push origin main`

Une fois terminé, va sur ta page GitHub : tu verras une présentation propre avec des tableaux et une structure claire ! 

**Souhaites-tu que j'ajoute une section "API Endpoints" pour lister tes routes (Login, Signup, etc.) ?**
