/* CHAPITRE 4 — L'enregistrement */

// Construit les deux scènes avec les données du JSON
export function createMedia(chapter) {
  const images1 = chapter.contenu.scenes[0].images;
  const images2 = chapter.contenu.scenes[1].images;
  return `
    <div class="intro-recit">
      <div class="titre-intro-recit">
        <p>CHAPITRE ${chapter.numero}</p>
        <h2>${chapter.titre}</h2>
      </div>
    </div>
    <!-- SCÈNE 1 : la cassette sur le bureau -->
    <div class="scene scene-recit" id="scene1-ch04">
      <div class="images images-recit">
        <img class="calque fond" src="${images1[0]}" alt="Bureau de surveillance">
        <img class="calque cassette-ch04" src="${images1[1]}" alt="Cassette VHS">
        <img class="calque main-ch04" src="${images1[2]}" alt="Main qui récupère la cassette">
      </div>
      <div class="dialogue dialogue-recit">
      <img class="box-image" src="${images1[3]}" alt="Cadre de dialogue">
      ${chapter.texte[0].map((replique) => `
        <div class="replique">
          <span class="nom">${replique.nom}</span>
          <p class="texte">${replique.texte}</p>
        </div>`).join("")}
    </div>
      <div class="voile-recit voile-fin-recit"></div>
    </div>

    <!-- SCÈNE 2 : ils regardent l'enregistrement -->
    <div class="scene scene-recit" id="scene2-ch04">
      <div class="images images-recit">
        <img class="calque fond" src="${images2[0]}" alt="Poste de surveillance">
        <!-- Le monstre est placé dans l'écran du poste -->
        <img class="calque monstre-ecran-ch04" src="${images2[2]}" alt="Silhouette sur l'enregistrement">
        <img class="calque adam-ecran-ch04" src="${images2[3]}" alt="Adam regarde l'écran">
        <div class="calque ali-ecran-ch04">
          <img class="ali-normal-ch04" src="${images2[4]}" alt="Ali regarde l'écran">
          <img class="ali-tourne-ch04" src="${images2[5]}" alt="Ali détourne la tête">
        </div>

      </div>
        <!-- Deux cadrages identiques, seul le monstre change -->
        <div class="split-ch04">
          <div class="pov-ch04">
            <img class="fond" src="${images2[1]}" alt="Couloir vu par Adam">
            <img class="calque monstre-pov-ch04" src="${images2[2]}" alt="Le monstre est toujours là">
            <p class="pov-adam-ch04">POV ADAM</p>
          </div>
          <div class="pov-ch04">
            <img class="fond" src="${images2[1]}" alt="Même couloir vu par Ali, sans monstre">
            <p class="pov-ali-ch04">POV ALI</p>
          </div>
        </div>
      <div class="dialogue dialogue-recit">
      <img class="box-image" src="${images2[6]}" alt="Cadre de dialogue">
      ${chapter.texte[1].map((replique) => `
        <div class="replique">
          <span class="nom">${replique.nom}</span>
          <p class="texte">${replique.texte}</p>
        </div>`).join("")}
    </div>
      <div class="voile-recit voile-debut-recit"></div>
      <div class="voile-recit voile-fin-recit"></div>
    </div>`;
}

export function animate(section) {
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const scene1 = section.querySelector("#scene1-ch04");
    const scene2 = section.querySelector("#scene2-ch04");

    // SCÈNE 1 : la cassette grandit légèrement
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: scene1,
        start: "top top",
        end: "+=270%",
        pin: true,
        scrub: 1
      }
    });
    tl.to(scene1.querySelector(".cassette-ch04"), { scale: 1.12, duration: 1, ease: "none" });
    chapterReplies(scene1, tl, 0, 4);

    // La main entre par le bas à gauche et saisit la cassette
    tl.from(scene1.querySelector(".main-ch04"), { xPercent: -110, yPercent: 35, duration: 1.3, ease: "none" })
      .to(scene1.querySelector(".cassette-ch04"), { opacity: 0, duration: 0.35 })
      .to(scene1.querySelector(".main-ch04"), { xPercent: -110, yPercent: 35, duration: 0.8 }, "<")
      .to(scene1.querySelector(".voile-fin-recit"), { opacity: 1, duration: 0.8 });

    // SCÈNE 2 : l'écran apparaît depuis le noir
    const tl2 = gsap.timeline({
      scrollTrigger: {
        trigger: scene2,
        start: "top top",
        end: "+=410%",
        pin: true,
        scrub: 1
      }
    });
    tl2.to(scene2.querySelector(".voile-debut-recit"), { opacity: 0, duration: 0.8 });
    // Adam et Ali grossissent quand ils parlent
    const personnages = [".adam-ecran-ch04", ".ali-ecran-ch04"];
    chapterReplies(scene2, tl2, 0, 2, personnages);

    // Ali détourne la tête, puis regarde de nouveau l'écran
    tl2.to(scene2.querySelector(".ali-normal-ch04"), { opacity: 0, duration: 0.4 })
      .to(scene2.querySelector(".ali-tourne-ch04"), { opacity: 1, duration: 0.4 }, "<")
      .to(scene2.querySelector(".ali-tourne-ch04"), { opacity: 1, duration: 0.8 })
      .to(scene2.querySelector(".ali-tourne-ch04"), { opacity: 0, duration: 0.4 })
      .to(scene2.querySelector(".ali-normal-ch04"), { opacity: 1, duration: 0.4 }, "<")
      // Les deux points de vue apparaissent
      .to(scene2.querySelector(".split-ch04"), { opacity: 1, duration: 0.65 });
    // Dans le split screen, souligne le POV de celui qui parle
    const pointsDeVue = [".pov-ali-ch04", ".pov-adam-ch04", ".pov-ali-ch04", ".pov-adam-ch04"];
    chapterReplies(scene2, tl2, 2, 6, pointsDeVue);

    // Laisse le split screen visible, puis fondu au noir
    tl2.to(scene2.querySelector(".split-ch04"), { opacity: 1, duration: 1.3 })
      .to(scene2.querySelector(".voile-fin-recit"), { opacity: 1, duration: 1 });
  });
}

// Joue uniquement les répliques voulues, dans l'ordre
function chapterReplies(scene, tl, debut, fin, personnages) {
  scene.querySelectorAll(".replique").forEach((replique, index) => {
    if (index >= debut && index < fin) {
      // Choisit le personnage ou le nom si personne n'est visible
      if (personnages) {
        showReply(tl, scene, index, scene.querySelector(personnages[index - debut]));
      } else {
        showReply(tl, scene, index);
      }
    }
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
