# Éditions Hélium — Site web

Site statique (HTML/CSS/JS), bilingue Français / Arabe (bouton « ع / FR »).
Aucun serveur ni installation nécessaire : les fichiers s'ouvrent dans un navigateur.

---

## Aperçu du site (en local)

Depuis ce dossier, lancer :

    python3 -m http.server 8000

Puis ouvrir dans le navigateur : http://localhost:8000

---

## Structure des fichiers

    site-helium/
    ├── index.html              → Accueil
    ├── maison.html             → La maison (projet éditorial, équipe)
    ├── ouvrages.html           → Les 21 livres édités
    ├── a-paraitre.html         → Prochains titres
    ├── auteurs.html            → Auteurs + artistes plasticiens (avec portraits)
    ├── hommage.html            → Hommage à nos auteurs et artistes (ajouté le 06/09/2026)
    ├── arts-video.html          → Les Arts Vidéo — productions de la maison (ajouté le 06/09/2026)
    ├── workshop.html            → Workshop — ateliers de pratiques de l'art (ajouté le 06/09/2026)
    ├── publier.html            → Publier (soumission de manuscrits)
    ├── rencontres.html         → Rencontres, signatures (avec lieux)
    ├── evenements.html         → Salons et manifestations (avec lieux)
    ├── galerie.html            → Œuvres des artistes (filtres par artiste)
    ├── points-de-vente.html    → Librairies partenaires
    ├── contact.html            → Coordonnées + formulaire (envoi par e-mail)
    ├── css/style.css           → Design complet (couleurs, grilles, responsive)
    ├── js/i18n.js              → TOUS les textes, en français et en arabe
    ├── js/main.js              → Langue FR/AR, menu mobile, filtres galerie
    ├── robots.txt              → Indexation (à adapter au domaine réel)
    ├── sitemap.xml             → 13 URL (domaine provisoire à remplacer)
    └── images/                 → Toutes les images du site
        ├── logo.png
        ├── couvertures/        → Couvertures des livres
        ├── portraits/          → Portraits des auteurs et artistes (fichiers nommés)
        ├── galerie/            → Œuvres par artiste (kheloufi, gues, sergoua, mehdi)
        ├── rencontres/         → Photos de dédicaces et ateliers
        └── evenements/         → Photos de salons et expositions

---

## Comment alimenter le site

### 1. Changer un texte

- **Version française** : plutôt dans `js/i18n.js`, trouver la clé correspondante
  (ex. `"diwan.desc"`) et modifier la valeur `fr`.
- **Version arabe** : même clé, modifier la valeur `ar`.
- Le texte du fichier `.html` est la version affichée par défaut ; dès qu'un
  élément porte un attribut `data-t="clé"`, le visiteur voit le texte FR ou AR
  selon sa langue. Il suffit donc de modifier `js/i18n.js`.

Exemple :

    "diwan.desc": {
      fr: "Ouvrage qui montre comment le maître spirituel des soufis…",
      ar: "كتاب يُظهر كيف ترجم المعلم الروحيّ للصوفيّة…"
    }

### 2. Ajouter un livre

1. Préparer une couverture dans `images/couvertures/` (format vertical, ~800 px,
   qualité 80, JPG).
2. Copier un bloc `<article class="carte-livre">…</article>` dans `ouvrages.html`
   et adapter : image, titre, auteur, artiste, description.
3. Pour le texte des livres, utiliser les clés existantes ou en créer de
   nouvelles dans `js/i18n.js`, puis poser l'attribut `data-t` sur les éléments.

### 3. Ajouter / remplacer une photo

Remplacer le fichier dans son dossier en **gardant exactement le même nom**
(ex. `images/couvertures/diwan.jpg`) : la page est mise à jour automatiquement.

Pour une **nouvelle** photo, la déposer dans le bon dossier puis y faire
référence dans le `.html` avec `src="images/…"`.

### 4. Ajouter un portrait

Déposer l'image dans `images/portraits/` puis copier le bloc suivant dans
`auteurs.html` en adaptant le nom du fichier et la personne :

    <article class="carte-auteur">
      <div class="photo"><img src="images/portraits/portrait-N.jpg" alt="Nom" loading="lazy"></div>
      <div class="info">
        <h3>Nom Prénom</h3>
        <div class="role">Auteur · …</div>
        <p data-t="author.exemple">Biographie courte.</p>
      </div>
    </article>

