# Sahih | صحيح

Page officielle de téléchargement de l'application Android **Sahih** (vérification des reçus de virement en Mauritanie : Bankily, Masrvi, Sedad, BIMBANK, CLICK, BCIpay et BFI Cash).

- Site : https://muhammedfatah.github.io/sahih-app/
- Dernière version : https://github.com/muhammedfatah/sahih-app/releases/latest

## Publier une mise à jour

1. Construire le nouvel APK et l'ajouter à une nouvelle Release (`vX.Y.Z`) sous le nom **`Sahih.apk`** (le bouton du site pointe toujours vers la dernière Release).
2. Mettre à jour `version.json` (`latest`, `versionCode`, `date`, `sizeBytes`, `sha256`, `notes`, `history`) et le pousser : le site affiche aussitôt la nouvelle version.

## Langues : arabe à la racine, français dans `fr/`, anglais dans `en/`

Chaque langue a sa propre adresse, pour que Google indexe les trois :

- arabe : `index.html`, `download.html`, `privacy.html` (les pages sources) ;
- français et anglais : `fr/…` et `en/…`, **écrites par un script, à ne jamais modifier à la main**.

Le texte français et anglais d'une page se trouve en bas de la page arabe (`window.SAHIH_PAGE_T`), et les libellés communs (menu, pied de page) dans le bloc `COMMON` de `assets/site.js`.

Après **toute** modification d'une des trois pages arabes (texte, traduction, numéro `?v=`) ou de `COMMON` :

```
node tools/build-langs.js
```

Puis pousser les pages arabes **et** les dossiers `fr/` et `en/`. Pour vérifier sans rien écrire : `node tools/build-langs.js --check`.

Le script s'arrête si une page a changé de forme, et signale toute traduction manquante ou tout texte arabe resté sur une page française ou anglaise. Une nouvelle page doit aussi être ajoutée à `sitemap.xml` dans les trois langues, avec ses quatre lignes `hreflang`.
