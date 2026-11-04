# Guide du projet clique_app

Application mobile de suivi de patients (React Native + Expo + SQLite, en TypeScript). Ce guide explique **les commandes utilisées** puis **ce que fait chaque fichier de code**.

---

## 1. Les commandes utilisées

| Commande | Ce qu'elle fait |
|---|---|
| `npx create-expo-app@latest clique_app --template blank` | Crée le dossier `clique_app` avec un projet Expo vide (fichiers `App.tsx`, `app.json`, `package.json`, `assets/`). `npx` exécute l'outil sans l'installer globalement. |
| `npm install` | Lit `package.json` et télécharge toutes les bibliothèques dans `node_modules/`. |
| `npx expo install expo-sqlite react-native-screens react-native-safe-area-context` | Installe des bibliothèques **dans la version compatible avec ta version d'Expo**. `expo-sqlite` = base de données ; les deux autres sont nécessaires à la navigation. |
| `npm install @react-navigation/native @react-navigation/native-stack` | Installe React Navigation : passer d'un écran à l'autre (liste → ajout → fiche). |
| `npx expo install typescript @types/react` | Ajoute TypeScript et les types de React. Expo détecte alors `tsconfig.json` et accepte les fichiers `.ts` / `.tsx`. |
| `npx tsc --noEmit` | Vérifie les types de tout le projet **sans rien générer** : s'il n'affiche rien, il n'y a aucune erreur de type. |
| `npx expo start` (ou `npm start`) | Lance le serveur de développement et affiche un **QR code** à scanner avec l'application **Expo Go** sur le téléphone. |
| `tsconfig.json` (fichier) | Réglages TypeScript : `extends: "expo/tsconfig.base"` reprend la config d'Expo et `strict: true` active les vérifications strictes. |
| `npx expo export --platform android` | (Vérification) Compile tout le code pour Android ; s'il y a une erreur de syntaxe ou d'import, elle apparaît ici. |

**Pour lancer le projet :**
```bash
cd clique_app
npx expo start
```
Puis scanner le QR code avec Expo Go (téléphone et PC sur le même Wi‑Fi). Appuyer sur `a` ouvre un émulateur Android si tu en as un.

---

## 2. Organisation des dossiers

```
clique_app/
├── App.tsx                      Point d'entrée : branche la base et la navigation
├── index.js                    Enregistre App auprès d'Expo (généré, ne pas toucher)
├── app.json                    Configuration Expo (nom, icône, plugins)
├── package.json                Liste des dépendances et scripts
├── assets/                     Images (icône, splash)
└── src/
    ├── database/db.ts          Création de la table + données fictives
    ├── repositories/patientsRepository.ts   Requêtes SQL (ajouter, lire, modifier, supprimer)
    ├── screens/                Les 3 écrans
    │   ├── PatientListScreen.tsx
    │   ├── AddPatientScreen.tsx
    │   └── PatientDetailScreen.tsx
    ├── components/             Petits éléments d'interface réutilisables
    │   ├── AppButton.tsx  FormField.tsx  StatusBadge.tsx
    │   ├── StatusSelector.tsx  PatientCard.tsx  ConfirmSheet.tsx
    ├── types.ts                Types partagés (Patient, Statut, écrans de navigation)
    ├── navigation/AppNavigator.tsx   Définit les écrans et le passage de l'un à l'autre
    ├── theme/colors.ts         Couleurs et taille tactile minimale (48)
    └── utils/validation.ts     Vérification du formulaire
```

**Principe :** chaque dossier a un rôle. Les écrans *affichent*, le dépôt (`repositories`) *parle à la base*, les composants sont des *briques réutilisables*. Ainsi, si on change une requête SQL, on ne touche qu'un seul fichier.

---

## 3. Explication du code

### `App.tsx` — le point d'entrée
- `SQLiteProvider` ouvre la base `clinique.db` et appelle `initDatabase` **une seule fois** au démarrage. Tous les écrans à l'intérieur peuvent ensuite récupérer la base avec `useSQLiteContext()`.
- `SafeAreaProvider` évite que le contenu passe sous l'encoche ou la barre système.
- `AppNavigator` affiche les écrans.

### `src/database/db.ts` — la base de données
- `CREATE TABLE IF NOT EXISTS patients (...)` crée la table **si elle n'existe pas déjà** (donc sans risque à chaque lancement).
- `id INTEGER PRIMARY KEY AUTOINCREMENT` : numéro automatique, unique.
- `CHECK (statut IN ('en traitement', 'guéri'))` : la base refuse toute autre valeur de statut.
- Si la table est vide, on insère 4 patients **fictifs** (ceux du diaporama) pour avoir quelque chose à voir.
- `execAsync` exécute du SQL brut ; `getFirstAsync` renvoie une ligne ; `runAsync` exécute une requête avec des paramètres.

