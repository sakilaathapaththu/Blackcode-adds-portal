export const metadata = {
  "metadataBase": new URL("https://campushub.blackcodedev.com"),
  "title": "CampusHub — Sri Lanka’s All-in-One Classifieds for Students & Everyone",
  "description": "CampusHub is Sri Lanka’s smart marketplace to post and discover classifieds: assignments & tuition, part-time jobs, services, rentals, electronics, vehicles, and more. Built for university students and everyone across all districts.",
  "keywords": "CampusHub, Sri Lanka classifieds, Sri Lanka ads, Lanka ads, free ads Sri Lanka, post ad Sri Lanka, buy and sell Sri Lanka, second hand Sri Lanka, used phones Sri Lanka, used laptops Sri Lanka, rental rooms Sri Lanka, boarding Sri Lanka, apartments Sri Lanka, vehicles Sri Lanka, cars Sri Lanka, bikes Sri Lanka, tuk Sri Lanka, delivery jobs Sri Lanka, part-time jobs Sri Lanka, freelance Sri Lanka, assignment help Sri Lanka, tuition classes Sri Lanka, graphic design Sri Lanka, web development Sri Lanka, IT services Sri Lanka, digital marketing Sri Lanka, printing Sri Lanka, repair services Sri Lanka, house services Sri Lanka, Colombo Kandy Galle Jaffna Batticaloa Anuradhapura Kurunegala Ratnapura Badulla Matara Gampaha Kalutara Matale Nuwara Eliya Hambantota Trincomalee Mannar Vavuniya Mullaitivu Kilinochchi Polonnaruwa Puttalam Monaragala Kegalle, Western Central Southern Northern Eastern North Western North Central Uva Sabaragamuwa",
  "authors": [
    {
      "name": "BlackCode Devs"
    }
  ],
  "referrer": "no-referrer-when-downgrade",
  "robots": {
    "index": true,
    "follow": true,
    "max-image-preview": "large"
  },
  "manifest": "/manifest.json",
  "icons": {
    "icon": [
      {
        "url": "/icons/favicon-32x32.png",
        "sizes": "32x32",
        "type": "image/png"
      },
      {
        "url": "/icons/favicon-16x16.png",
        "sizes": "16x16",
        "type": "image/png"
      }
    ],
    "apple": "/apple-touch-icon.png"
  },
  "openGraph": {
    "type": "website",
    "title": "CampusHub — Sri Lanka’s All-in-One Classifieds for Students & Everyone",
    "description": "Post & discover ads across Sri Lanka: assignments, tuition, jobs, services, rentals, electronics, vehicles, more. Free to list; fast to find.",
    "url": "https://campushub.blackcodedev.com/",
    "siteName": "CampusHub",
    "locale": "en_LK",
    "images": [
      {
        "url": "/og-cover.jpg",
        "width": 1200,
        "height": 630
      }
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "CampusHub — Sri Lanka’s All-in-One Classifieds",
    "description": "Buy, sell, hire, or find help—assignments, tuition, part-time jobs, services, rentals, electronics, vehicles, more.",
    "images": [
      "/og-cover.jpg"
    ]
  }
};

export const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "CampusHub",
    "url": "https://campushub.blackcodedev.com/",
    "logo": "https://campushub.blackcodedev.com/logo192.png",
    "sameAs": [
      "https://www.facebook.com/spotmyad",
      "https://www.instagram.com/spotmyad",
      "https://www.linkedin.com/company/spotmyad"
    ],
    "parentOrganization": {
      "@type": "Organization",
      "name": "BlackCode Devs",
      "url": "https://www.blackcodedev.com"
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "CampusHub",
    "url": "https://campushub.blackcodedev.com/",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://campushub.blackcodedev.com/search?q={query}",
      "query-input": "required name=query"
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Who can post on CampusHub?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "University students and anyone in Sri Lanka can post assignments, tuition, services, jobs, rentals, electronics, vehicles, and more."
        }
      },
      {
        "@type": "Question",
        "name": "Is posting free?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Basic ads are free. Optional featured placements are available for more visibility."
        }
      },
      {
        "@type": "Question",
        "name": "Which areas are covered?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "CampusHub covers all districts island-wide including Colombo, Kandy, Galle, Jaffna, Batticaloa, Kurunegala, Anuradhapura, Ratnapura, Badulla, and more."
        }
      },
      {
        "@type": "Question",
        "name": "Which languages are supported?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "English, Sinhala, and Tamil content is supported."
        }
      },
      {
        "@type": "Question",
        "name": "What categories are available?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Assignments & tuition, part-time/freelance jobs, services (IT, design, repairs), rentals (rooms, apartments), electronics, phones, laptops, vehicles, and others."
        }
      }
    ]
  }
];
