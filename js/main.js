/* JavaScript principal : transition vers la phase 2 */
import * as ch01 from "./chapitres/ch-01.js";
import * as ch02 from "./chapitres/ch-02.js";
import * as ch03 from "./chapitres/ch-03.js";
import { createProgressBar } from "./progression.js";

gsap.registerPlugin(ScrollTrigger);

// Construit un chapitre à partir du JSON
function createChapter(chapter, module) {
  return `<section class="chapitre" id="${chapter.id}">${module.createMedia(chapter)}</section>`;
}

async function init() {
  const response = await fetch("data/data.json");
  const chapters = await response.json();

  // Chapitres Ali : HTML dynamique
  document.querySelector("#emplacement-ch01").outerHTML = createChapter(chapters[0], ch01);
  document.querySelector("#emplacement-ch03").outerHTML = createChapter(chapters[2], ch03);

  // Chapitres à venir : titres seulement
  document.querySelector("#chapitres-a-venir").outerHTML = chapters.slice(3).map((chapter) =>
    `<section class="chapitre" id="${chapter.id}"><h2>${chapter.titre}</h2></section>`
  ).join("");

  // Le chapitre 2 statique Adam
  ch01.animate(document.querySelector("#hopital-oublie"), chapters[0]);
  ch02.animate(document.querySelector("#photographies"));
  ch03.animate(document.querySelector("#chambre-17"), chapters[2]);
  createProgressBar();
  ScrollTrigger.refresh();
}

init();
