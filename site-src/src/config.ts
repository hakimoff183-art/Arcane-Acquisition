// ► Réglages du site. Tout ce qui change d'une version à l'autre est ici.
declare const __PREVIEW__: boolean;

export const SITE = {
  url: "https://www.arcane-acquisition.site/",
  // ► Lien de réservation de l'appel découverte (Calendly, 15 min).
  bookingLink: "https://calendly.com/hakimoff183/15min",
  // Vidéo de présentation (fichier servi par le site, 16:9)
  videoSrc: "/video/arcane-presentation.mp4",
  videoDuration: "1 min 20",
};

/** true dans l'aperçu Claude : les liens externes y sont bloqués. */
export const PREVIEW = typeof __PREVIEW__ !== "undefined" && __PREVIEW__;
