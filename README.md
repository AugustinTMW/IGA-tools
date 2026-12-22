# IGA Tools

Plateforme regroupant des outils et processus liés à l'IGA (Identity Governance & Administration).
La page d'accueil liste les outils disponibles (`config.js` → `tools`) :

- **JML Workflow** (`#/jml-workflow`) : créer et gérer plusieurs processus JML (Joiner, Mover,
  Leaver), chacun avec son nom et son workflow.
- **Entitlement Modeling** (`#/entitlement-modeling`) : modéliser librement les relations
  *Roles → Applications → Entitlements*, sur une ou plusieurs pages.
- **Access Request, Approval & Escalation** (`#/access-request`) : modéliser les processus de
  demande d'accès, d'approbation et d'escalade (une page par processus).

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
| `assets/wavestone-symbol.svg` | Logo affiché en haut à gauche (cadre blanc à contour violet). |
| `assets/wavestone-logotype.svg` | Logotype Wavestone, dans le coin en haut à droite de la barre blanche, sur toutes les pages. |
| `assets/apps/` | Logos des applications (Office 365, Outlook pour *Mail Address*) et des solutions proposées par catégorie (`iga/`, `sirh/`, `ad/`). |
| `assets/ppt-template.pptx` | Template PowerPoint de tous les exports (voir ci-dessous). |
| `vendor/` | Bibliothèques de l'export PowerPoint : [PptxGenJS](https://github.com/gitbrent/PptxGenJS) 3.12.0 (`pptxgen.bundle.js`, dont seul JSZip est utilisé) et [html2canvas](https://github.com/niklasvh/html2canvas) 1.4.1 (capture d'image de l'Entitlement Modeling uniquement), sous licence MIT (fichiers `LICENSE-*.txt`), et `ppt-template.js` (le template ci-dessus encodé en base64, pour fonctionner aussi en `file://`). |

Ces fichiers doivent rester dans le même dossier (avec les sous-dossiers `assets/` et `vendor/`).

### Template PowerPoint

Tous les boutons **Export as PPT** (JML Workflow, Entitlement Modeling, Access Request) partent du
template `assets/ppt-template.pptx` :

- la **slide 1** (couverture) et la **slide 3** (fin) sont conservées telles quelles ;
- la **slide 2** est dupliquée autant de fois que nécessaire, une par processus / page : seul son
  **titre** est remplacé par le nom du processus, et le workflow y est ajouté sous le titre.
- **JML Workflow** et **Access Request, Approval & Escalation** produisent des **objets PowerPoint
  natifs, entièrement modifiables** (aucune image) : chaque Start / END, trigger, action, connecteur
  AND / OR / WHILE / TRIGGER et chaque libellé de condition est une forme indépendante dont le texte
  est éditable ; chaque flèche est un **connecteur PowerPoint** (droit ou en coude) accroché aux deux
  formes qu'il relie, qui suit les formes quand on les déplace. Couleurs, dégradés, bordures,
  pointillés, tailles, polices et tracés reprennent ceux du canevas ; le schéma est réduit
  proportionnellement et centré sous le titre. **Entitlement Modeling** reste exporté en image.

### Export PowerPoint modifiable (architecture)

Le code commun est la section *12c. EDITABLE POWERPOINT DIAGRAMS* de `index.html`, utilisée par
les deux outils :

1. `workflowDiagram(graph)` dessine le workflow enregistré dans une zone invisible avec les
   composants du canevas (le même rendu que l'écran, donc les spécificités de chaque outil sont
   conservées), puis en extrait un **modèle** : formes (boîte, remplissage, bordure, bandeau,
   arrondi, paragraphes et styles de texte), liens (forme de départ / d'arrivée, côtés, points du
   tracé, couleur, épaisseur, pointillés) et libellés de condition. La zone est ensuite supprimée.
