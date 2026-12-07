# IGA Tools

Plateforme regroupant des outils et processus liés à l'IGA (Identity Governance & Administration).
La page d'accueil liste les outils disponibles (`config.js` → `tools`) :

- **JML Workflow** (`#/jml-workflow`) : créer et gérer plusieurs processus JML (Joiner, Mover,
  Leaver), chacun avec son nom et son workflow.
- **Entitlement Modeling** (`#/exercise-2`) : relier profils métier, activités et droits fins.

L'interface est en anglais.

## 1. Installation et lancement

Le projet ne nécessite **aucune installation, aucun build et aucune dépendance externe**
(pas de CDN, pas d'images distantes, icônes SVG intégrées). Les deux bibliothèques utilisées par
l'export PowerPoint sont fournies dans `vendor/` et chargées seulement au premier export.

1. Récupérer le dossier (clone Git ou archive ZIP).
2. Ouvrir `index.html` dans un navigateur récent (Chrome, Edge, Firefox, Safari).

C'est tout : le site fonctionne en double-cliquant sur le fichier (`file://`).

Pour le diffuser sur un réseau, il suffit de déposer les fichiers ci-dessous sur n'importe quel
hébergement statique (SharePoint, GitHub Pages, serveur web interne…). En local, on peut aussi lancer :

```bash
python3 -m http.server 8000
```

puis ouvrir <http://localhost:8000>.

### Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Application complète (HTML, CSS et JavaScript). |
| `config.js` | Catalogue : outils de la page d'accueil, doers, applications, transitions, réglages du JML Workflow. |
| `exercise2-data.js` | Entitlement Modeling : secteurs, cartes (acteurs, activités, droits fins) et relations correctes. |
| `assets/wavestone-symbol.svg` | Logo affiché en haut à gauche (cadre blanc à contour violet). |
| `assets/wavestone-logotype.svg` | Logotype Wavestone, dans le coin en haut à droite de la barre blanche, sur toutes les pages. |
| `assets/apps/` | Logos des applications (Office 365, Outlook pour *Mail Address*) et des solutions proposées par catégorie (`iga/`, `sirh/`, `ad/`). |
| `vendor/` | Bibliothèques de l'export PowerPoint : [PptxGenJS](https://github.com/gitbrent/PptxGenJS) 3.12.0 (`pptxgen.bundle.js`, JSZip inclus) et [html2canvas](https://github.com/niklasvh/html2canvas) 1.4.1, sous licence MIT (fichiers `LICENSE-*.txt`). |

Ces fichiers doivent rester dans le même dossier (avec les sous-dossiers `assets/` et `vendor/`).

> **Après une modification de `config.js` ou `exercise2-data.js`**, changez la version `?v=…` des
> balises `<script>` en bas de `index.html` (par exemple la date du jour). Sinon, les navigateurs
> peuvent continuer à utiliser l'ancienne version gardée en cache.

## 2. JML Workflow

### Utilisation

- **Bandeau violet** : le nom du processus est un champ modifiable (crayon). Il est enregistré au fur
  et à mesure de la saisie ; un nom vide reprend le nom par défaut (`Untitled process`).
- **Navigation entre processus** : un onglet par processus dans le bandeau, à droite. Le bouton **+**
  crée un nouveau processus vierge (bloc *Start* et bloc *END*), l'ouvre et place le curseur dans
  son nom. Le nombre de processus n'est pas limité.
- **Suppression d'un processus** : icône corbeille sur l'onglet (au survol ou au focus clavier ; toujours
  visible sur écran tactile), puis confirmation *Delete process?*. Le workflow, ses étapes, connexions
  et descriptions sont supprimés. Si c'était le processus affiché, le voisin s'ouvre ; si c'était le
  dernier, un nouveau processus vierge est créé.
- **Barre d'actions** : *Back to home*, **Reset Workflow** (vide uniquement le workflow du processus
  affiché, après confirmation ; son nom et les autres processus sont conservés), **How It Works**
  (fenêtre d'explications) et **Export as PPT**.
- **Export as PPT** : télécharge `JML-Workflows.pptx` (format 16:9) avec **une slide par processus**,
  dans l'ordre des onglets, y compris les processus non affichés et les workflows vides.
  - Chaque slide porte le nom du processus en titre (zone de texte modifiable ; *Untitled Workflow*
    si le nom est vide).
  - Le workflow complet y figure en image haute résolution, à fond blanc, réduite
    proportionnellement et centrée : blocs, actions, doers, applications et solutions, flèches et
    transitions, connecteurs et descriptions. Les outils d'édition (crayons, poubelles, « + »,
    points de connexion) en sont exclus.
  - Chaque workflow est dessiné à partir de son état enregistré, dans une zone temporaire invisible
    qui réutilise les composants du canevas, puis supprimée : le processus affiché ne change pas.
  - Pendant l'export, le bouton est désactivé et affiche *Exporting...* ; en cas d'erreur, un
    message s'affiche et aucun workflow n'est modifié.
  - En ouvrant `index.html` directement depuis le disque (`file://`), le navigateur interdit de
    relire les logos dans une image : l'export utilise alors l'icône de l'application. Les logos
    apparaissent quand le site est servi par un serveur web (GitHub Pages, SharePoint,
    `python3 -m http.server`…).
