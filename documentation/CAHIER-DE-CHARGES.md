
# Cahier des charges : Le Dernier Visiteur

**Équipe** : Ali Sadki, Adam Ben Farjd  
**Thème** : Creepypasta  
**Brainstorm** : https://www.figma.com/design/0nTKSxcujVgtPLaZ0GdIsj/pub_a_reproduire?node-id=2001-4&t=4izMeO7jzn8GYnKI-0
**Storyboard Figma** : https://www.figma.com/design/5v83LkJ7vnuXXDMcGBtT4f/download?node-id=0-1&p=f&t=uKHJr7iQig90iHEt-0
**Storyboard PDF** : [documentation/storyboard.pdf](storyboard.pdf)

---

## 1. Le concept

*Le Dernier Visiteur* est un récit d'horreur interactif qui raconte l'histoire de deux amis qui décident d'explorer un ancien hôpital psychiatrique abandonné. Pendant leur exploration, ils découvrent une mystérieuse créature appelée **Le Veilleur**, qui semble exister différemment pour chaque personne et qui se rapproche lorsqu'on cesse de la regarder.

Les amis découvrent qu'il est possible de faire disparaître la créature en lui montrant une photographie d'elle-même. Cependant, ils n'ont pas assez de papier photo pour éliminer toutes les apparitions du monstre et doivent trouver un moyen de s'échapper.

Le but est de créer une ambiance inquiétante et de faire ressentir au visiteur de la peur et du suspense grâce aux animations liées au défilement. Ce récit s'adresse principalement aux adolescents et aux jeunes adultes qui aiment les creepypastas et les histoires d'horreur.

**En une phrase** : Trois amis explorent un hôpital abandonné et découvrent une créature qui se rapproche lorsqu'on cesse de la regarder, les forçant à trouver un moyen de survivre.

---

## 2. Le storyboard

**Lien Figma** : [À ajouter]

Le récit commence avec l'arrivée de trois amis devant un hôpital abandonné. Ils prennent des photographies et découvrent une étrange silhouette qui semble se rapprocher sur chaque image. En explorant une chambre, ils trouvent des informations sur la créature, puis un ancien enregistrement de surveillance.

Le point culminant se produit lorsqu'un des amis détourne les yeux de l'enregistrement, provoquant la disparition du monstre de son écran et son apparition dans la pièce. Les amis découvrent ensuite qu'une photographie peut faire disparaître une apparition du monstre.

L'histoire se termine par la fuite des trois amis hors de l'hôpital. Une fois à l'extérieur, ils réalisent que les monstres ne peuvent pas dépasser les limites du bâtiment. Le récit se termine par un zoom progressif sur une silhouette qui les observe depuis une fenêtre, suivi d'un écran noir.

---

## 3. Les chapitres

Le récit sera composé de **7 chapitres**, contenant chacun environ **100 à 250 mots** et une animation principale liée au défilement.

| # | Titre | Ce que le chapitre raconte | Animation signature | Technique | Médias | Responsable |
|---|---|---|---|---|---|---|
| 1 | L'hôpital oublié | Trois amis arrivent devant un ancien hôpital psychiatrique abandonné et décident d'y entrer. | L'hôpital apparaît progressivement à travers le brouillard. | CSS au défilement | Hôpital, brouillard PNG | Ali |
| 2 | Les photographies | Les amis prennent des photos de l'hôpital. En les regardant, ils remarquent une silhouette qui se rapproche sur chaque photographie. | Les photographies se succèdent et le monstre apparaît de plus en plus proche. | GSAP + ScrollTrigger | Photographies, monstre PNG | Adam |
| 3 | La chambre 17 | Les amis découvrent une chambre contenant des messages et des informations sur Le Veilleur. | Les messages inquiétants apparaissent progressivement sur les murs. | IntersectionObserver | Chambre abandonnée, textes | Ali |
| 4 | L'enregistrement | Les amis regardent une ancienne cassette de surveillance. L'un d'eux détourne les yeux et le monstre disparaît de son enregistrement. | Le monstre disparaît progressivement de l'écran de surveillance. | GSAP + ScrollTrigger | Écran de surveillance, monstre, effet VHS | Adam |
| 5 | Le reflet interdit | Le monstre apparaît devant l'ami qui a détourné les yeux. Celui-ci le prend en photo et lui montre son image, ce qui fait disparaître son monstre. | Le monstre disparaît progressivement lorsqu'on lui montre sa photographie. | GSAP + ScrollTrigger | Monstre PNG, photographie, appareil photo | Ali |
| 6 | La fuite | Les deux autres monstres sont toujours présents. Les amis n'ont plus de papier photo et doivent s'enfuir de l'hôpital. | Le décor défile rapidement pour simuler une course dans les couloirs. | CSS au défilement | Couloirs, portes, silhouettes | Adam |
| 7 | Le dernier regard | Les trois amis réussissent à sortir. Ils découvrent que les monstres ne peuvent pas quitter l'hôpital. Une silhouette continue de les observer depuis une fenêtre. | La caméra zoome progressivement sur le monstre immobile derrière la fenêtre, puis l'écran devient noir. | GSAP + ScrollTrigger | Façade de l'hôpital, fenêtre, monstre PNG | Ali - Adam |

