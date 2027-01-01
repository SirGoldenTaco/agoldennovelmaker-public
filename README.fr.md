<!-- source-sha256: b613fac279102fba26424d733a41e602d8ba98536c1cc7b49c874dec8f527d97 -->
> Cette page a été traduite automatiquement et peut contenir des erreurs. La page en anglais fait foi : [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenNovelMaker" width="100%"></p>

# aGoldenNovelMaker

Crée des romans visuels avec [Ren'Py](https://www.renpy.org), sous Windows : l'histoire sous forme d'arbre, de blocs ou de code, avec la scène à côté. Votre roman reste un projet Ren'Py ordinaire : de simples fichiers `.rpy` que Ren'Py et n'importe quel éditeur ouvrent aussi.

Gratuit et à code source ouvert. Les fichiers à télécharger sont compilés par GitHub à partir du code de ce dépôt, et vous pouvez le vérifier vous-même (voir [Le vérifier vous-même](#checking-it-yourself)).

L'application n'est pas faite par l'équipe de Ren'Py, et Ren'Py n'est pas inclus : il vous faut Ren'Py lui-même (gratuit, sur [renpy.org](https://www.renpy.org)) pour lancer et compiler votre roman.

## Langues

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 langues : English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 et 繁體中文. Toutes sauf l'anglais ont été traduites avec une IA (Claude), puis
vérifiées par un script, et non par des locuteurs natifs : quelques lignes peuvent sembler un peu raides. Les corrections sont les bienvenues (ouvrez un ticket).

L'application s'ouvre dans la langue de votre appareil quand elle la propose, sinon en anglais. **Paramètres → Langue** permet d'en changer
en tout temps. Tous les textes sont dans l'application elle-même (`web/lang/`) : rien n'est traduit en ligne et rien n'est téléchargé. Les noms,
les répliques et les fichiers de votre roman ne sont jamais traduits.

## Remerciements particuliers

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)) : cerveau humain, tests et idées
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)) : cerveau humain, tests et idées
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)) : l'idée de cette application, son nom et la liste de ce qu'elle devait faire
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)) : cerveau humain, tests et idées

## Aperçu

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-tree-dark.png"><img src="docs/screenshots/novelmaker-tree-dark.png" width="420" alt="L'histoire sous forme d'arbre"></a><br><b>L'histoire sous forme d'arbre</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-blocks-dark.png"><img src="docs/screenshots/novelmaker-blocks-dark.png" width="420" alt="La même histoire en blocs"></a><br><b>La même histoire en blocs</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-screens-dark.png"><img src="docs/screenshots/novelmaker-screens-dark.png" width="420" alt="Écrans"></a><br><b>Écrans</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-characters-light.png"><img src="docs/screenshots/novelmaker-characters-light.png" width="420" alt="Personnages (thème clair)"></a><br><b>Personnages (thème clair)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-transforms-dark.png"><img src="docs/screenshots/novelmaker-transforms-dark.png" width="420" alt="Transformations"></a><br><b>Transformations</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-languages-dark.png"><img src="docs/screenshots/novelmaker-languages-dark.png" width="420" alt="Langues du roman"></a><br><b>Langues du roman</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-audio-dark.png"><img src="docs/screenshots/novelmaker-audio-dark.png" width="420" alt="Audio"></a><br><b>Audio</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-video-dark.png"><img src="docs/screenshots/novelmaker-video-dark.png" width="420" alt="Vidéo"></a><br><b>Vidéo</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-build-dark.png"><img src="docs/screenshots/novelmaker-build-dark.png" width="420" alt="Générer"></a><br><b>Générer</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-code-dark.png"><img src="docs/screenshots/novelmaker-code-dark.png" width="420" alt="Code, avec un sélecteur de couleurs"></a><br><b>Code, avec un sélecteur de couleurs</b></td></tr>
</table>

<sub>Les captures d'écran montrent l'application elle-même avec un roman inventé, « Harbour Lights ».</sub>