### `src/repositories/patientsRepository.ts` — le CRUD
Chaque fonction reçoit `db` et fait une requête :
- `getAllPatients` → `SELECT * ... ORDER BY id DESC` (les plus récents d'abord).
- `getPatientById` → un seul patient, `WHERE id = ?`.
- `addPatient` → `INSERT INTO ...`.
- `updatePatient` → `UPDATE` du **traitement et du statut** (le cahier des charges ne demande pas de modifier le nom, l'âge ou le motif).
- `deletePatient` → `DELETE ... WHERE id = ?`.

Les `?` sont des **paramètres** : les valeurs sont passées à part dans un tableau. C'est la façon correcte d'éviter les injections SQL.

### `src/types.ts` — les types TypeScript
Définit la forme des données une seule fois : `Statut` (`'en traitement' | 'guéri'`), `Patient` (une ligne de la table), `PatientForm` (le formulaire, où l'âge est du texte) et `RootStackParamList` (les 3 écrans et leurs paramètres, par exemple `PatientDetail: { id: number }`). TypeScript signale une erreur si on se trompe de champ, de statut ou de paramètre.

### `src/utils/validation.ts`
Vérifie que nom, motif et traitement ne sont pas vides, et que l'âge est un entier entre 0 et 120. Renvoie un objet d'erreurs (`{ nom: "Veuillez saisir..." }`) ; vide = formulaire valide. Les messages sont courts et clairs, comme exigé.

### `src/theme/colors.ts`
Centralise la palette (rouge-orangé `#EC3013`, noir `#201E1D`, gris clair) reprise du diaporama. Chaque couleur a **un seul rôle** : rouge = action principale, noir = texte et statut « guéri ». `MIN_TOUCH = 48` est la taille minimale des boutons.

### Composants (`src/components/`)
| Fichier | Rôle |
|---|---|
| `AppButton` | Bouton de 48 dp minimum, 3 variantes : `primary` (plein), `secondary` (contour), `danger` (contour rouge). |
| `FormField` | Libellé + champ de saisie + message d'erreur sous le champ. |
| `StatusBadge` | Pastille de statut : « En traitement » ou « ✓ Guéri » (texte + coche, pas seulement la couleur). |
| `StatusSelector` | Deux grands boutons pour choisir le statut en un geste. |
| `PatientCard` | Une carte de la liste : nom, motif · âge, statut. |
| `ConfirmSheet` | Fenêtre de confirmation qui monte depuis le bas (suppression). |

### Écrans (`src/screens/`)
- **PatientListScreen** : `useFocusEffect` recharge la liste à chaque retour sur l'écran (après ajout/modif/suppression). `FlatList` affiche les cartes ; le bouton « Ajouter un patient » est fixé en bas.
- **AddPatientScreen** : le formulaire garde ses valeurs dans un état `form`. Au clic sur « Enregistrer » : validation → si erreurs, on les affiche ; sinon `addPatient` puis `navigation.goBack()`.
- **PatientDetailScreen** : reçoit l'`id` via `route.params`, charge le patient, affiche nom/âge/motif (lecture seule) et permet de modifier traitement + statut. « Supprimer » ouvre `ConfirmSheet` ; la suppression n'a lieu qu'après confirmation.

### `src/navigation/AppNavigator.tsx`
`createNativeStackNavigator` crée une pile d'écrans : `PatientList` (accueil, sans barre de titre), `AddPatient`, `PatientDetail`. `navigation.navigate('PatientDetail', { id })` ouvre un écran en lui passant des données ; `goBack()` revient en arrière.

---

## 4. Le parcours d'une donnée (exemple : ajouter un patient)
1. L'utilisateur remplit le formulaire (`AddPatientScreen`).
2. `validatePatient` vérifie les champs.
3. `addPatient(db, {...})` exécute l'`INSERT` dans SQLite (fichier sur le téléphone).
4. `goBack()` ramène à la liste ; `useFocusEffect` relance `getAllPatients` et la liste affiche le nouveau patient.

## 5. Limites (du cahier des charges)
Pas de connexion, pas de déploiement (test avec Expo Go), données uniquement fictives, stockées sur le téléphone sans protection ni sauvegarde.

