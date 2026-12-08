/* ANIMATIONS DU CHAPITRE 2 */

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  const images1 = chapter.contenu.scenes[0].images;
  const images2 = chapter.contenu.scenes[1].images;
  return `
<div class="intro-ch02">
<div class="titre-intro-ch02">
<p>CHAPITRE ${chapter.numero}</p>
<h1>${chapter.titre}</h1>
</div>
</div>


<!-- SCÈNE 1 : dans le couloir -->


<div class="scene scene-ch02">
<div class="images images-ch02">
<!-- Même couloir pour les deux scènes -->
<img alt="Couloir de l'hôpital abandonné" class="calque fond fond-couloir-ch02" src="${images1[0]}"/>
<!-- Adam : les trois images sont au même endroit -->
<div class="personnage-ch02 adam-ch02">
<img alt="Adam, avec des tresses" class="pose-ch02 adam-sans-ch02" src="${images1[1]}"/>
<img alt="" class="pose-ch02 adam-camera-ch02" src="${images1[2]}"/>
<img alt="" class="pose-ch02 adam-photo-ch02" src="${images1[3]}"/>
</div>
<!-- Ali : casquette, à droite -->
<div class="personnage-ch02 ali-ch02">
<img alt="Ali, avec une casquette" class="pose-ch02 ali-regarde-ch02" src="${images1[4]}"/>
<img alt="" class="pose-ch02 ali-interoge-ch02" src="${images1[5]}"/>
</div>
<!-- Flash de la caméra -->
<div class="flash-ch02"></div>
<p class="clic-ch02">CLIC !</p>
</div>
<!-- Dialogues de la scène 1 -->
<div class="dialogue dialogue-ch02 dialogue-scene1-ch02">
<img alt="Cadre de dialogue" class="box-image" src="${images1[6]}"/>
<div class="replique replique-scene1-ch02">
<span class="nom-ch02">${chapter.texte[0][0].nom}</span>
<p class="texte-ch02">${chapter.texte[0][0].texte}</p>
</div>
<div class="replique replique-scene1-ch02">
<span class="nom-ch02">${chapter.texte[0][1].nom}</span>
<p class="texte-ch02">${chapter.texte[0][1].texte}</p>
</div>
<div class="replique replique-scene1-ch02">
<span class="nom-ch02">${chapter.texte[0][2].nom}</span>
<p class="texte-ch02">${chapter.texte[0][2].texte}</p>
</div>
<div class="replique replique-scene1-ch02">
<span class="nom-ch02">${chapter.texte[0][3].nom}</span>
<p class="texte-ch02">${chapter.texte[0][3].texte}</p>
</div>
<div class="replique replique-scene1-ch02">
<span class="nom-ch02">${chapter.texte[0][4].nom}</span>
<p class="texte-ch02">${chapter.texte[0][4].texte}</p>
</div>
<div class="replique replique-scene1-ch02">
<span class="nom-ch02">${chapter.texte[0][5].nom}</span>
<p class="texte-ch02">${chapter.texte[0][5].texte}</p>
</div>
</div>
<!-- L'écran devient noir à la fin, pour la transition -->
<div class="voile-ch02 voile-scene1-ch02"></div>
</div>


<!-- SCÈNE 2 DU CHAPITRE 2 : les photos (scène 4 du storyboard) -->


<div class="scene scene-photos-ch02">
<div class="images images-photos-ch02">
<!-- Exactement la même image, même position -->
<img alt="" class="calque fond fond-couloir-ch02" src="${images2[0]}"/>
<!-- Adam avec ses tresses, à gauche -->
<div class="perso-photo-ch02 adam-photo-scene4">
<img alt="Adam regarde la photo au centre" src="${images2[1]}"/>
</div>
<!-- Ali avec sa casquette, à droite -->
<div class="perso-photo-ch02 ali-photo-scene4">
<img alt="Ali regarde la photo au centre avec inquiétude" src="${images2[2]}"/>
</div>
<!-- Le cadre Polaroid ne bouge pas, les images changent dedans -->
<div class="polaroid-ch02">
<img alt="Monstre loin dans le couloir" class="photo-monstre-ch02 photo-loin-ch02" src="${images2[3]}"/>
<img alt="Monstre plus proche" class="photo-monstre-ch02 photo-milieu-ch02" src="${images2[4]}"/>
<img alt="Monstre tout près" class="photo-monstre-ch02 photo-proche-ch02" src="${images2[5]}"/>
<img alt="" class="cadre-polaroid-ch02" src="${images2[6]}"/>
</div>
</div>
<!-- Dialogues de la scène 2 -->
<div class="dialogue dialogue-ch02 dialogue-photos-ch02">
<img alt="Cadre de dialogue" class="box-image" src="${images2[7]}"/>
<div class="replique replique-photo-ch02">
<span class="nom-ch02">${chapter.texte[1][0].nom}</span>
<p class="texte-ch02">${chapter.texte[1][0].texte}</p>
</div>
<div class="replique replique-photo-ch02">
<span class="nom-ch02">${chapter.texte[1][1].nom}</span>
<p class="texte-ch02">${chapter.texte[1][1].texte}</p>
</div>
</div>
<!-- Noir au début de la scène 2 -->
<div class="voile-ch02 voile-scene2-ch02"></div>
</div>


<!-- Quand les animations sont désactivées : on peut lire les 3 photos -->


<div class="photos-fixes-ch02">
<p>Sur les trois photos, le monstre se rapproche de plus en plus.</p>
<img alt="Monstre loin" src="${images2[3]}"/>
<img alt="Monstre plus proche" src="${images2[4]}"/>
<img alt="Monstre très proche" src="${images2[5]}"/>
</div>


  `;
}


export function animate(section) {
  // Cherche les éléments uniquement dans ce chapitre
  const q = gsap.utils.selector(section);
  const mm = gsap.matchMedia();

  // Lance les animations seulement si le mouvement est permis
  mm.add("(prefers-reduced-motion: no-preference)", () => {

    // INTRO : le titre apparaît, puis disparaît au scroll
    gsap.from(q(".intro-ch02 p"), { opacity: 0, y: 20, duration: 1 });
    gsap.to(q(".titre-intro-ch02"), {
      opacity: 0,
      scrollTrigger: {
        trigger: q(".intro-ch02")[0],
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