(Pour l'arabe, ajouter la clé `author.exemple` dans `js/i18n.js`.)

### 5. Ajouter une œuvre à la galerie

1. Déposer l'image dans `images/galerie/<artiste>/` (ex. `images/galerie/gues/`).
2. Dans `galerie.html`, recopier la ligne :

       <figure data-artiste="gues"><img src="images/galerie/gues/25.jpg" alt="Gues" loading="lazy"><figcaption>Gues</figcaption></figure>

   en adaptant le numéro, le dossier `data-artiste` et l'artiste.

### 6. Modifier les coordonnées

Page actuelle (conforme à la « fiche technique livre 2026 ») :

- Éditeur : Meziani Mohamed Walid
- Gérant : Meziani Omar
- Adresse : 58, rue Omar Benaissa — Bab-El-Oued, Alger
- Téléphone : +213 699 00 55 36
- WhatsApp : +213 553 09 67 77
- E-mail : editionshelium@gmail.com · mezianio@gmail.com
- Facebook : https://www.facebook.com/mezianio/ (pied de page de chaque page)
- Signature maison : « Éditions Hélium — Alger »

Ces coordonnées sont répétées dans le pied de page de **chaque** page et sur
`contact.html`. Pour un changement, modifier partout, ou demander à l'assistant.

---

## Conseils

- **Toujours** garder des fichiers d'image légers (largeur max ~1000 px, JPG
  qualité ~80) pour un site rapide.
- Après modification d'un `.html`, vérifier avec « rafraîchir » (Cmd+R) la page
  dans le navigateur.
- Pour mettre en ligne, il suffit d'envoyer le dossier `site-helium/` chez un
  hébergeur (Netlify, Vercel, GitHub Pages, o2switch, etc.) — aucune base de
  données n'est nécessaire.
- Le formulaire de contact ouvre l'application de messagerie du visiteur
  (envoi vers editionshelium@gmail.com).

---

## États à vérifier (à confirmer par la maison)