- **Panneau latéral** :
  - **Doers** : liste et bouton **+ Add Doer** (nom obligatoire, pas de doublon, nombre illimité) ;
  - **Applications** : liste sur deux colonnes ; chaque application a une catégorie (*IGA*,
    *Active Directory*, *HRIS*, *Other*), non affichée dans le panneau. Bouton
    **+ Add Application** (nom obligatoire et unique, catégorie ; pour *Other*, type libre). Plusieurs
    applications d'une même catégorie peuvent coexister, chacune avec son propre `id`.
    Les applications *IGA*, *HRIS* (SIRH) et *Active Directory* sont des boutons : un clic ouvre la
    liste de leurs solutions (ex. *IGA tool* → SailPoint, Saviynt…). La solution choisie remplace le nom
    et le logo de l'application dans le panneau et sur les cartes concernées. Elle est enregistrée dans
    le processus affiché, application par application : deux applications IGA peuvent utiliser deux
    solutions différentes. Une application ajoutée dans l'une de ces catégories propose la même liste ;
  - **×2** (au survol de *SIRH*, *IGA tool* et *Active Directory*) : crée une nouvelle instance
    indépendante de la même application (identifiant unique, solution choisie séparément ; la même
    solution peut être choisie plusieurs fois). Utilisable sans limite. Dans le formulaire d'action, les
    instances sont distinguées par leur solution (et un numéro si elles sont identiques) ;
  - **Poubelle** (au survol d'un doer ou d'une application ajoutés par l'utilisateur, y compris une
    instance créée par ×2) : après confirmation (*Delete Doer?* / *Delete Application?*), l'élément est
    retiré de la bibliothèque, ainsi que, dans tous les processus, les actions qui l'utilisent et leurs
    flèches. Les doers et applications standards n'ont pas de poubelle ;
  - **Connectors** : **AND**, **OR**, **WHILE**, **TRIGGER**. Seuls les connecteurs se glissent dans le
    workflow (ou s'ajoutent au centre de la vue par clic / Entrée). Ce sont des blocs autonomes, comme
    *Start* / *END* : déplaçables, supprimables, reliés par les flèches existantes (plusieurs entrées et
    sorties). OR, WHILE et TRIGGER portent une condition facultative (120 caractères max., compteur),
    modifiable avec le crayon. Les flèches d'un connecteur partent ou arrivent par son côté gauche ou
    droit quand l'élément relié est nettement de ce côté (par le bas / le haut sinon) ; la flèche de
    retour d'une boucle WHILE part de son côté droit. Les actions, *Start* et *END* gardent le haut et
    le bas. Représentation visuelle uniquement : rien n'est exécuté ;
  - **Transitions** : légende des flèches.

  Les doers et applications ajoutés forment une bibliothèque commune à tous les processus ; ils se
  choisissent dans le formulaire de chaque action.

Aucune correction ni évaluation : le workflow est libre.

### Organisation du code (`index.html`)

Le script est découpé en sections numérotées (repérables par les bandeaux de commentaires) :

| Section | Contenu |
|---|---|
| 1. Configuration | Lecture de `config.js` (`CFG`, `JML`), constantes, messages des règles de connexion. |
| 2. Icons | Icônes SVG au style Lucide (`ICONS`) et helper `icon(name)`. |
| 3. State & persistence | Liste des processus (`PROCESSES`, `createProcess`), workflow du processus affiché (`PROC`, `S`), sauvegarde `localStorage`. |
| 4–5. Catalog / Graph helpers | Doers/applications (config + bibliothèque), connecteurs, parcours du graphe, règles de connexion (`canConnect`). |
| 6. Automatic layout | Disposition automatique en couches (bouton « Tidy up »). |
| 7–8. Toasts / Dialog | Notifications et fenêtres modales accessibles (élément `<dialog>`). |
| 9. Action modal | Création / modification d'une action, champ « Other », placement automatique. |
| 10. Connect / edge / delete | Ajout de connexions, modification du type de transition, suppression (simple ou en cascade). |
| 11. Router & render | Navigation par hash, page d'accueil, bandeau (nom + onglets des processus), barre d'actions, *How It Works*, panneau latéral. |
| 12. Canvas rendering | Rendu des blocs, des connecteurs, des cartes d'action et des flèches (SVG). |
| 13–14. View & interactions | Zoom, déplacement, recentrage, glisser-déposer avec alignement magnétique, raccourcis clavier. |
| 15. Exercise 2 | Entitlement Modeling (voir §5). |
| 16–17. Workspace / Boot | Hauteur de la zone de travail, démarrage. |

### Modèle de données

```js
// localStorage['igaTools.jml.processes.v1'] : liste des processus, dans l'ordre des onglets
[ { id: 'p…', name: 'Arrival Process' }, { id: 'p…', name: 'Departure Process' } ]

// localStorage['igaTools.jml.process.<id>.v1'] : workflow d'un processus
{
  version: 2,
  nodes: {
    start: { type: 'start', x, y },
    a1:    { type: 'action', x, y, name, doer, app },
    a2:    { type: 'and' | 'or' | 'while' | 'trigger', x, y, description },   // connecteur
    end:   { type: 'end', x, y }
  },
  edges: [ { id, from, to, type: 'manual' | 'automatic' } ],
  solutions: { <applicationId>: <solutionId> },   // solution choisie (IGA, HRIS, Active Directory)
  view, seq
}
```

Les doers et applications ajoutés par l'utilisateur sont communs à tous les processus :

```js
// localStorage['igaTools.jml.library.v1']
{ doers: [ { id: 'doer-…', label, icon } ],
  apps:  [ { id: 'app-…', label, category, categoryLabel, icon, image? },
           { id: 'app-…', label: 'IGA tool', category: 'iga', icon, base: 'iga' } ] }   // instance créée par ×2
```

Les anciennes applications « Other » enregistrées dans un workflow (`customApps`) y sont migrées
automatiquement.

### Règles du workflow

Le workflow va de *Start* à **END** : *Start* mène à une seule action ; une action peut avoir
plusieurs actions suivantes (branches parallèles) et plusieurs actions peuvent rejoindre la même
étape ou END. Une boucle n'est autorisée que si elle passe par un connecteur **WHILE** (par exemple
Action A → Action B → WHILE → retour vers Action A) ; toute autre boucle est refusée, comme les
doublons et les flèches vers *Start* ou depuis END. La flèche de retour d'une boucle est ignorée par
*Tidy up* et par la suppression en cascade (les étapes précédentes ne sont pas supprimées).