2. `pptDiagramXml(model, zone)` convertit ce modèle en DrawingML : `p:sp` / `p:grpSp` pour les
   formes, `p:cxnSp` avec `stCxn` / `endCxn` (points de connexion haut / gauche / bas / droite)
   pour les flèches ; les coudes sont exprimés par `bentConnector2…5` et leurs ajustements.
3. `exportTemplatePpt(items)` insère ce XML dans chaque copie de la slide 2 du template.

`exportPpt()` (JML) et `arExportPpt()` (Access Request) se contentent de fournir la liste
titre + modèle de chaque slide.

### Import PowerPoint

Le bouton **Import PowerPoint** (à côté de *Export as PPT*, dans JML Workflow et dans Access Request,
Approval & Escalation) lit un fichier `.pptx` directement dans le navigateur (JSZip + DOMParser, sans
conversion en image) et reconstruit des workflows **natifs et entièrement modifiables**.

- **Métadonnées d'export** : chaque slide exportée embarque une *tags part* PowerPoint
  (`ppt/tags/tagN.xml`, tag `IGA_TOOLS_WORKFLOW`, référencée par `p:custDataLst` de la slide). Elle
  contient l'outil, la page / le processus d'origine, l'état complet du workflow (ids, types, noms,
  doers, solutions / applications, connexions, conditions), les doers / applications personnalisés
  utilisés et la **correspondance forme PowerPoint → élément** (id de forme → type, nœud / flèche /
  libellé, *creation id*) avec la position de chaque bloc. Ce mécanisme est standard : PowerPoint
  conserve les tags à l'enregistrement.
- **Identité des formes** : chaque forme exportée (carte, bandeau, flèche, libellé) porte un
  `a16:creationId` unique. PowerPoint le garde à l'enregistrement et en donne un nouveau à une forme
  copiée-collée. L'id de forme seul ne suffit pas : PowerPoint redonne l'id d'une forme supprimée à la
  forme suivante créée ou collée (ex. après suppression d'une flèche et de son libellé, la copie d'une
  carte reprenait l'id du libellé et était prise pour lui : l'action et ses flèches étaient perdues).
  Une forme n'est donc rattachée à un élément exporté que si son *creation id* correspond ; pour les
  fichiers exportés avant cette version, l'id doit aussi correspondre au **type** de forme (flèche,
  carte avec texte, libellé, bandeau). Deux formes qui revendiquent le même élément (copie) : la
  meilleure correspondance le garde, l'autre devient un **nouvel élément** avec son propre id, même
  avec un nom identique (deux « etape 3 » restent deux actions). Les formes du modèle (numérotées
  sous 1000) sont ignorées, sauf une forme qui fait clairement partie du workflow : reliée à une
  flèche, nommée comme une forme exportée ou avec des lignes *Doer* / *Application*. PowerPoint
  peut en effet donner un petit numéro à une forme copiée quand les formes du modèle ont été
  supprimées.
- **Les modifications faites dans PowerPoint priment sur les métadonnées** : positions déplacées,
  textes modifiés (nom, doer, application / solution, description, libellé de condition), flèches
  reconnectées, ajoutées, supprimées ou recolorées, blocs dupliqués ou supprimés. Les métadonnées
  servent seulement à retrouver les ids et ce que la slide ne montre pas.
- **Sans métadonnées** (diagramme dessiné à la main, fichier ré-enregistré par un autre logiciel) :
  reconnaissance à partir des formes (Start / END / Trigger, actions et leurs lignes *Doer* /
  *Application*, AND / OR / WHILE / TRIGGER), des connecteurs (formes reliées, sens donné par la pointe
  de flèche) et des libellés ou couleurs de flèche (transition Manual / Automatic, condition
  Approved / Rejected / No response / personnalisée).
- **Nouvelles formes** : une forme avec texte devient une action (nom = première ligne ou ligne
  `Action Name : …`, lignes `Doer : …` et `Application : …`), à sa position PowerPoint. Les flèches
  peuvent former des branches et des convergences (plusieurs flèches entrantes / sortantes).