### Vérification des techniques

- **CSS au défilement** : chapitres 1 et 6.
- **GSAP + ScrollTrigger** : chapitres 2, 4, 5 et 7.
- **IntersectionObserver** : chapitre 3.



---

## 4. La matrice de responsabilités

| Élément | Responsable | Ce que ça comprend |
|---|---|---|
| Chapitres 1, 3, 5 et 7 | Ali | Contenu, intégration et animations |
| Chapitres 2, 4 et 6 et 7| Adam | Contenu, intégration et animations |
| Média animable 1 : PNG transparent | Adam | Préparation du monstre et de ses différentes apparitions |
| Média animable 2 : séquence de photographies | Ali | Préparation des photographies et intégration |
| Composant Vue : barre de progression | Adam | Barre indiquant la progression du visiteur dans les chapitres |
| *Fetch* externe et dataviz | Ali | Récupération et visualisation de données liées aux disparitions de l'hôpital |
| Chargement des chapitres (JSON) | Adam | Création du fichier JSON et affichage dynamique des chapitres |
| Structure commune (HTML, CSS de base, mise en page) | Ensemble | Structure du site, couleurs, typographie et responsive |
| Extension GSAP : [ScrambleText], chapitre [1] | [Ali] | On va utiliser l'effet pour le nom du chapitre  |


---

## 5. Le modèle de données

Voici un exemple d'objet chapitre qui sera utilisé dans notre fichier JSON :

```json
{
  "id": 4,
  "titre": "L'enregistrement",
  "texte": "Les trois amis découvrent une ancienne cassette de surveillance. Sur l'écran, une silhouette immobile les observe. L'un des amis détourne les yeux pendant quelques secondes. Lorsqu'il regarde à nouveau, le monstre a disparu de son enregistrement. Pourtant, les deux autres le voient toujours.",
  "animation": "disparition",
  "technique": "GSAP",
  "medias": [
    {
      "type": "image",
      "src": "assets/images/surveillance.webp",
      "alt": "Ancien écran de surveillance dans l'hôpital"
    },
    {
      "type": "image",
      "src": "assets/images/veilleur.png",
      "alt": "Silhouette du Veilleur sur l'enregistrement"
    }
  ]
}
```

Les propriétés `animation` et `technique` permettent d'identifier l'effet à appliquer à chaque chapitre. Le tableau `medias` permet de charger les images nécessaires et de séparer le contenu de sa mise en page.

---

## 6. La dataviz

- **Chapitre** : 3 — La chambre 17
- **La question** : Combien de personnes ont disparu dans l'hôpital au fil des années ?
- **Genre de données souhaitées** : Le nombre de disparitions par année dans l'hôpital.
- **La forme imaginée** : Un graphique à barres qui apparaît progressivement au défilement.
- **Ce qu'elles racontent dans le récit** : Les trois amis découvrent des archives montrant que 17 personnes ont mystérieusement disparu dans l'hôpital. Le graphique permet de montrer que les disparitions sont devenues de plus en plus fréquentes avant la fermeture de l'établissement.
- **Pistes d'API** : À déterminer.


## 7. L'inventaire des médias

| Média | Chapitre | Source (produit, banque, IA) | Format | Responsable |
|---|---|---|---|---|
| | | | | |

Médias animables choisis :

- [Prénom] : [image en calques / spritesheet / SVG préparé pour GSAP], pour le chapitre [numéro]
- [Prénom] : [image en calques / spritesheet / SVG préparé pour GSAP], pour le chapitre [numéro]

## 8. Les choix technologiques

- **GSAP + ScrollTrigger** : Nous allons utiliser GSAP et ScrollTrigger pour créer des animations liées au défilement, comme le rapprochement du monstre, les apparitions et les effets de zoom.

- **Vue.js (CDN)** : Nous allons utiliser Vue.js pour gérer les chapitres, afficher leur contenu à partir d'un fichier JSON et créer une barre de progression.

- **Hébergement** : Nous allons utiliser GitHub Pages pour héberger notre site gratuitement et le rendre accessible en ligne.

- **Autres** (Anime.js, Chart.js, etc., s'il y a lieu) : [...]

## 9. Le calendrier de l'équipe (jusqu'au prototype du 13 nov.)

| Semaine | [Prénom] | [Prénom] |
|---|---|---|
| 23 oct. | | |
| 28 oct. | | |
| 4 nov. | | |
| 11 nov. | | |


## 10. Les risques et le plan B

- **Animations trop complexes** : Si certaines animations avec GSAP prennent trop de temps, nous allons les simplifier en utilisant des effets de zoom, d'opacité ou de déplacement.

- **Création des médias** : Si la préparation des images du monstre et des décors prend trop de temps, nous allons réutiliser certains éléments visuels dans plusieurs chapitres.

- **Dataviz et API** : Si l'intégration de l'API ou du graphique pose problème, nous allons simplifier la visualisation en affichant seulement quelques données importantes.
