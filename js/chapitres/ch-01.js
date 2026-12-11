
/* ANIMATIONS DU CHAPITRE 1 */

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  return `
<div class="intro-ch01">
<div class="titre-intro-ch01">
<p>CHAPITRE ${chapter.numero}</p>
<h1>${chapter.titre}</h1>
</div>
</div>
<div class="scene-conteneur" id="scene1-ch01">
<div class="scene scene-ch01">
<!-- Les images -->
<div class="images images-ch01">
<!-- Fond -->
<img alt="Forêt de nuit" class="calque calque-ch01 fond fond-ch01" src="${chapter.contenu.scenes[0].images[0]}"/>
<!-- Hôpital -->
<img alt="Hôpital abandonné" class="calque calque-ch01 hopital-ch01" src="${chapter.contenu.scenes[0].images[1]}"/>
<!-- Sol -->
<img alt="" class="calque calque-ch01 sol-ch01" src="${chapter.contenu.scenes[0].images[2]}"/>
<!-- Arbre gauche -->
<img alt="" class="calque calque-ch01 arbre-gauche-ch01" src="${chapter.contenu.scenes[0].images[3]}"/>
<!-- Arbre droit -->
<img alt="" class="calque calque-ch01 arbre-droit-ch01" src="${chapter.contenu.scenes[0].images[4]}"/>
<!-- Adam -->
<img alt="Adam" class="calque calque-ch01 adam-ch01" src="${chapter.contenu.scenes[0].images[5]}"/>
<!-- Ali -->
<img alt="Ali" class="calque calque-ch01 ali-ch01" src="${chapter.contenu.scenes[0].images[6]}"/>
</div>
<!-- Boîte de dialogue -->
<div class="dialogue dialogue-ch01">
<img alt="Cadre de dialogue" class="box-image box-image-ch01" src="${chapter.contenu.scenes[0].images[7]}"/>
<!-- Dialogue 1 -->
<div class="replique replique-ch01">
<span class="nom nom-ch01">${chapter.texte[0][0].nom}</span>
<p class="texte texte-ch01">${chapter.texte[0][0].texte}</p>
</div>
<!-- Dialogue 2 -->
<div class="replique replique-ch01">
<span class="nom nom-ch01">${chapter.texte[0][1].nom}</span>
<p class="texte texte-ch01">${chapter.texte[0][1].texte}</p>
</div>
<!-- Dialogue 3 -->

<!-- Dialogue 4 -->

<!-- Dialogue 5 -->
<div class="replique replique-ch01">
<span class="nom nom-ch01">${chapter.texte[0][2].nom}</span>
<p class="texte texte-ch01">${chapter.texte[0][2].texte}</p>
</div>
<!-- Dialogue 6 -->
<div class="replique replique-ch01">
<span class="nom nom-ch01">${chapter.texte[0][3].nom}</span>
<p class="texte texte-ch01">${chapter.texte[0][3].texte}</p>
</div>
</div>
</div>
</div>
<div class="scene-conteneur" id="scene2-ch01">
<div class="scene">
<!-- Les images -->
<div class="images">
<!-- Fond -->
<img alt="Intérieur de l'hôpital" class="calque fond" src="${chapter.contenu.scenes[1].images[0]}"/>
<!-- Ali -->
<img alt="Ali" class="calque ali-scene2" src="${chapter.contenu.scenes[1].images[1]}"/>
<!-- Adam -->
<img alt="Adam" class="calque adam-scene2" src="${chapter.contenu.scenes[1].images[2]}"/>
</div>
<!-- Boîte de dialogue -->
<div class="dialogue dialogue-scene2">
<img alt="Cadre de dialogue" class="box-image" src="${chapter.contenu.scenes[1].images[3]}"/>
<!-- Ali parle -->
<div class="replique replique-scene2">
<span class="nom">${chapter.texte[1][0].nom}</span>
<p class="texte">${chapter.texte[1][0].texte}</p>
</div>
<!-- Adam répond -->
<div class="replique replique-scene2">
<span class="nom">${chapter.texte[1][1].nom}</span>
<p class="texte">${chapter.texte[1][1].texte}</p>
</div>
</div>
</div>
</div>
  `;
}

