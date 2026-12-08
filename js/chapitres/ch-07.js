/* CHAPITRE 7 — Le dernier regard */

export function createMedia(chapter) {
  const images = chapter.contenu.scenes[0].images;
  return `
    <div class="intro-recit">
      <div class="titre-intro-recit">
        <p>CHAPITRE ${chapter.numero}</p>
        <h2>${chapter.titre}</h2>
      </div>
    </div>
    <div class="scene scene-recit" id="scene1-ch07">
      <div class="images images-recit">
        <!-- Le monstre est déjà dans la fenêtre du bâtiment -->
        <img class="calque fond hopital-ch07" src="${images[0]}" alt="Hôpital de nuit, silhouette dans la fenêtre éclairée">
        <img class="calque cloture-ch07" src="${images[1]}" alt="Grille de l'hôpital">
        <img class="calque adam-ch07" src="${images[2]}" alt="Adam regarde l'hôpital">
        <div class="calque ali-ch07">
          <img src="${images[3]}" alt="Ali regarde la fenêtre">
        </div>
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
      <!-- Écran final -->
      <div class="fin-ch07">
        <p>Ils avaient quitté l'hôpital.</p>
        <div class="meteo-ch07">
          <div><h2 class="temperature-ch07">—</h2><span>Température extérieure</span></div>
          <div><h2 class="visibilite-ch07">—</h2><span>Visibilité extérieure</span></div>
        </div>
        <p>Mais l'hôpital ne les avait pas oubliés.</p>
        <small class="source-ch07">Source : Open-Meteo — Laval</small>
      </div>
    </div>`;
}

export function animate(section) {
  observeWeather(section);
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const scene = section.querySelector("#scene1-ch07");
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: scene,
        start: "top top",
        end: "+=420%",
        pin: true,
        scrub: 1
      }
    });
    // Le décor apparaît, la grille monte, puis les deux amis arrivent
    tl.from(scene.querySelector(".hopital-ch07"), { opacity: 0, duration: 0.9 })
      .from(scene.querySelector(".cloture-ch07"), { yPercent: 110, duration: 1.2, ease: "none" })
      .from(scene.querySelector(".adam-ch07"), { yPercent: 115, duration: 1.1 })
      .from(scene.querySelector(".ali-ch07"), { yPercent: 115, duration: 1.1 }, "<");

    // Celui qui parle grossit, comme au chapitre 2
    const ali = scene.querySelector(".ali-ch07");
    const adam = scene.querySelector(".adam-ch07");
    const personnages = [ali, adam, ali, adam];

    // Ils pensent avoir réussi à s'échapper
    scene.querySelectorAll(".replique").forEach((replique, index) => {
      if (index < 4) {
        showReply(tl, scene, index, personnages[index]);
      }
    });

    // Petit silence : le regard se dirige vers la fenêtre
    tl.to(scene.querySelector(".hopital-ch07"), { opacity: 1, duration: 0.7 })
      .to(scene.querySelector(".hopital-ch07"), { scale: 1.12, duration: 1.4, ease: "none" })
      .to(scene.querySelector(".cloture-ch07"), { opacity: 0, duration: 1.4 }, "<");
    showReply(tl, scene, 4, ali);
    showReply(tl, scene, 5, adam);

    // Zoom sur la fenêtre, les personnages s'effacent
    tl.to(scene.querySelector(".hopital-ch07"), { scale: 1.8, duration: 1.7, ease: "none" })
      .to(scene.querySelector(".adam-ch07"), { opacity: 0, duration: 1 }, "<")
      .to(scene.querySelector(".ali-ch07"), { opacity: 0, duration: 1 }, "<")
      .set(scene.querySelector(".voile-fin-recit"), { opacity: 1 })
      .set(scene.querySelector(".fin-ch07"), { opacity: 1 })
      // Laisse la météo visible à la fin du récit
      .to(scene.querySelector(".fin-ch07"), { opacity: 1, duration: 1.5 });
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

// API météo : température et visibilité à Laval
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast"
  + "?latitude=45.6066&longitude=-73.7124"
  + "&current=temperature_2m,visibility&timezone=America%2FToronto";

async function loadWeather() {
  const response = await fetch(WEATHER_URL);
  if (!response.ok) {
    throw new Error("Météo introuvable (" + response.status + ")");
  }
  const data = await response.json();
  console.log(data);
  return data.current;
}

// Charge les données quand le chapitre approche
function observeWeather(section) {
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      observer.disconnect();
      showWeather(section);
    }
  }, { rootMargin: "300px" });
  observer.observe(section);
}

async function showWeather(section) {
  try {
    const weather = await loadWeather();
    section.querySelector(".temperature-ch07").textContent = weather.temperature_2m + " °C";
    section.querySelector(".visibilite-ch07").textContent = weather.visibility + " m";
  } catch (error) {
    console.error(error);
    section.querySelector(".source-ch07").textContent = "Open-Meteo — Données indisponibles";
  }
}
