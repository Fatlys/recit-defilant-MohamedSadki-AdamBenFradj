/* ANIMATIONS DU CHAPITRE 3 */

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  return `
<div class="intro-ch03">
<div class="titre-intro-ch03">
<p>CHAPITRE ${chapter.numero}</p>
<h1>${chapter.titre}</h1>
</div>
</div>
<div class="scene-conteneur" id="scene1-ch03">
<div class="scene">
<div class="images">
<!-- Porte de la chambre -->
<img alt="Porte de la chambre 17" class="calque fond" src="${chapter.contenu.scenes[0].images[0]}"/>
<!-- Numéro sur la porte -->
<img alt="Numéro 17" class="calque numero-ch03" src="${chapter.contenu.scenes[0].images[1]}"/>
<!-- Adam et Ali -->
<img alt="Adam" class="calque adam-ch03" src="${chapter.contenu.scenes[0].images[2]}"/>
<img alt="Ali" class="calque ali-ch03" src="${chapter.contenu.scenes[0].images[3]}"/>
</div>
<!-- Dialogues -->
<div class="dialogue dialogue-scene1-ch03">
<img alt="Cadre de dialogue" class="box-image" src="${chapter.contenu.scenes[0].images[4]}"/>
<div class="replique replique-scene1-ch03">
<span class="nom">${chapter.texte[0][0].nom}</span>
<p class="texte">${chapter.texte[0][0].texte}</p>
</div>
<div class="replique replique-scene1-ch03">
<span class="nom">${chapter.texte[0][1].nom}</span>
<p class="texte">${chapter.texte[0][1].texte}</p>
</div>
<div class="replique replique-scene1-ch03">
<span class="nom">${chapter.texte[0][2].nom}</span>
<p class="texte">${chapter.texte[0][2].texte}</p>
</div>
<div class="replique replique-scene1-ch03">
<span class="nom">${chapter.texte[0][3].nom}</span>
<p class="texte">${chapter.texte[0][3].texte}</p>
</div>
</div>
</div>
</div>
<div class="scene-conteneur" id="scene2-ch03">
<div class="scene">
<div class="images">
<!-- Intérieur de la chambre -->
<img alt="Intérieur de la chambre 17" class="calque fond" src="${chapter.contenu.scenes[1].images[0]}"/>
<!-- Adam avec sa lampe -->
<img alt="Adam avec une lampe torche" class="calque adam-scene2-ch03" src="${chapter.contenu.scenes[1].images[1]}"/>
</div>
<!-- Dernier dialogue -->
<div class="dialogue dialogue-scene2-ch03">
<img alt="Cadre de dialogue" class="box-image" src="${chapter.contenu.scenes[1].images[2]}"/>
<div class="replique replique-scene2-ch03">
<span class="nom">${chapter.texte[1][0].nom}</span>
<p class="texte">${chapter.texte[1][0].texte}</p>
</div>
</div>
</div>
</div>
  `;
}



export function animate(section) {
  const scene1 = section.querySelector("#scene1-ch03");
  const mm = gsap.matchMedia();

  // Anime les scènes si les animations sont autorisées
  mm.add("(prefers-reduced-motion: no-preference)", () => {

    // Le titre du chapitre disparaît avec le scroll
    gsap.to(".titre-intro-ch03", {
      opacity: 0,
      scrollTrigger: {
        trigger: ".intro-ch03",
        start: "top top",
        end: "+=100%",
        pin: true,
        scrub: 1
      }
    });

    // Le numéro 17 grandit automatiquement à l'arrivée
    gsap.from(".numero-ch03", {
      scale: 0.7,
      duration: 1.2,
      ease: "power1.out",
      scrollTrigger: {
        trigger: scene1,
        start: "top center",
        toggleActions: "play none none reverse"
      }
    });

    // SCÈNE 1 : Ali et Adam montent avec le scroll
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: scene1,
        start: "top top",
        end: "+=210%",
        pin: true,
        scrub: 1
      }
    });

    tl.from(".adam-ch03", {
      yPercent: 115,
      duration: 1.2,
      ease: "none"
    })
    .from(".ali-ch03", {
      yPercent: 115,
      duration: 1.2,
      ease: "none"
    }, "<");

    // La boîte de dialogue apparaît
    tl.to(".dialogue-scene1-ch03", {
      opacity: 1,
      duration: 0.3
    });

    // Les quatre répliques apparaissent une par une
    const repliques = document.querySelectorAll(".replique-scene1-ch03");
    repliques.forEach((replique, index) => {
      tl.to(replique, { opacity: 1, duration: 0.3 });
      tl.to(replique, { opacity: 1, duration: 1.5 });
      if (index < repliques.length - 1) {
        tl.to(replique, { opacity: 0, duration: 0.3 });
      }
    });

    // SCÈNE 2 : Adam arrive avec sa lampe
    const tl2 = gsap.timeline({
      scrollTrigger: {
        trigger: "#scene2-ch03",
        start: "top top",
        end: "+=120%",
        pin: true,
        scrub: 1
      }
    });

    tl2.from(".adam-scene2-ch03", {
      yPercent: 115,
      duration: 1.2,
      ease: "none"
    });

    // Adam parle une seule fois
    tl2.to(".dialogue-scene2-ch03", { opacity: 1, duration: 0.3 });
    tl2.to(".replique-scene2-ch03", { opacity: 1, duration: 0.3 });
    tl2.to(".replique-scene2-ch03", { opacity: 1, duration: 1.5 });
  });
}