export function animate(section) {
  const scene1 = section.querySelector("#scene1-ch01");

  // Cherche les éléments de la scène 1
  const q = gsap.utils.selector(section);

  // Vérifie les préférences d'animation
  const mm = gsap.matchMedia();

  // Lance les animations si elles sont autorisées
  mm.add("(prefers-reduced-motion: no-preference)", () => {

    // INTRODUCTION DU CHAPITRE 1

    // Le titre disparaît avec le scroll
    gsap.to(".titre-intro-ch01", {
      opacity: 0,
      scrollTrigger: {
        trigger: ".intro-ch01", 
        start: "top top",
        end: "+=100%",
        pin: true,
        scrub: true,
        markers: false
      }
    });


    // SCENE 1

    // Animation contrôlée par le scroll
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: scene1,
        start: "top top",
        end: "+=220%",
        pin: true,
        scrub: 1,
        markers: false
      }
    });

    

    // L'hopital monte
    tl.from(q(".hopital-ch01"), {
      yPercent: 85,
      duration: 2,
      ease: "none"
    })

    // arbre gauche arrive
    .from(q(".arbre-gauche-ch01"), {
      xPercent: -100,
      duration: 1.3,
      ease: "none"
    }, "-=0.3")

    // arbre droit arrive en même temps
    .from(q(".arbre-droit-ch01"), {
      xPercent: 100,
      duration: 1.3,
      ease: "none"
    }, "<")

    // Adam monte
    .from(q(".adam-ch01"), {
      yPercent: 115,
      duration: 1.2,
      ease: "none"
    }, "-=0.3")

    // Ali monte
    .from(q(".ali-ch01"), {
      yPercent: 115,
      duration: 1.2,
      ease: "none"
    }, "-=0.3");

    // Affiche la boite de dialogue
    tl.to(q(".dialogue-ch01"), {
      opacity: 1,
      duration: 0.35,
      ease: "none"
    });

    // Recup les dialogues
    const repliques = q(".replique-ch01");

    // Affiche les dialogues un par un
    repliques.forEach((replique, index) => {

      // Affiche le dialogue
      tl.to(replique, {
        opacity: 1,
        duration: 0.35,
        ease: "none"
      });

      // Cache le dialogue sauf si cest le dernier
      if (index < repliques.length - 1) {

        // Laisse le temps de lire
        tl.to(replique, {
          opacity: 1,
          duration: 1.6,
          ease: "none"
        })

        // Cache le dialogue
        .to(replique, {
          opacity: 0,
          duration: 0.35,
          ease: "none"

        
        });
        
      }
    });

    


    // SCENE 2

    // Cherche la scène 2
    const scene2 = document.querySelector("#scene2-ch01");

    // Animation controlée par le scroll
    const tl2 = gsap.timeline({
      scrollTrigger: {
        trigger: scene2,
        start: "top top",
        end: "+=150%",
        pin: true,
        scrub: 1,
        markers: false
      }
    });

    // Ali et Adam montent en meme temps
    tl2.from(".ali-scene2", {
      yPercent: 115,
      duration: 1.2,
      ease: "none"
    })
    .from(".adam-scene2", {
      yPercent: 115,
      duration: 1.2,
      ease: "none"
    }, "<");

    // Affiche la boite de dialogue
    tl2.to(".dialogue-scene2", {
      opacity: 1,
      duration: 0.35,
      ease: "none"
    });

    // Récup les deux dialogues
    const dialogues2 = document.querySelectorAll(".replique-scene2");

    // Affiche les dialogues un par un
    dialogues2.forEach((dialogue, index) => {

      // Affiche le dialogue
      tl2.to(dialogue, {
        opacity: 1,
        duration: 0.35,
        ease: "none"
      });

      // Cache le premier dialogue
      if (index === 0) {

        // Laisse le temps de lire
        tl2.to(dialogue, {
          opacity: 1,
          duration: 1.6,
          ease: "none"
        })

        // Cache le dialogue
        .to(dialogue, {
          opacity: 0,
          duration: 0.35,
          ease: "none"
        });
      }
    });

  });
}