## Premier démarrage

À la première ouverture (et une fois après une mise à jour), une courte **Configuration de départ** passe en revue tous les réglages, un écran à la fois. Rien ne change si vous ne le changez pas ; **Passer la configuration** laisse tout comme c'est.

Ouvrez ensuite un projet que vous avez déjà (le dossier qui contient un dossier `game`), créez-en un nouveau, ou appuyez sur **Essayer le roman d'exemple** pour faire d'abord un tour dans une courte histoire inventée. Pour lancer votre roman, et pour que l'application sache exactement ce que votre version peut faire, ajoutez votre dossier Ren'Py : **Paramètres → Ren'Py**. L'application y liste ceux qu'elle trouve sur votre PC, quel que soit le nom du dossier (`renpy-8.3.3-sdk`, …), ou vous choisissez vous-même `renpy.exe`.

## Ce qu'elle fait

- **L'histoire, de trois façons :** **Arbre** (une carte illustrée pour chaque ligne, des branches pour chaque choix; Maj + molette zoome, glisser avec le bouton du milieu le déplace où vous voulez, **Ajuster** montre toute la largeur), **Blocs** (un bloc coloré par ligne, avec des listes où choisir) et **Code** (couleurs, un carré de sa couleur devant chaque code couleur avec un sélecteur derrière, repliage, recherche et remplacement, suggestions avec Ctrl + Espace). C'est le même fichier : un changement dans une vue apparaît dans les autres. Les fichiers s'ouvrent dans des onglets, et **Tous les fichiers en carte** montre comment les scripts mènent les uns aux autres. La vue du code suggère tous les noms de la documentation de Ren'Py qui conviennent à l'endroit où vous êtes, avec ce qui va entre leurs parenthèses.
- **La scène à côté :** ce que le lecteur voit à cette ligne, dans la boîte de texte, les polices et les boutons de choix de votre propre jeu, avec ses teintes (`matrixcolor`), son flou et ses shaders. Changez qui parle et ce qu'il dit, ajoutez ou retirez des personnages, et réglez pour chacun comment il arrive, où il se tient et comment il s'en va. **Détacher** l'ouvre dans sa propre fenêtre à la taille réelle du jeu, et elle suit pendant que vous écrivez. Les images de côté, les bulles, le signe « cliquer pour continuer », les shaders de texte et le champ de `renpy.input` s'affichent aussi.
- **Personnages :** tous ceux créés avec `Character()` : nom, couleur, leurs images et les endroits où ils parlent.
- **Images :** chaque image et chaque animation (`image`), jouée comme elle bouge. Les images en couches (`layeredimage`) montrent leurs apparences, à essayer.
- **Valeurs :** chaque `define`, `default` et `persistent`, et où il est utilisé.
- **Écrans :** les menus `screen`, dessinés avec l'apparence propre à votre jeu : les polices, les tailles et les couleurs de `gui.rpy`, et les images de boutons et de cadres de son dossier `gui`. Faites glisser un élément, changez ses réglages ou ajoutez-en un. **L'afficher comme** essaie chaque `if` de l'écran, et **Détacher** fonctionne ici aussi. Les flèches du clavier déplacent un élément par petits pas. **▶** joue les mouvements de ses éléments, pour voir où chacun arrive. L'image se zoome et se déplace comme l'arbre. Un élément déplacé s'accroche au milieu, aux bords et aux autres éléments, et un clic l'aligne. Ctrl + clic choisit plusieurs éléments, pour les déplacer, les aligner et les espacer ensemble. Cliquez sur une partie pour voir les couleurs, la police et la taille de `gui.rpy` qu'elle utilise, et changez-les sur place. **Styles** montre les valeurs `style` derrière une partie, même celles d'une seule ligne comme `style window is default` ; vous pouvez les changer ou en ajouter. Maintenez Maj et survolez un bouton pour voir son image, ses couleurs, son infobulle et son mouvement au survol. **Capture**, ou F12, enregistre l'image que vous voyez ici ou dans l'histoire en PNG à la taille réelle du jeu, dans le dossier de votre choix. **Ajouter un élément  → Zone de souris** place un `mousearea`, un endroit qui montre un autre écran tant que la souris est dedans : faites-le glisser, changez sa taille par le coin, et maintenez Maj dessus pour voir cet écran apparaître.
- **Vos propres touches :** **Paramètres → Touches** montre ce que fait chaque touche ; cliquez dessus pour la changer.
- **Transformations :** des mouvements, étape par étape, essayés sur une de vos images, y compris ceux qui ne s'exécutent qu'une fois ou seulement au survol. **Normal**, **On show** et **On hide** se jouent et se modifient à part, et un clic ajoute celui qui manque.
- **Audio :** écoutez chaque son et voyez-le sous forme d'onde. Gardez, découpez, rendez muet ou mettez en fondu un passage ; rendez-le plus fort ou plus faible, plus rapide ou plus lent, faites-le tourner en boucle sans à-coup, insérez-y un autre son ou superposez-en un. Enregistre en `.ogg` ou `.wav`.
- **Vidéo :** lisez chaque vidéo image par image. Gardez un passage, rognez les bords, faites-la pivoter, changez sa taille, sa vitesse et son son, mettez-la en fondu ou enregistrez un instant comme image. Enregistre en `.webm`.
- **Langues :** le dossier `tl` de votre roman sous forme de liste : votre ligne à gauche, la traduction à droite, et ce qui manque encore.
- **Votre roman en chiffres :** mots, temps de lecture, choix et fins, qui parle combien, et les fichiers qu'aucun script ne nomme (dans le menu du projet).
- **Chercher dans tous les scripts** (Ctrl + Maj + F) : chaque endroit est listé avant tout changement, et **Tout remplacer** s'annule en une seule étape avec **Annuler**. La recherche peut se limiter à ce qui se lit et ne touche pas à vos traductions. Les endroits que vous décochez restent tels quels.
- **Les dialogues dans un fichier :** les répliques de tout le monde ou d'un personnage, en texte ou en tableau (`.csv`), pour des comédiens de doublage ou pour les relire (dans le menu du projet). Un tableau corrigé peut revenir dans les scripts : chaque réplique modifiée est montrée d'abord.
- **Vérification des voix :** quelles répliques ont un fichier de voix, lesquelles n'en ont pas et quels fichiers manquent, personnage par personnage (dans le menu du projet).
- **Générer :** ce qui entre dans le jeu terminé : `build.classify`, `build.archive` et `build.documentation` sous forme de listes que vous modifiez et ordonnez. Pour chaque fichier, elle montre où il va et quelle règle en a décidé. Le lanceur de Ren'Py crée ensuite le jeu.
- **Votre version de Ren'Py :** elle lit la version dans le projet ou dans votre dossier Ren'Py et signale, avec la ligne, ce que cette version ne peut pas encore faire. Par exemple, `while` fonctionne dans l'histoire mais jamais dans un `screen`, et Ren'Py 7 exécute Python 2.7.
- **Quand Ren'Py signale une erreur :** l'application lit les fichiers `traceback.txt` et `errors.txt` de Ren'Py, dit en mots simples ce qui n'a pas marché et ouvre la ligne. Si vous utilisez l'assistant, un clic l'interroge sur l'erreur.
- **▶ Lancer** démarre le roman avec votre Ren'Py, **Lancer à partir d'ici** le démarre à la ligne où vous êtes, et la propre vérification de Ren'Py (lint) peut être demandée depuis la liste des problèmes.
- **Nouveaux projets** à partir du modèle de l'application, de votre propre dossier modèle, de GitHub (tapez `name/project`, ou cherchez) ou d'un `.zip` que vous avez. Les programmes contenus dans un modèle (`.exe`, `.bat` et autres) sont laissés de côté.
- **La documentation de Ren'Py** à côté de votre histoire, avec recherche : depuis votre dossier Ren'Py, ou lue une fois sur renpy.org quand vous appuyez sur le bouton.
- **Prudente avec vos fichiers :** seules les lignes que vous changez sont écrites ; les commentaires, les lignes vides et les fins de ligne restent. Les changements sont enregistrés environ une seconde plus tard, **Annuler** revient en arrière étape par étape sur tous les fichiers, et une copie précédente de chaque script, son et vidéo modifié est gardée pour chaque jour. Si un autre programme a modifié un fichier que vous avez aussi modifié, l'application vous le demande. Les images de `game/gui` sont gardées chaque fois que l'une change ; **Copies précédentes** en remet une, ou toutes.
- **Plusieurs romans à la fois :** **+** ou Ctrl + T ouvre un autre onglet dans la même fenêtre, chacun avec son roman, ses annulations et son aperçu.
- **Enregistrer à votre façon :** un bouton **Enregistrer**, et **Paramètres → Enregistrement** pour choisir quand elle enregistre toute seule : un instant après chaque changement, toutes les quelques minutes, ou jamais. Le texte non enregistré et la liste des romans ouverts sont gardés dans le dossier `Settings` de l'application, sur ce PC ; après un plantage ou une panne de courant, elle propose de les **Restaurer** ou de **Repartir à neuf**.
- **Version de votre roman :** indique une bêta, une alpha ou une démo (`1.0.1d`), et peut augmenter toute seule (désactivé).
- **✨ Assistant (facultatif, désactivé) :** répond aux questions sur votre script et suggère des changements. Chaque changement est d'abord montré et vérifié par le lecteur de scripts de l'application ; rien n'est inséré avant que vous appuyiez sur **L'insérer**. C'est vous qui choisissez qui répond : **Claude** (votre propre clé, `api.anthropic.com`), **OpenRouter** (votre propre clé, `openrouter.ai` ; les modèles gratuits sont exécutés par des fournisseurs qui peuvent conserver ce que vous envoyez, et la carte le dit), **Autre service** (toute adresse et clé compatibles avec OpenAI que vous saisissez) ou **Sur ce PC** (Ollama à `127.0.0.1:11434` : rien ne quitte votre ordinateur).
- **L'IA reste hors de vue tant que vous n'en voulez pas.** Paramètres → **Afficher les fonctions d'IA** est désactivé au départ : tant que vous ne l'activez pas, rien n'est jamais envoyé à une IA.
- **Sauvegarde (facultative, désactivée) :** des copies des réglages de cette application aux endroits de votre choix : un dossier (les dossiers OneDrive, Google Drive et Dropbox conviennent aussi), une clé USB, ou WebDAV / Nextcloud (une adresse que vous saisissez). Vos clés ne vont dans une copie que si vous la verrouillez avec un mot de passe (AES-256-GCM). Vos romans n'y sont pas : gardez-en vos propres copies.
- **Paramètres → Journaux :** l'application garde une courte liste de ses propres erreurs sur cet ordinateur seulement (`Settings\logs\errors.txt`, 512 Ko au maximum) ; rien n'est envoyé.
- **Votre apparence :** thèmes Clair, Sombre et AMOLED, taille du texte, animations, options de la zone de notification et *Démarrer avec Windows*, tous désactivés.
- **Verrouillage de l'appli (facultatif, désactivé) :** un code PIN, un schéma ou un mot de passe avant l'ouverture de l'application, ou bien Windows Hello ou une clé d'accès. Il cache ce qui est dans l'application ; il ne chiffre pas vos fichiers. Le code PIN n'est jamais conservé, seulement une empreinte lente à calculer.