- **Flèches** : reliées d'abord par les connexions PowerPoint (`a:stCxn` / `a:endCxn`, y compris
  vers le bandeau d'une carte copiée). Une extrémité non reliée est rattachée à l'étape dont le bord
  est proche ; la flèche est alors signalée « à vérifier ». Si deux étapes sont aussi proches,
  elle n'est pas importée et est signalée.
- **Rien n'est inventé** : une flèche non reliée aux deux bouts, un sens ambigu, une application
  ambiguë, un texte non reconnu ou une connexion interdite par les règles de l'outil ne sont pas
  importés ; ils sont listés comme « éléments non importés ou à vérifier ». Un Start / END / Trigger
  manquant est rajouté (comme dans un workflow vierge). Un doer ou une application absents de la
  bibliothèque sont **signalés** dans l'aperçu avec une liste : les ajouter à la bibliothèque (choix
  par défaut) ou les associer à un élément existant (une correspondance probable, ex. « AD » →
  « Active Directory » ou « automatique » → « Automatic operation », est proposée en tête avec *(suggested)*, jamais choisie automatiquement).
- Une forme ou une flèche supprimée dans PowerPoint n'est **jamais recréée** depuis les métadonnées.
- **Prévisualisation** avant tout changement : une ligne par slide reconnue (aperçu, origine
  *Exported from IGA Tools* / *Modified in PowerPoint* / *Recognised from the shapes*, nombre
  d'étapes et de flèches avec le détail nouvelles / modifiées / supprimées, branches et
  convergences, associations à choisir, avertissements et modifications détectées), case à cocher et **cible**
  (JML : nouveau processus ou remplacement d'un processus, proposé d'après l'id ou le nom
  d'origine ; Access Request : page Access Request / Approval / Escalation). Une slide de l'autre
  outil est signalée et non importée. **Confirm import** / **Cancel** : rien n'est écrit avant la
  confirmation, et remplacer un workflow non vide demande une seconde **confirmation**.
- Code : sections *12d. IMPORT POWERPOINT* (lecture et rapprochement, communs aux deux outils, avec
  les spécificités de chacun) et *12e* (bouton et fenêtre de prévisualisation) de `index.html`.

Pour changer de template, remplacez `assets/ppt-template.pptx` (même structure : 3 slides, titre
dans un espace réservé « Titre » sur la slide 2) puis régénérez `vendor/ppt-template.js` :

```bash
python3 -c "import base64;open('vendor/ppt-template.js','w').write('window.IGA_PPT_TEMPLATE = \"'+base64.b64encode(open('assets/ppt-template.pptx','rb').read()).decode()+'\";\n')"
```

> **Après une modification de `config.js`**, changez la version `?v=…` de la
> balise `<script>` en bas de `index.html` (par exemple la date du jour). Sinon, les navigateurs
> peuvent continuer à utiliser l'ancienne version gardée en cache.

### Commentaires des étapes (JML Workflow, Access Request)

- **Dans l'éditeur** : au survol d'une étape (Start / Trigger, END, action, connecteur), l'icône
  **bulle** s'ajoute à côté de *Modifier* et *Supprimer*. Elle ouvre une fenêtre commune aux deux outils
  (`openCommentDialog`) : nom de l'étape, champ de texte (2 000 caractères), *Enregistrer*, *Annuler*
  et *Delete comment* si un commentaire existe. Une étape commentée porte un petit badge violet en haut
  à gauche (cliquable), et un point sur l'icône bulle. Badge et outils sont superposés à l'étape :
  taille, position et flèches sont inchangées.
- **Données** : le commentaire est une propriété de l'étape (`node.comment`), enregistrée avec le
  workflow (`saveState`), conservée quand l'étape est déplacée. Les anciens workflows sans commentaire
  fonctionnent sans changement.
- **Export PowerPoint** : chaque commentaire devient un **commentaire natif PowerPoint** (« modern
  comments », PowerPoint pour Microsoft 365 / 2021 et plus récent) ancré sur la forme de l'étape :
  sélectionner la forme, ouvrir le volet *Commentaires* pour le lire, le modifier, y répondre ou le
  supprimer. Fichiers : `ppt/comments/modernComment_*.xml` (un par diapositive commentée),
  `ppt/authors.xml` (auteur « IGA Tools ») ; la forme reçoit un identifiant `a16:creationId`. Le dessin
  du workflow est strictement identique (aucun texte ajouté). Le commentaire est aussi enregistré dans
  les métadonnées de la diapositive.
- **Import PowerPoint** : les commentaires natifs sont lus et rattachés à l'étape de leur forme (par
  l'identifiant de forme, ou à défaut par `creationId`). Ils sont prioritaires sur les métadonnées : un
  commentaire modifié, ajouté, supprimé ou complété par une réponse dans PowerPoint est pris en compte et
  signalé dans l'aperçu. Les métadonnées ne servent que si le fichier ne contient plus aucune trace des
  commentaires modernes (ni commentaires, ni auteurs : fichier réenregistré par une application qui ne les
  gère pas, comme LibreOffice).
- **Limites** : les commentaires créés avec une ancienne version de PowerPoint (2019 et antérieures,
  « commentaires classiques », positionnés sur la diapositive et non sur une forme) ne sont pas importés
  (un avertissement l'indique) ; un commentaire posé sur une flèche ou une étiquette est ignoré avec un
  avertissement. Plusieurs commentaires sur une même forme sont réunis, séparés par une ligne vide.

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
  (fenêtre d'explications), **Import PowerPoint** (voir « Import PowerPoint ») et **Export as PPT**.
- **Export as PPT** : télécharge `JML-Workflows.pptx`, construit sur le template PowerPoint
  (slide de couverture, **une slide par processus** dans l'ordre des onglets, y compris les
  processus non affichés et les workflows vides, puis slide de fin).
  - Chaque slide de processus est une copie de la slide 2 du template dont le titre est le nom du
    processus (*Untitled Workflow* si le nom est vide).
  - Le workflow complet y figure sous forme d'**objets PowerPoint modifiables** (voir
    « Export PowerPoint modifiable »), réduit proportionnellement et centré sous le titre : Start /
    END, actions avec doers, applications et solutions, connecteurs et leurs descriptions, flèches
    (connecteurs accrochés aux formes) et libellés de transition. Les outils d'édition (crayons,
    poubelles, « + », points de connexion) en sont exclus.
  - Chaque workflow est dessiné à partir de son état enregistré, dans une zone temporaire invisible
    qui réutilise les composants du canevas, puis supprimée : le processus affiché ne change pas.
  - Pendant l'export, le bouton est désactivé et affiche *Exporting...* ; en cas d'erreur, un
    message s'affiche et aucun workflow n'est modifié.
- **Espace de travail adaptatif** : les étapes ne se superposent jamais. Après l'ajout d'une action
  (bouton « + », flèche relâchée dans le vide, application glissée depuis le panneau) ou d'un
  connecteur, et après le déplacement d'une étape à la souris, l'espace s'adapte automatiquement :
  - une étape posée sur ou juste sous une étape au-dessus d'elle (toujours *Start*) se place juste en
    dessous, avec la place du bouton « + » ;
  - une étape posée sur une flèche entre deux autres étapes se décale à côté de la flèche ;
  - les étapes en dessous (toujours *END*) descendent, avec tout ce qui se trouve sous elles, pour
    garder l'ordre du workflow ; une nouvelle étape reste toujours au-dessus de *END* ;
  - une nouvelle action ne doit faire passer aucune flèche sur une autre étape : sinon, elle prend la
    place libre la plus proche (même rangée, puis rangées suivantes).
  Les flèches suivent les étapes déplacées ; aucune connexion n'est créée ni supprimée. La feuille de
  travail s'agrandit avec le workflow. Les positions sont enregistrées (rechargement, export
  PowerPoint) et le comportement est le même dans tous les processus (Joiner, Mover, Leaver…).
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
  - **Glisser-déposer d'une application** : une application du panneau (y compris *SIRH*, *IGA tool*,
    *Active Directory* et leurs instances ×2) peut être glissée dans l'espace de travail, comme un
    connecteur (aperçu qui suit le pointeur, zone de dépôt surlignée, *Release to create an action here*).
    Au relâchement, le formulaire *Add an action* s'ouvre avec l'application (et sa solution choisie)
    présélectionnée, toujours modifiable ; il reste à saisir *Action name* et *Doer*. L'action est créée
    à l'endroit du dépôt seulement à la validation (*Cancel* n'ajoute rien), avec les mêmes
    caractéristiques qu'une action créée par « + », et **sans aucune flèche** : on la relie ensuite avec
    le système de flèches habituel. Un simple clic sur *SIRH* / *IGA tool* / *Active Directory* ouvre
    toujours la liste des solutions ; les boutons ×2 et poubelle ne déclenchent pas de glisser ;
  - **×2** (au survol de *SIRH*, *IGA tool* et *Active Directory*) : crée une nouvelle instance
    indépendante de la même application (identifiant unique, solution choisie séparément ; la même
    solution peut être choisie plusieurs fois). Utilisable sans limite. Dans le formulaire d'action, les
    instances sont distinguées par leur solution (et un numéro si elles sont identiques) ;
  - **Poubelle** (au survol d'un doer ou d'une application ajoutés par l'utilisateur, y compris une
    instance créée par ×2) : après confirmation (*Delete Doer?* / *Delete Application?*), l'élément est
    retiré de la bibliothèque, ainsi que, dans tous les processus, les actions qui l'utilisent et leurs
    flèches. Les doers et applications standards n'ont pas de poubelle ;
  - **Connectors** : **AND**, **OR**, **WHILE**, **TRIGGER**. Ils se glissent dans le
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
| 15b. Access Request, Approval & Escalation | Trois processus sur le canevas du JML Workflow (voir §6). |
| 15. Entitlement Modeling | Outil de modélisation Roles → Applications → Entitlements (voir §5). |
| 16–17. Workspace / Boot | Hauteur de la zone de travail, démarrage. |

