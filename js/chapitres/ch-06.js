/* CHAPITRE 6 — La fuite */

export function createMedia(chapter) {
  const images = chapter.contenu.scenes[0].images;
  return `
    <div class="intro-recit">
      <div class="titre-intro-recit">
        <p>CHAPITRE ${chapter.numero}</p>
        <h2>${chapter.titre}</h2>
      </div>
    </div>
    <div class="scene scene-recit" id="scene1-ch06">
      <div class="images images-recit">
        <img class="calque fond couloir-ch06" src="${images[0]}" alt="Couloir de l'hôpital">
        <img class="calque monstre-ch06" src="${images[1]}" alt="Monstre au fond du couloir">
        <img class="calque adam-course-ch06" src="${images[2]}" alt="Adam court vers la sortie">
        <img class="calque ali-course-ch06" src="${images[3]}" alt="Ali court derrière Adam">
      </div>
      <div class="dialogue dialogue-recit">
      <img class="box-image" src="${images[4]}" alt="Cadre de dialogue">
      ${chapter.texte[0].map((replique) => `
        <div class="replique">
          <span class="nom">${replique.nom}</span>
          <p class="texte">${replique.texte}</p>
        </div>`).join("")}
    </div>
      <div class="voile-recit voile-fin-recit"></div>
    </div>`;
}

export function animate(section) {
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const scene = section.querySelector("#scene1-ch06");
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: scene,
        start: "top top",
        end: "+=310%",
        pin: true,
        scrub: 1
      }
    });
    const adam = scene.querySelector(".adam-course-ch06");
    const ali = scene.querySelector(".ali-course-ch06");
    const monstre = scene.querySelector(".monstre-ch06");

    // Le monstre est caché pendant la fuite
    gsap.set(monstre, { opacity: 0 });

    // Le couloir apparaît et les deux amis courent vers la droite
    tl.from(scene.querySelector(".couloir-ch06"), { opacity: 0, duration: 0.7 })
      .from(adam, { xPercent: -45, opacity: 0, duration: 0.9 })
      .from(ali, { xPercent: -45, opacity: 0, duration: 0.9 }, "<0.15");

    // Celui qui parle grossit, comme au chapitre 2
    const personnages = [adam, ali, ali, adam];
    scene.querySelectorAll(".replique").forEach((replique, index) => {
      showReply(tl, scene, index, personnages[index]);
      tl.to(adam, { xPercent: (index + 1) * 5, duration: 0.35, ease: "none" })
        .to(ali, { xPercent: (index + 1) * 5, duration: 0.35, ease: "none" }, "<");
    });

    // Ils sortent entièrement du cadre avant l'apparition du monstre
    tl.to(adam, { xPercent: 220, duration: 1.2, ease: "none" })
      .to(ali, { xPercent: 370, duration: 1.4, ease: "none" }, "<0.15")
      .to(adam, { opacity: 0, duration: 0.1 })
      .to(ali, { opacity: 0, duration: 0.1 }, "<");

    // Petit effet glitch : mouvements courts et opacité, sans flash blanc
    tl.fromTo(monstre, { xPercent: -6, opacity: 0 },
      { xPercent: 4, opacity: 0.7, duration: 0.25, ease: "none" })
      .to(monstre, { xPercent: -3, opacity: 0.45, duration: 0.2, ease: "none" })
      .to(monstre, { xPercent: 0, opacity: 1, duration: 0.3, ease: "none" })
      // Le monstre reste seul dans le couloir
      .to(monstre, { scale: 1.12, duration: 1.4, ease: "none" })
      .to(scene.querySelector(".voile-fin-recit"), { opacity: 1, duration: 0.9 });
  });
}

// Affiche la boîte et agrandit un peu celui qui parle
// Si aucun personnage n'est visible, agrandit son nom
function showReply(tl, scene, index, personnage) {
  const box = scene.querySelector(".dialogue");
  const reply = scene.querySelectorAll(".replique")[index];
  if (!personnage) {
    personnage = reply.querySelector(".nom");
  }

  // Le personnage grossit pendant que sa phrase apparaît
  tl.to(box, { opacity: 1, duration: 0.25, ease: "none" })
    .to(reply, { opacity: 1, duration: 0.25, ease: "none" }, "<")
    .to(personnage, { scale: 1.05, duration: 0.25 }, "<")
    // Laisse le temps de lire
    .to(reply, { opacity: 1, duration: 1.8, ease: "none" })
    // Le texte disparaît et le personnage reprend sa taille
    .to(reply, { opacity: 0, duration: 0.25, ease: "none" })
    .to(box, { opacity: 0, duration: 0.25, ease: "none" }, "<")
    .to(personnage, { scale: 1, duration: 0.25 }, "<");
}