## 3. Modifier les listes d'actions, de doers et d'applications

Tout se trouve dans **`config.js`** :

- `tools` : cartes de la page d'accueil, une par outil / processus IGA (`id` = route `#/<id>`, `route`
  facultatif, `title`, `description`, `icon`, `available`). Pour ajouter un outil, ajouter une entrée.
- `doers` : doers intégrés (`id`, `label`, `icon`).
- `appCategories` : catégories d'applications (`id`, `label`, `icon`) : *IGA*, *Active Directory*,
  *HRIS* et *Other* (type saisi librement).
- `applications` : applications intégrées (`id`, `label`, `category`, `categoryLabel` pour *Other*,
  `icon`, et `image` facultatif : logo SVG ou PNG transparent carré rangé dans `assets/apps/`).
- `applications[].solutions` : solutions proposées pour une application, au choix facultatif :
  - *IGA tool* : Memority, SailPoint, Saviynt, Netwrix UserCube, Omada, One Identity, Radiant Logic,
    CyberArk, Microsoft, Okta (logos dans `assets/apps/iga/`) ;
  - *SIRH* : Workday, SAP, Oracle, Lucca (logos dans `assets/apps/sirh/`) ;
  - *Active Directory* : Microsoft Entra ID, Okta, Google Cloud Identity, AWS (logos dans `assets/apps/ad/`).

  `image: null` = icône de l'application.
