/* ANIMATIONS DU CHAPITRE 2 */

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `<div class="foret"></div>`;
}


export function animate(section) {
  // Cherche les éléments uniquement dans ce chapitre
  const q = gsap.utils.selector(section);
  const mm = gsap.matchMedia();

  // Lance les animations seulement si le mouvement est permis
  mm.add("(prefers-reduced-motion: no-preference)", () => {

    // INTRO : le titre apparaît, puis disparaît au scroll
    gsap.from(".intro-ch02 p", { opacity: 0, y: 20, duration: 1 });
    gsap.to(".titre-intro-ch02", {
      opacity: 0,
      scrollTrigger: {
        trigger: ".intro-ch02",
        start: "top top",
        end: "+=100%",
        pin: true,
        scrub: 1
      }
    });

    // SCÈNE 1 : le couloir et les personnages
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: q(".scene-ch02")[0],
        start: "top top",
        end: "+=500%",
        pin: true,
        scrub: 1
      }
    });

    // Adam et Ali montent ensemble
    tl.from(q(".adam-ch02"), { yPercent: 115, duration: 1.2, ease: "none" })
      .from(q(".ali-ch02"), { yPercent: 115, duration: 1.2, ease: "none" }, "<")
      // Le couloir apparaît après eux
      .from(q(".scene-ch02 .fond"), { opacity: 0, duration: 1.3, ease: "none" })
      // La boîte de dialogue arrive
      .to(q(".dialogue-scene1-ch02"), { opacity: 1, duration: 0.35 });

    // 6 dialogues dans l'ordre
    const repliques = q(".replique-scene1-ch02");
    const personnages = [".adam-ch02", ".ali-ch02", ".adam-ch02", ".ali-ch02", ".adam-ch02", ".ali-ch02"];

    repliques.forEach((replique, index) => {
      // Adam prend son appareil après les premières répliques
      if (index === 2) {
        tl.to(q(".adam-sans-ch02"), { opacity: 0, duration: 0.2 })
          .to(q(".adam-camera-ch02"), { opacity: 1, duration: 0.2 }, "<");
      }

      // Flash quand Adam photographie
      if (index === 3) {
        tl.to(q(".flash-ch02"), { opacity: 0.85, duration: 0.12 })
          .to(q(".clic-ch02"), { opacity: 1, duration: 0.12 }, "<")
          .to(q(".flash-ch02"), { opacity: 0, duration: 0.3 })
          .to(q(".clic-ch02"), { opacity: 0, duration: 0.3 }, "<");
      }

      // Adam regarde la photo
      if (index === 4) {
        tl.to(q(".adam-camera-ch02"), { opacity: 0, duration: 0.2 })
          .to(q(".adam-photo-ch02"), { opacity: 1, duration: 0.2 }, "<");
      }

      // Ali change de pose
      if (index === 5) {
        tl.to(q(".ali-regarde-ch02"), { opacity: 0, duration: 0.2 })
          .to(q(".ali-interoge-ch02"), { opacity: 1, duration: 0.2 }, "<");
      }

      // Celui qui parle grossit un peu
      tl.to(q(personnages[index]), { scale: 1.05, duration: 0.3 })
        .to(replique, { opacity: 1, duration: 0.3 }, "<")
        .to(replique, { opacity: 1, duration: 1.6 });

      if (index < repliques.length - 1) {
        // Il reprend sa taille et sa phrase disparaît
        tl.to(replique, { opacity: 0, duration: 0.3 })
          .to(q(personnages[index]), { scale: 1, duration: 0.3 }, "<");
      }
    });

    // À la fin de la scène 1 : fondu vers le noir
    tl.to(q(".voile-scene1-ch02"), { opacity: 1, duration: 1, ease: "none" });

    // SCÈNE 2 : le même couloir réapparaît depuis le noir
    const tl2 = gsap.timeline({
      scrollTrigger: {
        trigger: q(".scene-photos-ch02")[0],
        start: "top top",
        end: "+=300%",
        pin: true,
        scrub: 1
      }
    });

    // Le voile noir disparaît
    tl2.to(q(".voile-scene2-ch02"), { opacity: 0, duration: 1 })
      // Adam et Ali apparaissent (les bonnes images)
      .from(q(".adam-photo-scene4"), { yPercent: 60, opacity: 0, duration: 0.9 })
      .from(q(".ali-photo-scene4"), { yPercent: 60, opacity: 0, duration: 0.9 }, "<")
      // Polaroid au centre
      .fromTo(q(".polaroid-ch02"), { yPercent: 20, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6 })
      // La première photo reste visible
      .to(q(".photo-loin-ch02"), { opacity: 1, duration: 1.2 })
      // Deuxième photo : le monstre s'est rapproché
      .to(q(".photo-loin-ch02"), { opacity: 0, duration: 0.4 })
      .to(q(".photo-milieu-ch02"), { opacity: 1, duration: 0.4 }, "<")
      .to(q(".photo-milieu-ch02"), { opacity: 1, duration: 1.2 })
      // Troisième photo : le monstre est très proche
      .to(q(".photo-milieu-ch02"), { opacity: 0, duration: 0.4 })
      .to(q(".photo-proche-ch02"), { opacity: 1, duration: 0.4 }, "<")
      .to(q(".photo-proche-ch02"), { opacity: 1, duration: 1.2 })
      // Les deux amis réagissent
      .to(q(".dialogue-photos-ch02"), { opacity: 1, duration: 0.3 })
      .to(q(".adam-photo-scene4"), { scale: 1.05, duration: 0.3 })
      .to(q(".replique-photo-ch02")[0], { opacity: 1, duration: 0.3 }, "<")
      .to(q(".replique-photo-ch02")[0], { opacity: 1, duration: 1.7 })
      .to(q(".replique-photo-ch02")[0], { opacity: 0, duration: 0.3 })
      .to(q(".adam-photo-scene4"), { scale: 1, duration: 0.3 }, "<")
      .to(q(".ali-photo-scene4"), { scale: 1.05, duration: 0.3 }, "<")
      .to(q(".replique-photo-ch02")[1], { opacity: 1, duration: 0.3 }, "<")
      .to(q(".replique-photo-ch02")[1], { opacity: 1, duration: 1.7 })
      .to(q(".ali-photo-scene4"), { scale: 1, duration: 0.3 });
  });
}
