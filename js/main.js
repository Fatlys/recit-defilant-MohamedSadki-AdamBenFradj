/* Charge les chapitres depuis data.json : phase 2 */
import * as ch01 from "./chapitres/ch-01.js";
import * as ch02 from "./chapitres/ch-02.js";
import * as ch03 from "./chapitres/ch-03.js";
import * as ch04 from "./chapitres/ch-04.js";
import * as ch05 from "./chapitres/ch-05.js";
import * as ch06 from "./chapitres/ch-06.js";
import * as ch07 from "./chapitres/ch-07.js";
import { createProgressBar } from "./progression.js";

gsap.registerPlugin(ScrollTrigger);
const chapterModules = [ch01, ch02, ch03, ch04, ch05, ch06, ch07];

// Une section par chapitre
function createChapter(chapter, module) {
  return `<section class="chapitre" id="${chapter.id}">${module.createMedia(chapter)}</section>`;
}

async function init() {
  const response = await fetch("data/data.json");
  const chapters = await response.json();
  const recit = document.querySelector("#recit");

  // Place tout le HTML avant de lancer les animations
  recit.innerHTML = chapters.map((chapter, index) =>
    createChapter(chapter, chapterModules[index])
  ).join("");

  chapters.forEach((chapter, index) => {
    chapterModules[index].animate(document.querySelector("#" + chapter.id), chapter);
  });

  ScrollTrigger.refresh();
  createProgressBar();
}

init();