- `connectors` : connecteurs du panneau (`id`, `label`, `icon`, `hint`, `hasDescription`, `placeholder`).
- `transitions` : libellés des opérations manuelle / automatique.
- `jml` : réglages du JML Workflow : `title`, `defaultProcessName`, `startLabel` / `startIcon` (bloc de
  départ) et `actionSuggestions` (suggestions facultatives d'intitulés d'action, autocomplétion du
  champ « Action name »).

Icônes disponibles : `users`, `bot`, `database`, `shieldCheck`, `grid`, `network`, `mail`, `idCard`,
`package`, `split`, `branch`, `repeat`, `bell`, `userPlus`, `userMinus`, `key`, `server`, `cloud`, `building`, `laptop`, `workflow`…
Pour en ajouter une, insérer son tracé SVG (24×24) dans l'objet `ICONS` de `index.html`.

> Les `id` sont enregistrés dans les workflows sauvegardés. On peut modifier un libellé librement,
> mais un `id` modifié n'est plus reconnu dans les workflows existants.

## 4. Accessibilité et ergonomie

- **Feuille de travail délimitée (JML Workflow) :** le workflow se construit dans un espace blanc
  quadrillé délimité (une « feuille » invisible), au lieu d'un espace infini. La feuille s'adapte au workflow
  (boîte englobante des étapes + marge de 140 px, au minimum 900 × 640 px) et s'agrandit quand le
  workflow grandit. La vue ne peut pas sortir de la feuille (déplacement et molette bornés), le
  zoom va de 40 % (ou moins si nécessaire pour voir la feuille entière, jamais sous 25 %) à 160 % ;
  les boutons de zoom se grisent aux limites. Une étape (Start, END ou action) peut être déposée
  n'importe où dans la partie visible de la zone de travail ; pour aller plus loin, dézoomer ou
  déplacer la vue. Au clavier, la vue suit l'étape déplacée. Réglages : `SHEET_PAD`, `SHEET_MIN`,
  `ZOOM_MIN`, `ZOOM_MAX`.

- **Zone de travail ajustée à l'écran :** dans le JML Workflow et Entitlement Modeling, la zone de
  travail prend toute la largeur et la hauteur restante sous la partie haute (en-tête, bandeau, barre
  d'actions, messages, bandeau d'étiquettes), contrôles de zoom compris, sans défilement de la page.
  Elle se recalcule quand la fenêtre change de taille ou qu'un message apparaît (`fitWorkspace()`).
  En dessous d'environ 380 px disponibles (petits écrans, téléphone), une hauteur minimale est gardée et
  la page défile.
- **Ajustement du contenu à l'ouverture :** le workflow ou les trois catégories (Entitlement Modeling)
  sont zoomés pour tenir dans la zone (au minimum 40 % pour le workflow, 50 % pour Entitlement
  Modeling afin de rester lisible). *Focus* montre tout le contenu ; dès que l'on zoome ou déplace
  la vue, elle n'est plus réajustée automatiquement au redimensionnement.

- **Fenêtre d'action :** elle ne contient que le nom, le doer et l'application. L'étape précédente
  et le type de transition se choisissent sur la flèche : en la traçant, via le bouton « + » (petit
  menu Manual / Automatic avant la fenêtre), en cliquant sur son étiquette ou en déplaçant son bout.
