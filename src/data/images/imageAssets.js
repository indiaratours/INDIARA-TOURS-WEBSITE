/**
 * India con Sky - Centralized Image Assets
 * Phase 05: Curated photography references for the entire platform.
 *
 * Configured with high-resolution, verified photography URLs (Unsplash CDN).
 * To switch to local production assets later, simply replace the `src` paths
 * with local paths (e.g. '/images/hero/hero-taj-mahal.webp') in this single file.
 */

export const IMAGE_ASSETS = {
  // Hero sections
  hero: {
    home: {
      id: "img-hero-home",
      src: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1920&q=80",
      alt: "Vista majestuosa del Taj Mahal en Agra al amanecer reflejado en los jardines",
      aspectRatio: "16/9",
      category: "monuments",
    },
    packages: {
      id: "img-hero-packages",
      src: "https://images.unsplash.com/photo-1598890777032-bde835ba27c2?auto=format&fit=crop&w=1920&q=80",
      alt: "Panorámica de la arquitectura monumental y fortalezas históricas de la India al atardecer",
      aspectRatio: "16/9",
      category: "destinations",
    },
    gallery: {
      id: "img-hero-gallery",
      src: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1920&q=80",
      alt: "Silueta monumental de templos y palacios de la India al atardecer",
      aspectRatio: "16/9",
      category: "monuments",
    },
    testimonials: {
      id: "img-hero-testimonials",
      src: "https://images.unsplash.com/photo-1506461883276-594a12b11cf3?auto=format&fit=crop&w=1920&q=80",
      alt: "Perspectiva de palacios y arquitectura histórica en la India",
      aspectRatio: "16/9",
      category: "destinations",
    },
    about: {
      id: "img-hero-about",
      src: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1920&q=80",
      alt: "Cúpulas majestuosas y arquitectura histórica en Nueva Delhi al atardecer",
      aspectRatio: "16/9",
      category: "heritage",
    },
    contact: {
      id: "img-hero-contact",
      src: "https://images.unsplash.com/photo-1496372412473-e8548ffd82bc?auto=format&fit=crop&w=1920&q=80",
      alt: "Vistas panorámicas y cálida bienvenida en Rajastán al atardecer",
      aspectRatio: "16/9",
      category: "destinations",
    },
  },

  // Brand and Editorial Banners
  editorial: {
    intro: {
      id: "img-brand-intro",
      src: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80",
      alt: "Detalle arquitectónico y patios del Fuerte Amber en Jaipur, Rajasthan",
      aspectRatio: "4/3",
      category: "heritage",
    },
    banner: {
      id: "img-editorial-banner",
      src: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1920&q=80",
      alt: "Silueta monumental de la arquitectura india con cúpulas al atardecer",
      aspectRatio: "21/9",
      category: "landscape",
    },
    aboutStory: {
      id: "img-about-story",
      src: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80",
      alt: "Patios históricos y arquerías del Fuerte Amber en Jaipur",
      aspectRatio: "4/3",
      category: "heritage",
    },
    aboutApproach: {
      id: "img-about-approach",
      src: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=80",
      alt: "Hospitalidad tradicional y arquitectura histórica frente a la costa en la India",
      aspectRatio: "16/9",
      category: "destinations",
    },
  },

  // Regional Destinations
  destinations: {
    rajasthan: {
      id: "img-dest-rajasthan",
      src: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80",
      alt: "Fachada esculpida en arenisca rosa del Palacio de los Vientos (Hawa Mahal) en Jaipur",
      aspectRatio: "3/4",
      region: "North India",
    },
    kerala: {
      id: "img-dest-kerala",
      src: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
      alt: "Barco tradicional navegando por los remansos verdes y palmerales de Alleppey en Kerala",
      aspectRatio: "3/4",
      region: "South India",
    },
    ladakh: {
      id: "img-dest-ladakh",
      src: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80",
      alt: "Cordillera nevada del Himalaya y aguas turquesas del lago en Ladakh",
      aspectRatio: "3/4",
      region: "Himalayas",
    },
    varanasi: {
      id: "img-dest-varanasi",
      src: "https://images.unsplash.com/photo-1627894483216-2138af692e32?q=80&w=687?auto=format&fit=crop&w=800&q=80",
      alt: "Ghats sagrados y barcas de madera a orillas del río Ganges en Varanasi al alba",
      aspectRatio: "3/4",
      region: "North India",
    },
  },

  // Tour Cards and Itineraries
  tours: {
    goldenTriangle: {
      card: {
        id: "img-tour-golden-triangle-card",
        src: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1000&q=80",
        alt: "Perspectiva del Taj Mahal reflejado en estanques ceremoniales en Agra",
        aspectRatio: "16/10",
      },
      hero: {
        id: "img-tour-golden-triangle-hero",
        src: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1920&q=80",
        alt: "Amanecer dorado sobre el Taj Mahal y los jardines mogoles",
        aspectRatio: "16/9",
      },
    },
    rajasthanRoyals: {
      card: {
        id: "img-tour-rajasthan-card",
        src: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1000&q=80",
        alt: "Murallas y fortalezas reales del Fuerte Amber en Rajasthan",
        aspectRatio: "16/10",
      },
      hero: {
        id: "img-tour-rajasthan-hero",
        src: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1920&q=80",
        alt: "Palacios reales de Jaipur en Rajasthan iluminados por el sol",
        aspectRatio: "16/9",
      },
    },
    spiritualGanges: {
      card: {
        id: "img-tour-spiritual-card",
        src: "https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=1000&q=80",
        alt: "Ceremonia sagrada de fuego Aarti en los ghats de Varanasi",
        aspectRatio: "16/10",
      },
      hero: {
        id: "img-tour-spiritual-hero",
        src: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1920&q=80",
        alt: "Amanecer espiritual con devotos en las aguas del río Ganges",
        aspectRatio: "16/9",
      },
    },
    keralaBackwaters: {
      card: {
        id: "img-tour-kerala-card",
        src: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=80",
        alt: "Paz y serenidad en los canales tropicales de los backwaters en Kerala",
        aspectRatio: "16/10",
      },
      hero: {
        id: "img-tour-kerala-hero",
        src: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1920&q=80",
        alt: "Paisaje exuberante de palmeras y agua en el sur de la India",
        aspectRatio: "16/9",
      },
    },
  },
};
