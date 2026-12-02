/* ==========================================================
   SITE SETTINGS — edit this file to update the site.
   ========================================================== */
const SITE_CONFIG = {
  // Your iNaturalist username (the part after inaturalist.org/people/)
  inatUsername: "julianna_harden",

  // Only show observations on/after this date (YYYY-MM-DD). Use "" for all.
  inatStartDate: "",

  // How many observations to show in the homepage strip
  homeObservationCount: 9,   // 9 fills the mosaic (1 large + 8 small)

  // Google Scholar profile (used as a fallback link for publications)
  scholarUrl: "https://scholar.google.com/citations?user=WgGlcoYAAAAJ&hl=en",

  // Your name as it appears in author lists — it will be bolded
  authorHighlight: ["JJ Harden", "J Harden", "JJ Harden*"],
};

/* ----------------------------------------------------------
   PUBLICATION CATEGORIES (the clickable tags on the Publications page)
   "match" is any piece of the paper's title. "preprint" or
   "peer-reviewed" is added automatically based on the journal.
   ---------------------------------------------------------- */
const PUBLICATION_TAGS = [
  { match: "Costus maasiorum", tags: ["taxonomy", "new species", "Costaceae"] },
  { match: "AVITI library prep", tags: ["genomics", "methods"] },
  { match: "The power to resolve relationships", tags: ["phylogenomics", "population genomics"] },
  { match: "Reference genome of Calochortus", tags: ["genomics", "reference genome", "Liliaceae"] },
];

/* ----------------------------------------------------------
   PHOTOGRAPHY
   1. Put image files in  images/photography/
      (JPGs around 2000px on the long side keep the page fast)
   2. Add one entry per photo below. Only "src" is required.
   ---------------------------------------------------------- */
const PHOTOS = [
  // {
  //   src: "images/photography/cacao-pod.jpg",
  //   title: "Cacao pod",
  //   caption: "Theobroma cacao in an agroforestry plot.",
  //   location: "Ecuador",
  //   date: "2026",
  // },
];