**Tout est désactivé au départ.** Chaque interrupteur des Paramètres est désactivé à la première ouverture, et l'application ne va pas en ligne avant que vous appuyiez sur quelque chose. Le thème suit le réglage clair / sombre de votre appareil tant que vous n'en choisissez pas un.

## Télécharger et lancer

### Windows 10 / 11 (64 bits)
1. Téléchargez **`aGoldenNovelMaker.exe`** depuis la [dernière version publiée](https://github.com/SirGoldenTaco/agoldennovelmaker-public/releases/latest).
2. Lancez-le. Rien à installer.
3. Le fichier n'est pas signé (cela coûte de l'argent chaque année), alors Windows peut afficher *« Windows a protégé votre ordinateur »* : cliquez sur **Informations complémentaires → Exécuter quand même**. Pour être sûr que le fichier est bien compilé à partir de ce code, voir [Le vérifier vous-même](#checking-it-yourself).

Le .exe fonctionne depuis n'importe quel dossier où vous le mettez, et vous pouvez le déplacer en tout temps.

## Où elle range les choses

- **Vos romans** restent où ils sont. Les nouveaux vont dans `Documents\Ren'Py projects`, ou dans un dossier de votre choix.
- **Les affaires de l'application** sont dans un seul dossier de votre compte Windows, `C:\Users\<you>\aGolden\aGoldenNovelMaker` :
  - `Settings` : ses réglages, les projets ouverts récemment, vos clés d'IA si vous en ajoutez, sa liste d'erreurs, la documentation de Ren'Py si vous l'avez fait lire sur renpy.org, et ce qui n'était pas encore enregistré à la fermeture.
  - `Files` : les copies précédentes de vos scripts, sons et vidéos (une par jour) et des images de `game/gui` (chaque fois que l'une change), votre propre dossier modèle et la dernière vérification de Ren'Py.
  - `bin` : un petit programme auxiliaire si l'application en a besoin (vérifié avec son SHA-256 avant chaque démarrage).
- **Les clés (vos clés d'IA) sont gardées chiffrées** avec la protection de Windows propre à votre compte (DPAPI).

## Ce qu'elle touche sur votre PC

| | |
|---|---|
| **Lit** | Le projet que vous ouvrez, le dossier Ren'Py que vous ajoutez (sa version, sa documentation et sa liste de commandes) et les fichiers que vous importez. Quand vous appuyez sur le bouton pour ajouter un dossier Ren'Py, elle cherche les dossiers dont le nom contient « renpy » à côté de votre projet, dans Documents, Téléchargements, le Bureau et votre dossier personnel, ainsi qu'à la racine de vos disques et dans quelques dossiers habituels qui s'y trouvent (comme Games et Program Files). |
| **Écrit** | Les scripts que vous modifiez, les sons, les vidéos et les images que vous enregistrez, et les fichiers que vous importez, dans le projet ouvert ; le fichier des dialogues, où vous voulez ; les nouveaux projets ; son propre dossier ci-dessus. |
| **Supprime** | Les fichiers que vous retirez d'un projet vont à la corbeille, après une question. |
| **Démarre** | Votre propre Ren'Py, quand vous appuyez sur **▶ Lancer**, demandez la vérification de Ren'Py, créez un nouveau projet (Ren'Py en crée les menus) ou ouvrez son lanceur. Un roman est un programme : ne lancez que les projets et modèles de personnes de confiance. |
| **Mots d'aGoldenHub** | Tant que l'application tourne, elle cherche environ deux fois par seconde deux petits fichiers dans son propre dossier `Settings` : `quit.txt`, laissé par [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) avant de mettre à jour, désinstaller ou fermer l'application, ou par une deuxième copie de cette application quand vous choisissez **Forcer sa fermeture**, et `raise.txt`, laissé par aGoldenHub quand vous y cliquez sur l'application alors qu'elle est déjà ouverte. L'application supprime le fichier et n'en lit rien. Rien ne va en ligne. |
| **Entrée du menu Démarrer** | Windows en reçoit une pour l'application la première fois qu'elle affiche un avis. À chaque démarrage, l'application vérifie que cette entrée (et une copie épinglée à la barre des tâches) ouvre le `.exe` que vous gardez, pour que son icône et l'entrée fonctionnent encore après une mise à jour. Rien d'autre dans le menu Démarrer n'est touché. |
| **Changements à Windows** | Seulement si vous activez *Démarrer avec Windows* : une entrée dans la liste de démarrage de votre utilisateur, retirée quand vous désactivez l'option. |
| **Droits d'administrateur** | Pas nécessaires. La seule exception est **Forcer sa fermeture**, ci-dessous. |

## Ce qu'elle envoie par Internet

**D'elle-même :** rien. Le correcteur orthographique intégré est désactivé, donc aucun dictionnaire n'est téléchargé non plus.

Tout le reste n'arrive que lorsque vous utilisez la fonction :

- **Recherche de mises à jour :** `github.com`, quand vous appuyez sur *Rechercher des mises à jour*, ou à chaque ouverture si vous activez *Vérifier les mises à jour au démarrage de l'application* (désactivé). Elle n'installe jamais d'elle-même, sauf si vous activez *Installer tout de suite quand j'appuie sur Rechercher des mises à jour* (désactivé).
- **Modèles de GitHub :** les mots que vous cherchez, ou le projet que vous nommez, vont à `api.github.com` ; le projet est ensuite téléchargé depuis GitHub.
- **La documentation de Ren'Py, si vous appuyez sur le bouton pour la lire en ligne :** ses pages sont lues sur `www.renpy.org` et conservées. La recherche se fait sur votre PC.
- **✨ Assistant, quand vous l'utilisez :** votre question, le script ouvert, une liste de ce que contient votre roman et les parties pertinentes de la documentation de Ren'Py vont à l'IA choisie : `api.anthropic.com` (Claude), `openrouter.ai` (OpenRouter), l'adresse que vous avez saisie (Autre service), ou nulle part hors de cet ordinateur (Sur ce PC, `127.0.0.1:11434`). **Tester** et **Actualiser** demandent à ce service sa liste de modèles.
- **Sauvegarde vers WebDAV / Nextcloud (seulement si vous ajoutez cet endroit) :** la copie des réglages va à l'adresse saisie, avec le nom d'utilisateur et le mot de passe d'application que vous avez donnés.
- **La carte et la barre aGoldenHub** (Paramètres → aGoldenHub ; la barre est désactivée au départ) montrent d'autres applications publiques aGolden. Ce sont de simples liens : rien n'est chargé ni envoyé avant que vous cliquiez sur l'un d'eux.

C'est la liste complète des adresses présentes dans le code, avec celles que vous saisissez vous-même. Votre roman n'est jamais téléversé, sauf le script ouvert vers l'IA choisie quand vous interrogez l'assistant. Aucun compte, aucune publicité, aucune statistique d'usage et aucun serveur de journaux.

## Fenêtres surgissantes et fenêtres de commandes

Les questions et les messages sont les fenêtres de l'application ; seul le choix d'un fichier ou d'un dossier utilise la fenêtre de Windows. **Détacher** ouvre une fenêtre supplémentaire pour l'aperçu ; elle se ferme avec l'application. Une fenêtre de commandes n'apparaît que pendant l'installation d'une mise à jour (l'invite de commandes de Windows attend la fermeture de l'application, met la nouvelle version en place, la rouvre et se ferme), et pour **Réinitialiser l'app** / **Désinstaller** dans la Zone de danger.

**Forcer sa fermeture** (proposé quand vous ouvrez une deuxième copie alors qu'une autre est déjà ouverte) : si la copie ouverte tourne en administrateur et que Windows refuse de la fermer, une fenêtre le dit et demande d'abord. Ce n'est qu'après **Oui** que l'application démarre Windows PowerShell une fois pour demander à Windows les droits d'administrateur (Windows affiche sa propre question) et fermer cette copie ; rien d'autre n'est exécuté.

<a id="checking-it-yourself"></a>

## Le vérifier vous-même

- **Le code :** tout ce que l'application exécute est dans ce dépôt (`desktop/` et `web/`).
- **Compilé par GitHub :** chaque version est faite par GitHub Actions à partir de ce code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sur les machines de GitHub ; rien n'est téléversé à la main. Chaque version nomme le commit et renvoie à la compilation exacte.
- **Attestations signées :** GitHub signe un enregistrement indiquant quelle compilation a produit chaque fichier. Avec la [CLI GitHub](https://cli.github.com) :
  ```
  gh attestation verify aGoldenNovelMaker.exe -R SirGoldenTaco/agoldennovelmaker-public
  ```
- **SHA-256 et VirusTotal :** chaque version indique le SHA-256 du fichier et renvoie à son analyse VirusTotal (environ 70 moteurs antivirus).
- **Le compiler vous-même :** faites un fork du dépôt et lancez le workflow *Build apps*, ou sur votre PC (Node.js 22) :
  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

## La supprimer

> ⚠️ **Réinitialiser l'app** et **Désinstaller** sont irréversibles : ils effacent les réglages de l'application et vos clés d'IA. **Vos romans ne sont jamais touchés.**

**Depuis l'application :** Paramètres → **Zone de danger** (rouge foncé, repliée tant que vous ne l'ouvrez pas). Appuyez 3 fois sur un bouton, puis l'application
demande encore une fois et montre exactement ce qui part et ce qui reste ; rien ne se passe sans votre Oui.

- **Réinitialiser l'app** vide son dossier `Settings` et la rouvre.
- **Désinstaller** retire ses dossiers `Settings` et `bin`, ses raccourcis et le démarrage avec Windows, puis vous indique où se trouve le .exe.
  Les copies précédentes de vos scripts, images, sons et vidéos et votre dossier modèle restent, sauf si vous cochez **Supprimer aussi mes fichiers enregistrés** (décoché au départ).

**À la main :** fermez-la (aussi depuis la zone de notification), supprimez `aGoldenNovelMaker.exe` là où vous l'avez mis, puis `C:\Users\<you>\aGolden\aGoldenNovelMaker`.
Si vous avez activé *Démarrer avec Windows*, désactivez-le d'abord.

## Remarques

- Une application encore jeune. Gardez une copie de votre projet (ou utilisez Git) avant de l'essayer sur un roman auquel vous tenez.
- Les scènes et les écrans sont dessinés par cette application, de façon proche de Ren'Py mais pas par Ren'Py lui-même : **▶ Lancer** montre le vrai rendu. Les écrans que du code Python construit pendant l'exécution du roman ne peuvent pas être dessinés ; ils restent sous forme de code.
- Les vidéos que seul Ren'Py peut lire (comme `.avi` et `.mpg`) sont listées, mais ne peuvent être ni affichées ni modifiées ici.
- Il n'y a pas encore de version Linux, Mac ou téléphone.
- L'éditeur de code intégré est [CodeMirror 5](https://codemirror.net/5/) (licence MIT, voir `web/vendor/codemirror-LICENSE.txt`). [Tuesday JS](https://kirill-live.itch.io/tuesday-js) de Kirill Live a montré à quel point un arbre d'histoire est utile ; aucun de son code n'est ici.
- Un projet de loisir, fourni tel quel, sans garantie.
- Vous avez trouvé un bogue ? [Ouvrez un ticket](../../issues/new/choose) (sans y mettre de renseignements personnels). Un problème de sécurité ? Voir [SECURITY.md](.github/SECURITY.md). Dans l'app : **Paramètres → Proposer une idée ou signaler un bug** (ouvre cette page ; l'app elle-même n'envoie rien).

## Ce qui a changé

Voir [CHANGELOG.md](CHANGELOG.md). Chaque version liste aussi les fichiers modifiés depuis la précédente.

## Licence

[MIT](LICENSE).

## À propos

Un créateur de romans visuels pour Ren'Py sous Windows : arbre de l'histoire, blocs et code, scènes, personnages, écrans, transformations, sons, vidéos, règles de génération et traductions. Il modifie vos propres scripts .rpy. Aucun compte, aucun pistage.
