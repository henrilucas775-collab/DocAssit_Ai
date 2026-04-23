## Améliorations Logiques - DocAssist RAG

### 1. Backend (Node / RAG)

- **Structuration de la logique**
  - Extraire la logique métier de `ragController` vers des services dédiés :
    - `embeddingService` (génération d’embeddings, gestion des modèles),
    - `documentService` (indexation, découpage, gestion des fichiers),
    - `chatService` (construction du prompt, appel au modèle de chat, fallback).

- **Vector Store & persistance**
  - Actuellement : `vectorStore` en mémoire, perdu au redémarrage.
  - Améliorations proposées :
    - Ajouter une persistance simple (fichiers JSON dans `server/uploads/` ou base légère type SQLite).
    - Mettre en place une politique de taille maximale (limiter le nombre de chunks stockés).
    - Envisager des mécanismes d’archivage ou de compression d’anciens embeddings.

- **Gestion des quotas / erreurs Gemini**
  - Ajouter un mécanisme de **retry avec backoff** en cas de 429 (quota) ou d’erreurs réseau ponctuelles.
  - Retourner des codes d’erreur plus précis au client (`429`, `503`, etc.) avec un message clair pour adapter l’UI.

- **Validation des entrées**
  - Dans `/api/chat` :
    - Valider la présence de `question` (déjà fait) mais aussi :
      - Longueur maximale,
      - Nettoyage basique (trim, caractères invalides).
  - Possibilité d’introduire un middleware de validation (lib tierce ou simple logique maison).

- **Configuration paramétrable**
  - Rendre configurables via `.env` ou fichier de config :
    - Taille des chunks (`chunkText`, ex. 500),
    - Nombre de documents retournés (`topK`, ex. 3),
    - Noms de modèles utilisés (`text-embedding-004`, `gemini-flash-latest`, etc.).

### 2. Frontend (React / client)

- **Séparation logique / présentation**
  - Extraire la logique de chat depuis `App.jsx` vers un hook :
    - `useChatRAG` (gère `messages`, `input`, `isThinking`, `handleSend`, `resetProject`).
  - Garder `App` focalisé sur la structure (layout, sidebar, main).

- **Centralisation des appels API**
  - Créer un module `client/src/api.js` :
    - `uploadFiles(files)`,
    - `askQuestion(question)`,
    - `resetProject()`.
  - Gérer dans ce module :
    - Les URLs de base (`API_BASE`),
    - La normalisation des erreurs et des messages.

- **Gestion des erreurs UI**
  - Introduire un état d’erreur global ou par action (`uploadError`, `chatError`).
  - Créer un composant réutilisable `<ErrorBanner />` ou `<Toast />` pour afficher les erreurs de façon plus UX que `alert()`.

- **Performance / rendu des messages**
  - Optimiser le `scrollRef` :
    - Éviter de forcer le scroll à chaque render si la hauteur ne change pas réellement.
  - Anticiper une éventuelle **virtualisation** de la liste des messages si le volume devient important.

- **Nettoyage des styles inline**
  - Déplacer progressivement les gros objets `style={{ ... }}` de `App.jsx` vers :
    - Des classes dans `App.css` / `index.css`,
    - Ou un système type CSS Modules / styled-components si souhaité.
  - Garder en inline uniquement ce qui est dynamique (ex : couleur conditionnelle, états hover complexes si non gérables autrement).

### 3. Évolution produit / expérience utilisateur

- **Transparence sur les sources**
  - Tu renvoies déjà `sources` (noms de fichiers) côté backend.
  - Amélioration :
    - Afficher, pour chaque réponse, un panneau “Contexte utilisé” montrant :
      - Le nom du fichier,
      - Un petit extrait de texte (provenant de `metadata.text`).

- **Persistance de session côté client**
  - Sauvegarder l’historique (`messages`, éventuellement la liste des fichiers) dans `localStorage`.
  - Au rechargement de la page :
    - Restaurer la conversation pour que l’utilisateur retrouve son contexte visuel.

- **Paramètres utilisateur**
  - Ajouter plus tard une petite section “Paramètres” dans la sidebar pour :
    - Choisir le nombre de sources (`topK`),
    - Activer/désactiver l’affichage des extraits de contexte,
    - Ajuster éventuellement la verbosité des réponses.