### Modèle de données

```js
// localStorage['igaTools.jml.processes.v1'] : liste des processus, dans l'ordre des onglets
[ { id: 'p…', name: 'Arrival Process' }, { id: 'p…', name: 'Departure Process' } ]

// localStorage['igaTools.jml.process.<id>.v1'] : workflow d'un processus
{
  version: 2,
  nodes: {
    start: { type: 'start', x, y, comment? },
    a1:    { type: 'action', x, y, name, doer, app, comment? },
    a2:    { type: 'and' | 'or' | 'while' | 'trigger', x, y, description, comment? },   // connecteur
    end:   { type: 'end', x, y, comment? }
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
  d'actions), contrôles de zoom compris, sans défilement de la page.
  Elle se recalcule quand la fenêtre change de taille ou qu'un message apparaît (`fitWorkspace()`).
  En dessous d'environ 380 px disponibles (petits écrans, téléphone), une hauteur minimale est gardée et
  la page défile.
- **Ajustement du contenu à l'ouverture :** le workflow est zoomé pour tenir dans la zone (au
  minimum 40 %). Le tableau d'Entitlement Modeling n'est pas zoomé : il défile s'il est plus haut. *Focus* montre tout le contenu ; dès que l'on zoome ou déplace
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

### Design system de l'interface

- **Jetons CSS** (`:root` dans `index.html`) : couleur principale `--primary` (#4F1FC4) et ses
  nuances `--primary-50…800`, texte `--ink` / `--muted`, bordures `--line`, fond `--bg`, ombres
  `--shadow-sm/md`, anneau de focus `--focus`, hauteur des contrôles `--ctl-h` (36 px), durées
  `--t-fast` / `--t` (150–200 ms). Toute l'interface s'appuie sur ces variables.
- **Les exports gardent leur rendu d'origine :** l'export PowerPoint lit les styles calculés des blocs
  rendus hors écran (`.export-stage`) et l'export Entitlement Modeling capture `.em-board--export`.
  Ces deux conteneurs réappliquent les anciennes valeurs des jetons, et les nouveaux styles des blocs
  du canevas sont limités à `.canvas` / `#em-board` : les fichiers PowerPoint produits sont identiques.
