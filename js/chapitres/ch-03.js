/* ANIMATIONS DU CHAPITRE 3 */

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `<div class="foret"></div>`;
}



export function animate(section) {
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
        trigger: section,
        start: "top center",
        toggleActions: "play none none reverse"
      }
    });

    // SCÈNE 1 : Ali et Adam montent avec le scroll
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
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
