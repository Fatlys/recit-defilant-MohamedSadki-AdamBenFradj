/* Barre de progression Vue.js Ali */

export function createProgressBar() {
  // Création de l'app Vue
  return Vue.createApp({
    data() {
      return { progress: 0 };
    },
    methods: {
      // Met à jour la progression
      updateProgress() {

        const hauteur = document.documentElement.scrollHeight - window.innerHeight;
        // Calcule la progression entre 0 et 1
        this.progress = hauteur > 0 ? Math.min(1, Math.max(0, window.scrollY / hauteur)) : 0;
        document.querySelector(".progression").style.transform = "scaleX(" + this.progress + ")";
      }
    },
    //  S'execute une fois Vue relié au HTML (détecte)
    mounted() {

      window.addEventListener("scroll", this.updateProgress);
      window.addEventListener("resize", this.updateProgress);
      // Mettre a jour la progression
      this.updateProgress();
    }
  // Relie Vue a l'élément HTML
  }).mount("#barre-progression");
}