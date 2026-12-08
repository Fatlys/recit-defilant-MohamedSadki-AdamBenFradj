/* CHAPITRE 5 — Le reflet interdit */

export function createMedia(chapter) {
  const images = chapter.contenu.scenes[0].images;
  return `
    <div class="intro-recit">
      <div class="titre-intro-recit">
        <p>CHAPITRE ${chapter.numero}</p>
        <h2>${chapter.titre}</h2>
      </div>
    </div>
    <div class="scene scene-recit" id="scene-ch05">
      <div class="images images-recit">
        <img class="calque fond" src="${images[0]}" alt="Couloir vide">
        <img class="calque fond monstre-ch05" src="${images[1]}" alt="Monstre dans le couloir">
        <div class="calque ali-ch05">
          <img class="pose-ch05 base-ch05" src="${images[2]}" alt="Ali face au monstre">
          <img class="pose-ch05 camera-transition-ch05" src="${images[3]}" alt="Ali sort son appareil">
          <img class="pose-ch05 camera-ch05" src="${images[4]}" alt="Ali prend une photo">
          <img class="pose-ch05 photo-transition-ch05" src="${images[5]}" alt="Ali sort la photo">
          <img class="pose-ch05 photo-ch05" src="${images[6]}" alt="Ali montre la photo au monstre">
        </div>
        <div class="flash-ch05"></div>
      </div>
      <div class="dialogue dialogue-recit dialogue-ch05">
        <img class="box-image" src="${images[7]}" alt="Cadre de dialogue">
        ${chapter.texte[0].map((replique) => `
          <div class="replique">
            <span class="nom">${replique.nom}</span>
            <p class="texte">${replique.texte}</p>
          </div>`).join("")}
      </div>
    </div>`;
}

export function animate(section) {
  const q = gsap.utils.selector(section);
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section.querySelector("#scene-ch05"),
        start: "top top",
        end: "+=380%",
        pin: true,
        scrub: 1
      }
    });
    const repliques = q(".replique");

    // Ali arrive par le bas.
    tl.from(q(".ali-ch05"), { yPercent: 110, duration: 1.2, ease: "none" });
    tl.to(q(".dialogue-ch05"), { opacity: 1, duration: 0.3 });
    tl.to(repliques[0], { opacity: 1, duration: 0.3 })
      .to(repliques[0], { opacity: 1, duration: 2 })
      .to(repliques[0], { opacity: 0, duration: 0.3 })
      .to(repliques[1], { opacity: 1, duration: 0.3 })
      .to(repliques[1], { opacity: 1, duration: 2 })
      .to(repliques[1], { opacity: 0, duration: 0.3 });

    // Ali sort son appareil, puis prend une photo.
    tl.to(q(".base-ch05"), { opacity: 0, duration: 0.25 })
      .to(q(".camera-transition-ch05"), { opacity: 1, duration: 0.25 }, "<")
      .to(q(".camera-transition-ch05"), { opacity: 0, duration: 0.25 })
      .to(q(".camera-ch05"), { opacity: 1, duration: 0.25 }, "<")
      .to(q(".flash-ch05"), { opacity: 1, duration: 0.12 })
      .to(q(".flash-ch05"), { opacity: 0, duration: 0.35 });

    // Ali sort la photo et la montre au monstre.
    tl.to(q(".camera-ch05"), { opacity: 0, duration: 0.25 })
      .to(q(".photo-transition-ch05"), { opacity: 1, duration: 0.25 }, "<")
      .to(q(".photo-transition-ch05"), { opacity: 0, duration: 0.25 })
      .to(q(".photo-ch05"), { opacity: 1, duration: 0.25 }, "<")
      .to(repliques[2], { opacity: 1, duration: 0.3 })
      .to(repliques[2], { opacity: 1, duration: 1.4 })
      .to(repliques[2], { opacity: 0, duration: 0.3 });

    // Le fond vide apparaît sous le fond avec le monstre.
    tl.to(q(".monstre-ch05"), { opacity: 0, duration: 1.2 })
      .to(repliques[3], { opacity: 1, duration: 0.3 })
      .to(repliques[3], { opacity: 1, duration: 2 });
  });
}
