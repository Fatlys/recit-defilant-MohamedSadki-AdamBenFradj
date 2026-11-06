// js/main.js, phase 1 : les chapitres sont dans le HTML
import * as ch01 from "./chapitres/ch-01.js";
import * as ch02 from "./chapitres/ch-02.js";
// ... un import par chapitre

gsap.registerPlugin(ScrollTrigger);

// Dans le même ordre que les sections du HTML
const chapterModules = [ch01, ch02];

const sections = document.querySelectorAll(".chapitre");

sections.forEach((section, index) => {
  chapterModules[index].animate(section);
});