
// Navigateur de chapitres

export function createNavigation(chapters) {
  return Vue.createApp({

    // Les données du menu
    data() {
      return {
        chapters: chapters,
        activeChapterIndex: 0
      };
    },

    methods: {

      // Va au chapitre choisi
      goTo(id) {
        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

        document.getElementById(id).scrollIntoView({
          behavior: reduced ? "auto" : "smooth"
        });
      },

      // Vérifie quel chapitre est à l'écran
      updateActive() {
        const middle = window.innerHeight / 2;

        this.chapters.forEach((chapter, index) => {
          const section = document.getElementById(chapter.id);

          if (section.getBoundingClientRect().top <= middle) {
            this.activeChapterIndex = index;
          }
        });
      }
    },

    // Vérifie le chapitre actif pendant le scroll
    mounted() {
      window.addEventListener("scroll", this.updateActive);
      this.updateActive();
    }

  }).mount("#navigation");
}
