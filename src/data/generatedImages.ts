export type GeneratedImage = {
  src: string;
  width: number;
  height: number;
};

export type GeneratedProjectImages = {
  card: GeneratedImage;
  previewSmall?: GeneratedImage;
  hero: GeneratedImage;
  gallery: GeneratedImage[];
};

export const portraitImage: GeneratedImage = {
  "src": "/generated-images/chames-eddine-dhibi.webp",
  "width": 560,
  "height": 644
};
export const avatarImage: GeneratedImage = { ...portraitImage, src: "/generated-images/avatar.webp" };

export const projectImages: Record<string, GeneratedProjectImages> = {
  "urlx": {
    "card": {
      "src": "/generated-images/urlx/card.webp",
      "width": 820,
      "height": 404
    },
    "hero": {
      "src": "/generated-images/urlx/hero.webp",
      "width": 1440,
      "height": 709
    },
    "gallery": [],
    "previewSmall": {
      "src": "/generated-images/urlx/preview-small.webp",
      "width": 480,
      "height": 236
    }
  },
  "lumina-it": {
    "card": {
      "src": "/generated-images/lumina-it/card.webp",
      "width": 820,
      "height": 512
    },
    "hero": {
      "src": "/generated-images/lumina-it/hero.webp",
      "width": 1440,
      "height": 3025
    },
    "gallery": [
      {
        "src": "/generated-images/lumina-it/gallery-1-lumina-it-full.webp",
        "width": 1440,
        "height": 3025
      },
      {
        "src": "/generated-images/lumina-it/gallery-2-lumina-it-details.webp",
        "width": 500,
        "height": 705
      },
      {
        "src": "/generated-images/lumina-it/gallery-3-lumina-it-features.webp",
        "width": 500,
        "height": 705
      }
    ]
  },
  "ai-story-video": {
    "card": {
      "src": "/generated-images/ai-story-video/card.webp",
      "width": 820,
      "height": 512
    },
    "hero": {
      "src": "/generated-images/ai-story-video/hero.webp",
      "width": 1440,
      "height": 1834
    },
    "gallery": [
      {
        "src": "/generated-images/ai-story-video/gallery-1-ai-story-video-full.webp",
        "width": 1440,
        "height": 1834
      },
      {
        "src": "/generated-images/ai-story-video/gallery-2-ai-story-video-details.webp",
        "width": 500,
        "height": 705
      },
      {
        "src": "/generated-images/ai-story-video/gallery-3-ai-story-video-features.webp",
        "width": 500,
        "height": 705
      }
    ]
  },
  "assistant-ai": {
    "card": {
      "src": "/generated-images/assistant-ai/card.webp",
      "width": 820,
      "height": 512
    },
    "hero": {
      "src": "/generated-images/assistant-ai/hero.webp",
      "width": 1440,
      "height": 900
    },
    "gallery": [
      {
        "src": "/generated-images/assistant-ai/gallery-1-assistant-ai-cover.webp",
        "width": 1440,
        "height": 900
      },
      {
        "src": "/generated-images/assistant-ai/gallery-2-assistant-ai-landing.webp",
        "width": 960,
        "height": 457
      },
      {
        "src": "/generated-images/assistant-ai/gallery-3-assistant-ai-dashboard.webp",
        "width": 960,
        "height": 456
      }
    ]
  },
  "webgrade-analyzer": {
    "card": {
      "src": "/generated-images/webgrade-analyzer/card.webp",
      "width": 820,
      "height": 512
    },
    "hero": {
      "src": "/generated-images/webgrade-analyzer/hero.webp",
      "width": 1440,
      "height": 900
    },
    "gallery": [
      {
        "src": "/generated-images/webgrade-analyzer/gallery-1-webgrade-analyzer-cover.webp",
        "width": 1440,
        "height": 900
      },
      {
        "src": "/generated-images/webgrade-analyzer/gallery-2-webgrade-analyzer-full.webp",
        "width": 960,
        "height": 600
      },
      {
        "src": "/generated-images/webgrade-analyzer/gallery-3-website-grading-v0.webp",
        "width": 960,
        "height": 600
      }
    ]
  },
  "rapport-auditor": {
    "card": {
      "src": "/generated-images/rapport-auditor/card.webp",
      "width": 820,
      "height": 512
    },
    "hero": {
      "src": "/generated-images/rapport-auditor/hero.webp",
      "width": 1440,
      "height": 900
    },
    "gallery": [
      {
        "src": "/generated-images/rapport-auditor/gallery-1-rapport-auditor-cover.webp",
        "width": 1440,
        "height": 900
      }
    ]
  },
  "modern-estate-vision": {
    "card": {
      "src": "/generated-images/modern-estate-vision/card.webp",
      "width": 820,
      "height": 512
    },
    "hero": {
      "src": "/generated-images/modern-estate-vision/hero.webp",
      "width": 1440,
      "height": 900
    },
    "gallery": [
      {
        "src": "/generated-images/modern-estate-vision/gallery-1-modern-estate-vision-cover.webp",
        "width": 1440,
        "height": 900
      },
      {
        "src": "/generated-images/modern-estate-vision/gallery-2-modern-estate-vision-demo.webp",
        "width": 960,
        "height": 600
      },
      {
        "src": "/generated-images/modern-estate-vision/gallery-3-modern-estate-vision-home.webp",
        "width": 960,
        "height": 600
      },
      {
        "src": "/generated-images/modern-estate-vision/gallery-4-modern-estate-vision-contact.webp",
        "width": 960,
        "height": 600
      }
    ]
  },
  "cleanfile-agency": {
    "card": {
      "src": "/generated-images/cleanfile-agency/card.webp",
      "width": 820,
      "height": 512
    },
    "hero": {
      "src": "/generated-images/cleanfile-agency/hero.webp",
      "width": 1440,
      "height": 714
    },
    "gallery": [
      {
        "src": "/generated-images/cleanfile-agency/gallery-1-cleanfile-agency-full.webp",
        "width": 1440,
        "height": 714
      },
      {
        "src": "/generated-images/cleanfile-agency/gallery-2-cleanfile-agency-details.webp",
        "width": 500,
        "height": 705
      },
      {
        "src": "/generated-images/cleanfile-agency/gallery-3-cleanfile-agency-features.webp",
        "width": 500,
        "height": 705
      }
    ]
  },
  "photo-printing-order": {
    "card": {
      "src": "/generated-images/photo-printing-order/card.webp",
      "width": 820,
      "height": 512
    },
    "hero": {
      "src": "/generated-images/photo-printing-order/hero.webp",
      "width": 1440,
      "height": 900
    },
    "gallery": [
      {
        "src": "/generated-images/photo-printing-order/gallery-1-photo-printing-cover.webp",
        "width": 1440,
        "height": 900
      },
      {
        "src": "/generated-images/photo-printing-order/gallery-2-photo-printing-full.webp",
        "width": 960,
        "height": 600
      },
      {
        "src": "/generated-images/photo-printing-order/gallery-3-photo-printing-details.webp",
        "width": 960,
        "height": 600
      },
      {
        "src": "/generated-images/photo-printing-order/gallery-4-photo-printing-features.webp",
        "width": 960,
        "height": 600
      }
    ]
  },
  "dent-dental-clinic": {
    "card": {
      "src": "/generated-images/dent-dental-clinic/card.webp",
      "width": 820,
      "height": 512
    },
    "hero": {
      "src": "/generated-images/dent-dental-clinic/hero.webp",
      "width": 1440,
      "height": 900
    },
    "gallery": [
      {
        "src": "/generated-images/dent-dental-clinic/gallery-1-dent-cover.webp",
        "width": 1440,
        "height": 900
      },
      {
        "src": "/generated-images/dent-dental-clinic/gallery-2-dent-home.webp",
        "width": 960,
        "height": 600
      },
      {
        "src": "/generated-images/dent-dental-clinic/gallery-3-dent-treatments.webp",
        "width": 960,
        "height": 600
      },
      {
        "src": "/generated-images/dent-dental-clinic/gallery-4-dent-booking.webp",
        "width": 960,
        "height": 600
      }
    ]
  },
  "ecommerce-platform": {
    "card": {
      "src": "/generated-images/ecommerce-platform/card.webp",
      "width": 820,
      "height": 512
    },
    "hero": {
      "src": "/generated-images/ecommerce-platform/hero.webp",
      "width": 1440,
      "height": 723
    },
    "gallery": [
      {
        "src": "/generated-images/ecommerce-platform/gallery-1-ecommerce-large.webp",
        "width": 1440,
        "height": 723
      }
    ]
  },
  "fitlite-ai-fitness": {
    "card": {
      "src": "/generated-images/fitlite-ai-fitness/card.webp",
      "width": 820,
      "height": 512
    },
    "hero": {
      "src": "/generated-images/fitlite-ai-fitness/hero.webp",
      "width": 1440,
      "height": 706
    },
    "gallery": [
      {
        "src": "/generated-images/fitlite-ai-fitness/gallery-1-fitness-large.webp",
        "width": 1440,
        "height": 706
      }
    ]
  },
  "ftball-ecommerce": {
    "card": {
      "src": "/generated-images/ftball-ecommerce/card.webp",
      "width": 820,
      "height": 512
    },
    "hero": {
      "src": "/generated-images/ftball-ecommerce/hero.webp",
      "width": 1440,
      "height": 900
    },
    "gallery": [
      {
        "src": "/generated-images/ftball-ecommerce/gallery-1-ftball-cover.webp",
        "width": 1440,
        "height": 900
      },
      {
        "src": "/generated-images/ftball-ecommerce/gallery-2-ftball-home.webp",
        "width": 960,
        "height": 600
      },
      {
        "src": "/generated-images/ftball-ecommerce/gallery-3-ftball-jerseys.webp",
        "width": 960,
        "height": 600
      },
      {
        "src": "/generated-images/ftball-ecommerce/gallery-4-ftball-product.webp",
        "width": 960,
        "height": 600
      }
    ]
  },
  "la-cuisine-restaurant": {
    "card": {
      "src": "/generated-images/la-cuisine-restaurant/card.webp",
      "width": 820,
      "height": 512
    },
    "hero": {
      "src": "/generated-images/la-cuisine-restaurant/hero.webp",
      "width": 1292,
      "height": 905
    },
    "gallery": [
      {
        "src": "/generated-images/la-cuisine-restaurant/gallery-1-restaurents-large.webp",
        "width": 1292,
        "height": 905
      }
    ]
  },
  "lolchat-gaming": {
    "card": {
      "src": "/generated-images/lolchat-gaming/card.webp",
      "width": 820,
      "height": 512
    },
    "hero": {
      "src": "/generated-images/lolchat-gaming/hero.webp",
      "width": 1440,
      "height": 900
    },
    "gallery": [
      {
        "src": "/generated-images/lolchat-gaming/gallery-1-lolchat-cover.webp",
        "width": 1440,
        "height": 900
      },
      {
        "src": "/generated-images/lolchat-gaming/gallery-2-lolchat-ahri.webp",
        "width": 960,
        "height": 600
      },
      {
        "src": "/generated-images/lolchat-gaming/gallery-3-lolchat-jhin.webp",
        "width": 960,
        "height": 600
      },
      {
        "src": "/generated-images/lolchat-gaming/gallery-4-lolchat-mobile.webp",
        "width": 390,
        "height": 844
      }
    ]
  },
  "property-investment": {
    "card": {
      "src": "/generated-images/property-investment/card.webp",
      "width": 820,
      "height": 512
    },
    "hero": {
      "src": "/generated-images/property-investment/hero.webp",
      "width": 1440,
      "height": 709
    },
    "gallery": [
      {
        "src": "/generated-images/property-investment/gallery-1-property-consultation.webp",
        "width": 1440,
        "height": 709
      }
    ]
  },
  "speed-typer-game": {
    "card": {
      "src": "/generated-images/speed-typer-game/card.webp",
      "width": 820,
      "height": 512
    },
    "hero": {
      "src": "/generated-images/speed-typer-game/hero.webp",
      "width": 1440,
      "height": 712
    },
    "gallery": [
      {
        "src": "/generated-images/speed-typer-game/gallery-1-typing-game-large.webp",
        "width": 1440,
        "height": 712
      }
    ]
  },
  "sspace-star-map": {
    "card": {
      "src": "/generated-images/sspace-star-map/card.webp",
      "width": 820,
      "height": 512
    },
    "hero": {
      "src": "/generated-images/sspace-star-map/hero.webp",
      "width": 1440,
      "height": 900
    },
    "gallery": [
      {
        "src": "/generated-images/sspace-star-map/gallery-1-sspace-star-map-cover.webp",
        "width": 1440,
        "height": 900
      },
      {
        "src": "/generated-images/sspace-star-map/gallery-2-sspace-large.webp",
        "width": 960,
        "height": 477
      }
    ]
  },
  "unit-converter": {
    "card": {
      "src": "/generated-images/unit-converter/card.webp",
      "width": 820,
      "height": 512
    },
    "hero": {
      "src": "/generated-images/unit-converter/hero.webp",
      "width": 1440,
      "height": 900
    },
    "gallery": [
      {
        "src": "/generated-images/unit-converter/gallery-1-convertal-cover.webp",
        "width": 1440,
        "height": 900
      },
      {
        "src": "/generated-images/unit-converter/gallery-2-convertal-units.webp",
        "width": 960,
        "height": 748
      },
      {
        "src": "/generated-images/unit-converter/gallery-3-convertal-developer.webp",
        "width": 960,
        "height": 647
      },
      {
        "src": "/generated-images/unit-converter/gallery-4-convertal-images.webp",
        "width": 960,
        "height": 891
      },
      {
        "src": "/generated-images/unit-converter/gallery-5-convertal-currency.webp",
        "width": 960,
        "height": 640
      },
      {
        "src": "/generated-images/unit-converter/gallery-6-convertal-mobile.webp",
        "width": 390,
        "height": 2052
      }
    ]
  },
  "wallpaper-generator": {
    "card": {
      "src": "/generated-images/wallpaper-generator/card.webp",
      "width": 820,
      "height": 512
    },
    "hero": {
      "src": "/generated-images/wallpaper-generator/hero.webp",
      "width": 1440,
      "height": 726
    },
    "gallery": [
      {
        "src": "/generated-images/wallpaper-generator/gallery-1-wallpaper-large.webp",
        "width": 1440,
        "height": 726
      }
    ]
  },
  "epic-chicken-adventure": {
    "card": {
      "src": "/generated-images/epic-chicken-adventure/card.webp",
      "width": 820,
      "height": 512
    },
    "hero": {
      "src": "/generated-images/epic-chicken-adventure/hero.webp",
      "width": 1440,
      "height": 717
    },
    "gallery": [
      {
        "src": "/generated-images/epic-chicken-adventure/gallery-1-chicken-large.webp",
        "width": 1440,
        "height": 717
      }
    ]
  }
};

export function getProjectImages(slug: string) {
  return projectImages[slug];
}