- **Barre d'actions groupée** (`toolbarHTML`, `tbButton`, `exportButtonHTML`) : *Navigation* (retour),
  *Actions du workflow* (Reset, How it works, Tidy up), *Fichier* (Import, **Export as PPT** mis en
  avant). Une *container query* passe les boutons secondaires en icônes seules (avec infobulle et
  `aria-label`) quand la barre est étroite, sans retour à la ligne.
- **Panneau latéral repliable** (`panelSection`, `toggleSection`, `togglePanel`) : chaque section
  (Doers, Applications, Connecteurs, Transitions) se replie ; le panneau entier peut être masqué
  (bouton « Hide », puis rail vertical pour le rouvrir) pour agrandir le canevas. Ces préférences
  sont enregistrées dans `localStorage['igaTools.ui.v1']` (`{ hidden, closed }`) et n'affectent pas
  les données des workflows.

## 5. Entitlement Modeling

Outil de modélisation libre (ce n'est plus un exercice : pas de secteur, pas de Part 1 / Part 2, pas
de correction ni de minimum d'éléments). *Start Process* ouvre directement l'espace de travail
(`#/entitlement-modeling/<id de la page>` ; l'ancienne adresse `#/exercise-2` y redirige).

### Bandeau et barre d'actions
- **Bandeau violet** (identique au JML Workflow) : à gauche, le nom du modèle (champ modifiable,
  enregistré à la saisie ; vide = `Untitled model`) ; à droite, un onglet par page, le bouton **+**
  pour ajouter une page (nouveau modèle vierge) et la corbeille d'un onglet pour supprimer une page
  (avec confirmation).
- **Barre d'actions** : *Back to home*, *Tidy up*, puis *Reset Workflow* (vide la page affichée,
  après confirmation), *How It Works*, *Import Excel*, *Export Excel* et *Export as PPT* (template
  PowerPoint : une copie de la slide 2 par page, titre = nom de la page, fichier `Entitlement-Models.pptx`).

### Tableau
- Trois colonnes de même largeur sur toute la largeur de l'écran, couleurs d'origine :
  **Roles** (blanche), **Applications** (violette), **Entitlements** (grise).
- **+ Add a Role / + Add an Application / + Add an Entitlement** : le nouvel élément s'ajoute en bas
  de la liste, juste au-dessus du bouton ; un élément par ligne, sans limite. Au survol d'un élément :
  crayon (renommer) et corbeille (supprimer, ses relations sont supprimées aussi).
- **Réorganiser** : glisser un élément vers le haut ou le bas de sa colonne (jamais vers une autre
  colonne). Les autres éléments s'écartent pendant le déplacement et les flèches suivent l'élément.
  Au clavier : <kbd>Alt</kbd> + <kbd>↑</kbd>/<kbd>↓</kbd>.
- **Relations** : tirer le rond à droite d'un rôle vers une application, ou d'une application vers
  un entitlement (ou cliquer un élément puis un élément surligné en vert). Sens : *Role → Application
  → Entitlement* ; pas de lien direct Role → Entitlement. Relations multiples sans limite (un rôle
  vers plusieurs applications, une application vers plusieurs entitlements, plusieurs rôles vers la
  même application). Supprimer une relation : survoler le milieu de la flèche (ou sélectionner un
  de ses éléments) puis cliquer sur la croix rouge.
- **Tidy up** réordonne les éléments de chaque colonne pour limiter les croisements de flèches, sans
  modifier les relations.
- Toutes les actions sont disponibles à tout moment, dans n'importe quel ordre.
- Clavier sur un élément : <kbd>Entrée</kbd> sélectionner / relier, <kbd>F2</kbd> renommer,
  <kbd>Suppr</kbd> supprimer, <kbd>Échap</kbd> annuler la sélection.

### Import / export Excel (matrice d'habilitations)

Code : section *15a-bis* de `index.html` (`emBuildXlsx`, `xlReadWorkbook`, `emxReadTable`,
`emxBuildModel`, `emxPreview`, `emxApply`). Les fichiers `.xlsx` sont écrits et lus dans le navigateur
avec JSZip, déjà fourni par `vendor/pptxgen.bundle.js` : aucune dépendance ajoutée. La matrice est
construite à partir des données du modèle, pas d'une capture de l'écran.

- **Export Excel** (page affichée, fichier `<nom de la page> - Entitlement matrix.xlsx`) :
  - feuille **Matrix** : titre, puis **une ligne par rôle** (colonne A *Role*, tous les rôles de la
    page, même sans habilitation) ; ligne 4 les **applications**, ligne 5 leurs **habilitations** (une
    colonne par habilitation, regroupées sous leur application : cellule fusionnée et une couleur par
    application) ; **X** centré quand le rôle a l'habilitation. Une colonne sans habilitation garde une
    application qui n'en a pas ; le groupe *(No application)* garde les habilitations reliées à aucune
    application. Volets figés (colonne des rôles et deux lignes d'en-tête), filtres sur la ligne des
    habilitations, bordures discrètes, largeurs adaptées ; les X (y compris ceux ajoutés ensuite) sont
    mis en forme automatiquement et une liste « X » est proposée dans les cellules ;
  - feuille **How to use** : mode d'emploi ;
  - feuille masquée **_iga** : le modèle en JSON (identifiants, ordre, habilitations partagées). Elle
    sert seulement à restaurer exactement le modèle si la matrice n'a pas été modifiée, et à garder
    l'ordre des habilitations. La matrice visible fait toujours foi.
- **Correspondance avec le modèle** : un rôle relié à une application reçoit toutes ses habilitations.
  À l'import, les habilitations d'une application sont regroupées selon les rôles qui les ont, et chaque
  groupe devient un bloc application distinct (même nom). Exemple : SAP *Read* (Role A, Role B) et SAP
  *Admin* (Role B) donnent deux blocs « SAP ». Chaque X est donc restitué exactement, sans droit ajouté.
- **Import Excel** : lit la première feuille qui contient une matrice (fichier exporté ou externe) :
  - disposition actuelle (en-tête cherché dans les 30 premières lignes) : une cellule *Role* (ou
    *Roles*, *Profil*, *Business role*…) suivie, sur la même ligne, des applications ; la ligne
    suivante porte les habilitations ; puis un rôle par ligne. Une colonne dont la cellule application
    est vide appartient à l'application de la colonne de gauche (ex. une habilitation ajoutée à la fin
    d'un groupe) ; *(No application)* = habilitation reliée à aucune application. Deux applications
    peuvent avoir des habilitations de même nom (chaque colonne appartient à son application) ;
  - **anciens fichiers** toujours acceptés : en-tête *Application | Entitlement | un rôle par colonne*
    (ou *Applications*, *App*, *System*, *Habilitation*, *Permission*, *Droit*…), en-tête sur deux
    lignes (« Roles » au-dessus des noms de rôles) et liste *Role | Application | Entitlement* ;
  - cellules fusionnées (application écrite une fois au-dessus de ses habilitations, ou pour plusieurs
    lignes dans l'ancien format) prises en compte ;
  - seuls les **X** (majuscule ou minuscule) attribuent une habilitation ; une autre valeur est signalée
    et n'attribue rien ; une colonne sans X mais avec du texte (ex. *Description*) est ignorée ;
  - doublons signalés : habilitations répétées et rôles en double fusionnés ; X sur une habilitation sans
    application ignorés et signalés ;
  - fichier vide, colonne manquante, structure non reconnue, fichier non `.xlsx` ou `.xls` : message
    explicatif, rien n'est importé ;
  - **aperçu** avant import : nombre de rôles, d'applications, d'habilitations et de liens, problèmes
    et remarques, matrice telle qu'elle sera importée. Destination : la page affichée si elle est vide,
    sinon une **nouvelle page** (par défaut) ou le **remplacement** de la page affichée, après une
    seconde confirmation. Le modèle existant n'est jamais écrasé sans confirmation.

### Enregistrement
- Liste des pages : `igaTools.em.models.v1` ; contenu d'une page :
  `igaTools.em.model.<id>.v1` (`items`, ordre de chaque colonne `cols`, relations `rels`).
- Réglages dans `config.js` → `entitlementModeling` (`title`, `defaultModelName`).

## 6. Access Request, Approval & Escalation

Outil de modélisation libre, accessible depuis la page d'accueil (*Start Process* ouvre directement
`#/access-request/access-request`, sans écran intermédiaire).

### Pages et bandeau
- Trois processus, une page chacun : **Access Request**, **Approval**, **Escalation** (onglets du
  bandeau violet, page affichée rappelée dans la barre d'actions). Chaque page a son propre workflow.
- Le bandeau reprend celui du JML Workflow ; le nom de la modélisation (champ modifiable) est commun
  aux trois pages.
- Barre d'actions : *Back to home*, *Reset Workflow* (réinitialise uniquement la page affichée,
  après confirmation), *How It Works*, *Import PowerPoint* (voir « Import PowerPoint »), *Export as PPT* (template PowerPoint : une copie de la slide 2
  par processus, titre = Access Request / Approval / Escalation, fichier
  `Access-Request-Approval-Escalation.pptx` ; trigger, actions, flèches colorées et libellés de
  condition y sont des formes et connecteurs PowerPoint modifiables).

### Construction (même canevas que le JML Workflow)
- Chaque processus commence par un **Trigger** (bloc violet, en haut), décrit librement (crayon ou
  <kbd>Entrée</kbd>). Valeurs initiales : *User needs access to an application*, *An access request
  requires approval*, *An approval request has not been processed within the expected timeframe*.
- **+ Add an Action** (sous le Trigger et sous toute carte sans suite) ou le **+** sous une carte :
  choix d'une condition facultative pour la flèche, puis formulaire *Action* (obligatoire),
  *Performed by* et *Solution* (texte libre). La carte affiche l'action en titre, *Performed by* et
  *Solution* en secondaire.
- Les cartes se déplacent librement (les flèches suivent), au clavier avec les flèches.
- **Flèches** : tirer le + d'une carte vers une autre carte (ou dans le vide pour créer une action à
  cet endroit). Entrées et sorties multiples, branches et boucles autorisées (pas de flèche vers le
  Trigger, pas de doublon). On peut déplacer l'extrémité d'une flèche vers une autre carte.
- **Conditions** (facultatives) : *Approved* (vert), *Rejected* (rouge), *No Response* avec délai
  facultatif, p. ex. « No Response after 48h » (orange, pointillé), *Custom Condition* (texte
  libre). Le libellé s'affiche sur la flèche, juste au-dessus de la
  carte cible ; cliquer dessus (ou sur le petit + d'une flèche sans condition) pour la modifier,
  changer la carte cible ou supprimer la flèche.
- **Tidy up** range le workflow de haut en bas, branche par branche, sans modifier les actions, les
  flèches ni les conditions.

### Enregistrement
- Nom de la modélisation : `igaTools.ar.meta.v1` ; chaque page : `igaTools.ar.page.<page>.v1`.
- Réglages dans `config.js` → `accessRequest` (`title`, `defaultModelName`).