- **Dates des rencontres / événements** à renseigner (les cartes affichent pour
  l'instant une étiquette de type « Rencontre — dédicace » sans date).
- **Domaine réel du site** : remplacer `https://www.editionshelium.com`
  (placeholder) dans `sitemap.xml` et `robots.txt`.
- **Cantillana (Espagne)** : voyage culturel du Dr Sari-Ali Hikmet pour la
  plaque Sidi Boumediene — légende confirmée par la maison.
- **MAMO / MAMA** : la dédicace du MAMO concerne « À l'encre tatouée » de
  Daouadji Dalila Hassain avec Sergoua Karim.
- **Clés Zoubir** : couverture téléchargée depuis `hellalzoubir.com`
  (`dictee-picturale.jpg`) ; « La dictée picturale » (ISBN 979-8707452185) est
  édité via Amazon (lien de vente présent). « La greffe, la dictée et le legs
  pictural empoisonné » a été **supprimé du catalogue** (décision maison,
  05/09/2026).
- **Portraits** : fichiers nommés (`sari ali hikmet.jpg`, `badaoui
  mohamed.jpg`, …) — correspondance fiable par les noms. « Cherif Medjeber » et
  « Kheloufi » ont été reprises de leurs fichiers sources (200×200 et 700×542).
- **Nouvelles parutions Facebook** (page `mezianio`) : ajoutées au catalogue —
  « Le cinéma algérien en 44 leçons » (Ahmed Bedjaoui, ISBN 978-9931-720-08-9),
  « Diwan Cheikh Sidi Benyelles — 1001 Leyla » (trad. Dr Sari-Ali Hikmet,
  ISBN 978-9931-720-05-8, nov. 2023), « L'habillement masculin en Algérie »
  (Mohamed Labidi, première collection « Devoir de mémoire », ISBN 978-9931-720-11-9),
  « Les 1001 jours de Konya » (Dr Sari-Ali Hikmet, première collection
  « Récits de voyages », ISBN 978-9931-720-00-3) et « Expressions patriotiques »
  (Bernaoui Abdelkader, vente-dédicace au Palais des Raïs — Bastion 23).
- **Catalogue « fiche technique livre 2026 »** (13 fiches, source : le .docx
  remis par la maison) : ISBN + format + pages + prix ajoutés sur chaque carte ;
  3 ouvrages du catalogue absents du site ajoutés — « Les Arts Contemporains
  Algériens » (Jaoudet Gassouma, ISBN 978-9931-720-04-1), « Ombre et Lumière »
  (Sihem Benayache, ISBN 978-9931-720-12-6), « Un paysan contrarié » (Omar
  Hallouche, ISBN 978-9931-720-13-3) — avec les nouveaux auteurs
  (Gassouma, Benayache, Hallouche) et l'artiste Skender Mohamed (Benyelles).
  Coordonnées mises à jour (adresse Bab-El-Oued, tél. +213 699 00 55 36,
  mezianio@gmail.com).
- **Couvertures** : les visuels fournis par la maison remplacent désormais les
  placeholders — couv. réelles pour « Les Arts Contemporains Algériens »
  (`arts contemporains.png`), « Expressions patriotiques »
  (`expressions patriotiques.jpg`) et les deux éditions du Benyelles — la carte
  française utilise `diwan benyelles fr.jpg`, la carte arabe
  `couverture diwan benyelles arabe.jpg` (visuel haute résolution fourni par la
  maison). Couvertures du Cinéma, de l'Habillement, de Konya, d'« Ombre et
  Lumière » et d'« Un paysan contrarié » extraites du .docx.
- **5 ouvrages ajoutés le 05/09/2026** (couvertures déposées par la maison) :
  « Au fil des jours changeants », « L'Alchimie des cœurs — Conte soufi »
  (Daouadji Dalila Hassain, accompagnement graphique de Gues), « La Casbah
  d'Alger, simplement » (Nadir Benmatti · Zine-Eddine Seffadj), « Rigueurs du
  temps » (Abdelkader Bernaoui) et « Une femme d'affaires » (Amar Zentar).
  Auteurs ajoutés (portraits provisoires `amar zentar.jpg`, `nadir benmatti.jpg`,
  `zine-eddine seffadj.jpg`). Résumés et genres restent à confirmer par la maison.
  **« La Casbah d'Alger, simplement » et « L'Alchimie des cœurs — Conte soufi »
  sont placés sur la page « À paraître »** (`a-paraitre.html`, tag « À paraître »).
- **Portraits auteurs** : tous remplacés par les photos fournies (Bedjaoui,
  Labidi, Bernaoui, Gassouma, Benayache, Hallouche, Skender). Mises à jour du
  06/09/2026 : `Nariman-Zehor Sadouni.jpg`, `Ahmed Bedjaoui.jpg`,
  `Jaoudet Gassouma.jpg`, `Amar ZENTAR.jpg`, `nadir benmati.jpg`,
  `labidi mohamed.png` (les anciens fichiers ont été retirés).
- **Logo & slogan (06/09/2026)** : `images/logo.png` remplacé par le visuel
  fourni (`pour le site.jpg`, 569×569) ; la tagline du bandeau passe à
  « LIRE AUTREMENT » (FR/AR). L'ancien lockup texte « Hélium / ÉDITIONS » et
  le slogan « le sacré et le profane » restent présents dans le contenu
  (accueil, pieds de page).
- **Menu (06/09/2026)** : ordre et libellés redéfinis — Accueil (retiré, le
  logo ramène à l'accueil), La maison, Ouvrages édités, À paraître, Auteurs,
  Galerie, Rencontres, signatures, Évènements ▾ (sous-menu **Workshops** →
  nouvelle page `workshops`), Hommage, Arts vidéo, Publier, Librairies
  (ex-Points de vente), Contact. Le sous-menu « Évènements ▾ Workshops » est
  déroulant au survol sur grand écran et déplié dans le menu mobile. Hero de
  l'accueil sur deux lignes : « Le sacré et le profane » / « un artiste et un
  auteur en synergie ».
- **Médias intégrés le 06/09/2026** : page Arts vidéo alimentée (3 vidéos :
  hommage Yahiaoui Kamel, poème, Visions parallèles) ; page Évènements (cartes
  Boujima 2021, FIBDA 2025 et Workshops vidéo art ESBA-MAMA avec 2 photos) ;
  page Hommage (galerie « Pr Sari Ali Hikmer » — 18 photos sous
  `images/hommage/Pr Sari Ali Hikmer/`) ; page Rencontres (galerie de 14 photos
  + 3 vidéos de conférences/dédicaces, dossier `images/rencontres/`).
- **ISBN Baba Salem** : illisible dans le .docx (« 3-50-361-9931-978 ») — à
  confirmer par la maison.
- **Hors catalogue 2026** : « La dictée picturale » et « Expressions
  patriotiques » n'apparaissent pas dans la fiche technique 2026 (le premier
  est publié via Amazon, le second fut présenté lors d'une vente-dédicace
  organisée par la maison) — à confirmer qu'ils restent au catalogue.
- **4 photos de groupe inutilisées** dans `images/portraits/` (`portrait-7.jpg`,
  « badaoui, vente dedicace parc de la liberte alger.jpg », « badzoui à gauche
  mehdi bardi à droite.jpg », « gues à droite.jpg ») : à déplacer ou supprimer.