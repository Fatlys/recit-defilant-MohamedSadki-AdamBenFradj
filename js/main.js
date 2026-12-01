
/* Charge les chapitres depuis data.json : phase 2 */

import * as ch01 from "./chapitres/ch-01.js";
import * as ch02 from "./chapitres/ch-02.js";
import * as ch03 from "./chapitres/ch-03.js";
import * as ch04 from "./chapitres/ch-04.js";
import * as ch05 from "./chapitres/ch-05.js";
import * as ch06 from "./chapitres/ch-06.js";
import * as ch07 from "./chapitres/ch-07.js";

// Composants Vue.js
import { createProgressBar } from "./progression.js";
import { createNavigation } from "./navigation.js";

// Active ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const chapterModules = [
  ch01, ch02, ch03, ch04, ch05, ch06, ch07
];

// Charge les données du JSON
async function loadChapters() {
  const response = await fetch("data/data.json");
  return await response.json();
}

// Crée une section par chapitre
function createChapter(chapter, chapterModule) {
  return `<section class="chapitre" id="${chapter.id}">
    ${chapterModule.createMedia(chapter)}
  </section>`;
}

async function init() {

  // Récupère les données du JSON
  const chapters = await loadChapters();
  const recit = document.querySelector("#recit");

  // Ajoute le HTML des chapitres
  recit.innerHTML = chapters.map((chapter, index) =>
    createChapter(chapter, chapterModules[index])
  ).join("");

  // Lance les animations des chapitres
  chapters.forEach((chapter, index) => {
    chapterModules[index].animate(
      document.querySelector("#" + chapter.id),
      chapter
    );
  });

  // Recalcule les positions des animations
  ScrollTrigger.refresh();

  // Lance les composants Vue
  createNavigation(chapters);
  createProgressBar();
}

init();
