/**
 * Editable Site Data & Configuration
 * ----------------------------------
 * Update this single file to add verified tour dates, statistics,
 * licensed audio embeds, gallery items, merchandise, or form providers.
 * Leave arrays empty or flags false when verified data is not yet available.
 */

window.SITE_DATA = {
  site: {
    artistName: "Shreya Ghoshal",
    wordmarkSubtitle: "",
    fanNotice: "Unofficial fan project — not affiliated with Shreya Ghoshal or her management.",
    copyrightYear: "2026",
    copyrightHolder: "Shreya Ghoshal Fan Archive"
  },

  /**
   * Verified Music & Audience Statistics
   * Leave empty ([]) to omit the statistics row on the Home page.
   * Example item:
   * { value: "20+", label: "Languages Recorded", source: "Verified discography archive" }
   */
  stats: [],

  /**
   * Popular Songs & Approved Streaming Links
   * Add a licensed `embedUrl` (e.g., official Spotify/YouTube embed) if desired,
   * or keep clean external links to approved streaming services.
   */
  popularSongs: [
    {
      title: "Bairi Piya",
      filmOrAlbum: "Devdas",
      year: "2002",
      language: "Hindi",
      note: "Playback debut composed by Ismail Darbar",
      embedUrl: "",
      streamingLinks: [
        { label: "Spotify", url: "https://open.spotify.com/search/Bairi%20Piya%20Shreya%20Ghoshal" },
        { label: "Apple Music", url: "https://music.apple.com/search?term=Bairi%20Piya%20Shreya%20Ghoshal" }
      ]
    },
    {
      title: "Barso Re",
      filmOrAlbum: "Guru",
      year: "2007",
      language: "Hindi",
      note: "Composed by A. R. Rahman",
      embedUrl: "",
      streamingLinks: [
        { label: "Spotify", url: "https://open.spotify.com/search/Barso%20Re%20Shreya%20Ghoshal" },
        { label: "Apple Music", url: "https://music.apple.com/search?term=Barso%20Re%20Shreya%20Ghoshal" }
      ]
    },
    {
      title: "Teri Ore",
      filmOrAlbum: "Singh Is Kinng",
      year: "2008",
      language: "Hindi",
      note: "Composed by Pritam",
      embedUrl: "",
      streamingLinks: [
        { label: "Spotify", url: "https://open.spotify.com/search/Teri%20Ore%20Shreya%20Ghoshal" },
        { label: "Apple Music", url: "https://music.apple.com/search?term=Teri%20Ore%20Shreya%20Ghoshal" }
      ]
    },
    {
      title: "Deewani Mastani",
      filmOrAlbum: "Bajirao Mastani",
      year: "2015",
      language: "Hindi",
      note: "Composed by Sanjay Leela Bhansali",
      embedUrl: "",
      streamingLinks: [
        { label: "Spotify", url: "https://open.spotify.com/search/Deewani%20Mastani%20Shreya%20Ghoshal" },
        { label: "Apple Music", url: "https://music.apple.com/search?term=Deewani%20Mastani%20Shreya%20Ghoshal" }
      ]
    },
    {
      title: "Ghoomar",
      filmOrAlbum: "Padmaavat",
      year: "2018",
      language: "Hindi / Rajasthani",
      note: "Composed by Sanjay Leela Bhansali",
      embedUrl: "",
      streamingLinks: [
        { label: "Spotify", url: "https://open.spotify.com/search/Ghoomar%20Shreya%20Ghoshal" },
        { label: "Apple Music", url: "https://music.apple.com/search?term=Ghoomar%20Shreya%20Ghoshal" }
      ]
    },
    {
      title: "Manwa Laage",
      filmOrAlbum: "Happy New Year",
      year: "2014",
      language: "Hindi",
      note: "Composed by Vishal–Shekhar",
      embedUrl: "",
      streamingLinks: [
        { label: "Spotify", url: "https://open.spotify.com/search/Manwa%20Laage%20Shreya%20Ghoshal" },
        { label: "Apple Music", url: "https://music.apple.com/search?term=Manwa%20Laage%20Shreya%20Ghoshal" }
      ]
    }
  ],

  /**
   * Gallery Images
   */
  gallery: [
    {
      id: "shreya-gold-stage",
      src: "assets/images/shreya-gold-stage.jpg",
      alt: "Shreya Ghoshal performing live on stage in a golden-yellow and emerald-green anarkali with arms raised",
      caption: "Live in Concert — Golden Stage Performance",
      credit: "",
      layout: "portrait",
      featured: true
    },
    {
      id: "concert-pyro",
      src: "assets/images/concert-pyro.jpg",
      alt: "Grand live concert arena stage illuminated by golden pyrotechnics and dramatic spotlights before a packed audience",
      caption: "Arena Tour Stage & Crowd Atmosphere",
      credit: "",
      layout: "wide",
      featured: true
    },
    {
      id: "early-training",
      src: "assets/images/early-training.jpg",
      alt: "Young Shreya Ghoshal seated with a tanpura beside her classical music teacher with a harmonium",
      caption: "Early Classical Training with Tanpura & Harmonium",
      credit: "",
      layout: "landscape",
      featured: true
    },
    {
      id: "studio-rehearsal",
      src: "assets/images/studio-rehearsal.jpg",
      alt: "Shreya Ghoshal singing into a microphone during an intimate acoustic studio rehearsal with accompanists",
      caption: "Acoustic Studio Rehearsal Session",
      credit: "",
      layout: "tall",
      featured: false
    },
    {
      id: "artist-portrait",
      src: "assets/images/artist-portrait.jpg",
      alt: "Shreya Ghoshal performing live on stage with a handheld microphone under blue stage lights",
      caption: "Live Performance — Shreya Ghoshal on Stage",
      credit: "",
      layout: "wide",
      featured: false
    }
  ]
};
