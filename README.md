# Suivi post-opératoire — Dr Lerebour

Page privée envoyée aux patients à 1 mois d'une intervention pour vérifier
leur amélioration et leur satisfaction. Les réponses sont enregistrées dans
un Google Sheets.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | La page questionnaire (à héberger sur GitHub Pages) |
| `Code.gs` | Le script Google Apps Script (à coller dans votre Google Sheets) |
| `README.md` | Ce guide d'installation |

## Installation — 15 minutes

### Étape 1 : Créer le mot de passe du lien

Choisissez un code secret, par ex. `Lr-2024-suivi-9x7Qz`.
Utilisez le **même code** aux étapes 2 et 3.

### Étape 2 : Configurer Google Sheets

1. Créez un Google Sheet : [sheets.new](https://sheets.new) — nommez-le `Suivi post-opératoire`.
2. Menu **Extensions → Apps Script**.
3. Supprimez le code présent et collez le contenu de `Code.gs`.
4. Remplacez `REMPLACER_PAR_UN_CODE_SECRET` par votre code secret (ligne 16 : `var ACCESS_TOKEN = "..."`).
5. Cliquez **Déployer → Nouveau déploiement** :
   - Type : **Application Web**
   - Exécuter en tant que : **Moi**
   - Qui a accès : **Tout le monde**
6. Autorisez le script (le warning Google est normal : c'est votre propre script).
7. Copiez l'URL du déploiement (elle se termine par `/exec`).

### Étape 3 : Configurer la page

Dans `index.html`, remplacez :

```js
var ACCESS_TOKEN = "REMPLACER_PAR_UN_CODE_SECRET";   // votre code secret
var WEBAPP_URL = "REMPLACER_PAR_L_URL_DU_SCRIPT_GOOGLE"; // l'URL /exec copiée
```

### Étape 4 : Publier sur GitHub Pages

1. Créez un dépôt GitHub (privé possible) contenant `index.html`.
2. Settings → Pages → Source : *Deploy from a branch* → branche `main`, dossier `/ (root)`.
3. GitHub vous donne un lien du type :
   `https://votre-nom.github.io/votre-depot/`

### Étape 5 : Le lien à envoyer aux patients

```
https://votre-nom.github.io/votre-depot/?t=VOTRE_CODE_SECRET
```

⚠️ La page n'est **pas** accessible sans le code secret dans l'URL (`?t=…`).
Un lien sans `?t=…` ou avec un mauvais code affiche « Lien non valide ».

## Consulter les réponses

Ouvrez votre Google Sheet : chaque réponse du patient ajoute une ligne
(date, intervention, amélioration, douleur avant/actuelle, douleur des jours
suivants, satisfaction, remarques).

## Bon à savoir

- **Un seul lien pour tous les patients** ou un code différent par patient
  si vous voulez pouvoir différencier les liens.
- **RGPD** : le Google Sheet contient des données de santé. Gardez-le dans
  votre compte Google, ne le partagez pas, et supprimez les lignes sur demande
  du patient. Le formulaire affiche déjà une mention de confidentialité.
- Pour changer une question ou ajouter un champ, modifiez `index.html`
  (formulaire + objet `data` dans le script) et `Code.gs` (colonnes).
- Si vous changez le code secret, redéployez aussi le script Google
  (Déployer → Gérer les déploiements → Modifier), sinon les envois échoueront.
