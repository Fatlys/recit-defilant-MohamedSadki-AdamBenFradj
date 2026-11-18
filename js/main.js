/* JavaScript principal : phase 1 */

// Charge les animations de chaque chapitre prêt
import { animate as animateCh01 } from "./chapitres/ch-01.js";
import { animate as animateCh02 } from "./chapitres/ch-02.js";
import { animate as animateCh03 } from "./chapitres/ch-03.js";

// Active ScrollTrigger une seule fois
gsap.registerPlugin(ScrollTrigger);

// Chaque chapitre utilise sa propre section
animateCh01(document.querySelector("#hopital-oublie"));
animateCh02(document.querySelector("#photographies"));

// Anime le chapitre 3
animateCh03(document.querySelector("#chambre-17"));