- **Ajouter une action :** cliquer sur le bouton rond « + » en bas d'un bloc (ou <kbd>Entrée</kbd>
  dessus) : un petit menu demande *Manual operation* ou *Automatic operation*, puis la fenêtre
  d'action s'ouvre. On peut aussi tirer une flèche depuis le « + » et la lâcher dans le vide (voir
  ci-dessous). Le texte « Add an action » affiché sous le « + » est un simple libellé, non cliquable.
- **Tracer une flèche à la souris :** attraper le bouton rond « + » sous un bloc et le glisser
  - sur un autre bloc : il s'entoure de vert (connexion valide) ou de rouge (refusée, avec la raison) ;
    au relâchement, un petit menu demande *Manual operation* ou *Automatic operation* ;
  - dans le vide : même parcours que le bouton « + » (*Manual operation* ou *Automatic operation*, puis
    la fenêtre d'action), la nouvelle action étant placée à l'endroit où la flèche a été lâchée.
- **Rebrancher une flèche :** attraper le bout de la flèche (petit rond qui apparaît au survol) et le
  déposer sur un autre bloc. Le type de transition est conservé.
- Le bouton lien (chaîne) à côté de « Add an action » ouvre la fenêtre « Add a connection » (relier à
  une étape existante, utile au clavier) ; la fenêtre d'une flèche (clic sur son étiquette) permet
  aussi de changer sa cible (« Connected to »).

- Navigation complète au clavier : <kbd>Tab</kbd> pour sélectionner un bloc, flèches pour le
  déplacer (<kbd>Maj</kbd> pour aller plus vite), <kbd>Entrée</kbd> pour le modifier, <kbd>Suppr</kbd>
  pour le supprimer.
- Fenêtres modales natives (`<dialog>`) avec gestion du focus et fermeture par <kbd>Échap</kbd>.
- Messages d'erreur reliés aux champs (`aria-describedby`, `aria-invalid`), notifications annoncées
  aux lecteurs d'écran.
- Contrastes conformes WCAG AA ; animations désactivées si l'utilisateur préfère réduire les mouvements.
- Interface responsive (usage prioritaire sur ordinateur ; le panneau passe sous le canevas sur les
  écrans étroits).

## 5. Entitlement Modeling (ancien exercice 2)

Accès : page d'accueil → *Entitlement Modeling* → choix du secteur (`#/exercise-2`). Seul **Consulting** est
disponible ; *Energy* et *Healthcare* sont affichés « Coming soon ».

### Déroulé (deux parties successives sur le même tableau)
Le tableau est fixe (trois colonnes, pas de zone libre ni de zoom), inspiré de la slide de
référence : *Who performs this activity in my organization?* (cartes blanches à bord noir),
*Activities in my organization* (colonne violette), *Fine-grained rights* (colonne grise, cartes à
bord violet). Il occupe la hauteur disponible et défile à l'intérieur s'il y a beaucoup d'éléments.

1. **Part 1 — Classify the items** : glisser-déposer les étiquettes du bandeau (ordre aléatoire)
   dans les colonnes, les réordonner, les changer de colonne ou les renvoyer au bandeau. Aucune
   relation n'est possible.
   - **Check answer** est disponible dès qu'il y a au moins 3 éléments *placés* dans chaque colonne.
   - La vérification marque chaque élément : ✓ correctement classé, ✗ + « Incorrect category »
     (jamais déplacé automatiquement). L'en-tête de chaque colonne indique « x correct · y incorrect ».
   - **Continue to Part 2** (et l'onglet Part 2) ne s'active que si **chaque colonne contient au
     moins 3 éléments correctement classés**. Des erreurs supplémentaires n'empêchent pas de
     continuer, mais restent signalées.
   - Un élément déplacé perd sa marque : il faut relancer « Check answer ». Si un élément correct est
     retiré et qu'une colonne repasse sous 3, le passage à la Part 2 est de nouveau bloqué.
   - La barre d'actions de la Part 1 ne garde que *Back to home*, *How it works*, *Reset exercise*,
     *Check answer* et *Continue to Part 2*. Le bouton **Hide instructions / Show instructions** du
     bandeau violet replie la consigne (choix mémorisé) : la zone *Items to classify* s'agrandit.
2. **Part 2 — Create the relationships** : même tableau, classement conservé et verrouillé (le
   bandeau d'étiquettes est masqué). On tire une flèche depuis le rond à droite d'un élément vers un
   élément de la colonne suivante (ou clic sur un élément puis sur un élément surligné en vert).
   - Sens imposé : *Who → Activity → Fine-grained right* (pas de *Who → Right*).
   - **1:1 et 1:N autorisés, N:1 et N:N refusés** : un élément peut pointer vers plusieurs
     éléments de la colonne suivante, mais n'en reçoit qu'un seul de la colonne précédente.
   - **Check answer** s'active à partir de 3 associations complètes *Who → Activity → Right*
     (les relations partielles ne comptent pas).
   - **Back to Part 1** permet de revoir le classement (les relations devenues invalides sont
     Les relations correctes sont conservées et restent affichées en gris (lecture seule) en Part 1 ;
     le résumé de la correction propose aussi un bouton **Back to Part 1**.
     retirées) ; **Tidy up** réordonne les cartes pour limiter les croisements.
- Les flèches passent derrière les cartes (aucun libellé masqué) ; celles de l'élément sélectionné
  et celles de la correction passent au premier plan.

### Affichage après la correction de la Part 2
Après « Check answer », les relations correctes sont rangées **en lignes** dans le tableau : une ligne
= une association *Who | Activity | Fine-grained right*. Un élément relié à plusieurs autres
(un acteur avec plusieurs activités, une activité avec plusieurs droits) s'étire sur ses lignes comme
une cellule fusionnée ; une association partielle (*Actor → Activity* correcte, droit supprimé) a une
case vide « to complete ». Les éléments qui ne sont dans aucune relation correcte sont rangés sous les
lignes ; on peut continuer à créer des relations, elles seront rangées à la vérification suivante.

Cette présentation en lignes est **conservée en Part 1** (retour pour classer de nouveaux éléments) :
- les cartes des lignes sont verrouillées (impossible de les déplacer ou de les renvoyer au bandeau) ;
- les nouveaux éléments se classent dans la zone *Other items* sous les lignes ;
- on peut déposer un élément dans la **case vide d'une association partielle** (« Fine-grained right
  to complete » / « Actor to complete ») : il est classé dans la colonne et relié à la ligne, avec
  l'étiquette *To check* ; la relation est vérifiée au prochain « Check answer » de la Part 2.

### Règles de correction
- Chaque carte classée est marquée ✓ (bonne catégorie) ou ✗ (mauvaise). Les cartes encore dans le
  bandeau ne sont pas corrigées.
- Les flèches sont colorées en vert / rouge pendant environ 3 s, puis :
  - *Actor → Activity* correcte : conservée ;
  - *Activity → Right* correcte : conservée si l'activité a au moins une liaison acteur correcte (ou
    aucune liaison acteur) ;
  - si la liaison *Actor → Activity* d'une chaîne est fausse, toute la chaîne est supprimée, y compris
    une liaison *Activity → Right* correcte ;
  - toute liaison incorrecte est supprimée.
- Un résumé indique les chaînes entièrement correctes, les liaisons acteur conservées, les connexions
  supprimées et le nombre de cartes bien / mal classées. Aucune note sur 100.
- On peut recommencer autant de fois que nécessaire ; quand tout est classé et que les 42 relations
  sont correctes, la fenêtre « Exercise completed! » s'affiche.

### Données (`exercise2-data.js`)
- Chaque carte : `id` unique, `label`, `category` (`actor` | `activity` | `right`, jamais affichée
  avant la correction), `sector`.
- `relations` : liste `{ from, to }` vérifiée **par identifiant**, jamais par libellé.
- `interchangeableCards` : les deux cartes *Ticketing tool – Access to WS Support email address* ont
  des identifiants différents (une par activité). Comme le participant ne peut pas les distinguer,
  l'une ou l'autre est acceptée, à condition que chacune ne serve qu'une fois. Supprimer ce groupe
  pour exiger l'identifiant exact.
- Ajouter un secteur : renseigner `cards`, `relations`, `storageKey` et passer `available: true`.
- La progression est enregistrée par secteur (`storageKey`) ; « Reset exercise » efface le classement
  et les relations du secteur affiché ; « Reset view » ne touche qu'au zoom et à la position.

