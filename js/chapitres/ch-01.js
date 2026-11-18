
/* ANIMATIONS DU CHAPITRE 1 */

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `<div class="foret"></div>`;
}

export function animate(section) {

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
        scrub: 1,
        markers: false
      }
    });


    // SCÈNE 1

    // Animation contrôlée par le scroll
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "+=220%",
        pin: true,
        scrub: 1,
        markers: false
      }
    });

    // L'hôpital monte
    tl.from(q(".hopital-ch01"), {
      yPercent: 85,
      duration: 2,
      ease: "none"
    })

    // L'arbre gauche arrive
    .from(q(".arbre-gauche-ch01"), {
      xPercent: -100,
      duration: 1.3,
      ease: "none"
    }, "<0.5")

    // L'arbre droit arrive en même temps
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
    })

    // Ali monte
    .from(q(".ali-ch01"), {
      yPercent: 115,
      duration: 1.2,
      ease: "none"
    }, "-=0.3");

    // Affiche la boîte de dialogue
    tl.to(q(".dialogue-ch01"), {
      opacity: 1,
      duration: 0.35,
      ease: "none"
    });

    // Récupère les dialogues
    const repliques = q(".replique-ch01");

    // Affiche les dialogues un par un
    repliques.forEach((replique, index) => {

      // Affiche le dialogue
      tl.to(replique, {
        opacity: 1,
        duration: 0.35,
        ease: "none"
      });

      // Cache le dialogue sauf si c'est le dernier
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


    // SCÈNE 2

    // Cherche la scène 2
    const scene2 = document.querySelector("#scene2-ch01");

    // Animation contrôlée par le scroll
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

    // Ali et Adam montent en même temps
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

    // Affiche la boîte de dialogue
    tl2.to(".dialogue-scene2", {
      opacity: 1,
      duration: 0.35,
      ease: "none"
    });

    // Récupère les deux dialogues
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
