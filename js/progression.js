/* Barre de progression Vue.js — Ali */
export function createProgressBar() {
  return Vue.createApp({
    data() {
      return { progress: 0 };
    },
    methods: {
      updateProgress() {
        const hauteur = document.documentElement.scrollHeight - window.innerHeight;
        this.progress = hauteur > 0 ? Math.min(1, Math.max(0, window.scrollY / hauteur)) : 0;
      }
    },
    mounted() {
      window.addEventListener("scroll", this.updateProgress);
      window.addEventListener("resize", this.updateProgress);
      this.updateProgress();
    }
  }).mount("#barre-progression");
}
