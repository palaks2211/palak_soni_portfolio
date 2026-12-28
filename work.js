// EDIT THIS FILE TO ADD YOUR WORK.
// 1. Put the image in the "work" folder, for example work/diwali-post.jpg
// 2. Write its path in image:"work/diwali-post.jpg"
// An empty image:"" shows a drawn placeholder. Copy a line to add a piece, delete a line to remove one.
const WORK = {
  // Large website covers. A full-page screenshot works best: it scrolls inside the frame on hover.
  websites: [
    { name: "Yana Choudhary", what: "Complete website design for an astrophysics researcher.", url: "https://www.yanachoudhary.com/", image: "work/site-yana-choudhary.jpg" },
    { name: "The Chocolate World", what: "WordPress website for a Canadian chocolate brand.", url: "https://thechocolateworld.ca/", image: "work/site-chocolate-world.jpg" },
    { name: "Shubham Bohra", what: "Fashion label website, managed from concept through launch.", url: "https://www.shubhambohra.com/", image: "work/site-shubham-bohra.jpg" },
    { name: "Dynacart", what: "Complete UI/UX and frontend for an eCommerce store on Magento.", url: "https://dynacart.com/", image: "work/site-dynacart.jpg" },
    { name: "Vidhya eSign", what: "Product UI that keeps digital signing clear and secure.", url: "https://soinsys.com/vidhya-esign/", image: "work/site-vidhya-esign.jpg" },
    { name: "Soinsys", what: "Website design for a software and AI company.", url: "https://soinsys.com/", image: "work/site-soinsys.jpg" },
    { name: "KarmaBees", what: "Responsive website for a social platform about good deeds.", url: "http://www.karmabees.com/index", image: "work/site-karmabees.jpg" },
    { name: "HiliCare", what: "Healthcare website for booking doctors and ordering medicine.", url: "", image: "work/site-hilicare.jpg" },
    { name: "Queen Laser Center", what: "UX update for a clinic’s WordPress website.", url: "https://queenlasercenter.com/", image: "work/site-queen-laser-center.jpg" },
    { name: "BizWizByte", what: "Logo design and a responsive website.", url: "https://bizwizbyte.com/", image: "work/site-bizwizbyte.jpg" },
    { name: "Techobits", what: "Logo, visual identity, UI/UX design and development.", url: "https://techobits.com/", image: "work/site-techobits.jpg" },
    { name: "Bhavani Engineers", what: "Website design built around bird houses and nature.", url: "", image: "work/site-bhavani-engineers.jpg" },
    { name: "Health Vision", what: "Website design for a healthcare booking service.", url: "", image: "work/site-health-vision.jpg" },
    { name: "Dynacart, 2024 design", what: "A festive-season homepage design for the store.", url: "", image: "work/site-dynacart-first-design.jpg" },
    { name: "Sky My Travel", what: "Travel website with a trip planner and packages.", url: "", image: "work/site-sky-my-travel.jpg" }
  ],
  // Smaller list under the covers
  moreSites: [
    { name: "OCPBIZ", what: "WordPress UI design, plus LinkedIn and Facebook creatives", url: "https://ocpbiz.com/" },
    { name: "Samyak Sankalp", what: "Website UI and promotional banners", url: "https://samyaksankalp.com/" },
    { name: "Motionsaura", what: "Responsive interface and developer specifications", url: "https://motionsaura.com/" },
    { name: "Antrazal", what: "Wireframes and prototypes for the Work Central platform", url: "https://antrazal.com/" }
  ],
  // Tall full-page screenshots. This section stays hidden until one of them has an image.
  landing: [ { name: "Landing page 1", image: "" }, { name: "Landing page 2", image: "" }, { name: "Landing page 3", image: "" } ],
  // shape: "wide" (1920x1080), "square" (1080x1080), "post" (1080x1350) or "story" (1080x1920)
  festive: [
    { name: "Halloween sale, banner", shape: "wide", image: "work/dynacart-halloween-wide.jpg" },
    { name: "Halloween sale, post", shape: "square", image: "work/dynacart-halloween-square.jpg" },
    { name: "Halloween, story", shape: "story", image: "work/dynacart-halloween-story.jpg" },
    { name: "Navratri", shape: "square", image: "work/dynacart-navratri.jpg" },
    { name: "Holi festival party, IRBC", shape: "post", image: "work/holi-irbc-party.jpg" },
    { name: "Holi festival, IRBC", shape: "post", image: "work/holi-irbc-festival.jpg" },
    { name: "Holi deals, Tivora World", shape: "1080x1440", image: "work/holi-tivora.jpg" },
    { name: "Shivaji Jayanti, Tivora World", shape: "1080x1440", image: "work/shivaji-tivora.jpg" }
  ],
  promo: [
    { name: "Black Friday, red", shape: "post", image: "work/dynacart-black-friday-red.jpg" },
    { name: "Black Friday, gold", shape: "post", image: "work/dynacart-black-friday-gold.jpg" },
    { name: "Massage mat, Google post", shape: "square", image: "work/dynacart-massage-mat.jpg" },
    { name: "Labubu launch", shape: "square", image: "work/dynacart-labubu.jpg" },
    { name: "Pokémon trainer box", shape: "square", image: "work/dynacart-pokemon.jpg" },
    { name: "Mobile apps, Avanzar", shape: "square", image: "work/avanzar-mobile-apps.jpg" },
    { name: "Vidhya eSign features", shape: "square", image: "work/vidhya-esign-post.jpg" },
    { name: "You know what, OCPBIZ", shape: "square", image: "work/ocpbiz-you-know-what.jpg" },
    { name: "Growth engine, OCPBIZ", shape: "square", image: "work/ocpbiz-growth-engine.jpg" },
    { name: "Beyond borders, OCPBIZ", shape: "square", image: "work/ocpbiz-borders.jpg" },
    { name: "Bookkeeping, OCPBIZ", shape: "square", image: "work/ocpbiz-bookkeeping.jpg" },
    { name: "Profits, OCPBIZ", shape: "square", image: "work/ocpbiz-profits.jpg" }
  ],
  // shape is the size of the image, width x height
  banners: [
    { name: "Dynacart, homepage banner", shape: "1916x581", image: "work/dynacart-vibe-check.jpg" },
    { name: "Easter gifts", shape: "1990x700", image: "work/easter-gifts.jpg" },
    { name: "4th of July, big sale", shape: "1916x581", image: "work/july-4-big-sale.jpg" },
    { name: "Dynacart, 4th of July", shape: "1900x660", image: "work/dynacart-july-4.jpg" },
    { name: "Dynacart, New Year", shape: "1916x581", image: "work/dynacart-new-year.jpg" },
    { name: "Dynacart, Christmas wreaths", shape: "1900x660", image: "work/dynacart-christmas-wreaths.jpg" },
    { name: "Christmas deals, ad strip", shape: "1500x197", image: "work/christmas-deals.jpg" },
    { name: "The Chocolate World, summer market", shape: "1300x720", image: "work/chocolate-world-summer-market.jpg" },
    { name: "4th of July decor", shape: "1050x515", image: "work/july-4-decor.jpg" },
    { name: "Christmas trees", shape: "719x655", image: "work/christmas-trees.jpg" },
    { name: "Black Friday", shape: "1080x1080", image: "work/black-friday-alert.jpg" },
    { name: "Antrazal, Salesforce Administrator", shape: "1386x654", image: "work/antrazal-administrator.jpg" },
    { name: "Antrazal, Email Specialist", shape: "1386x654", image: "work/antrazal-email-specialist.jpg" },
    { name: "Antrazal, hero banner", shape: "1386x654", image: "work/antrazal-hero.jpg" },
    { name: "Antrazal, Administrator set 1", shape: "1275x763", image: "work/antrazal-bear.jpg" },
    { name: "Antrazal, Administrator set 2", shape: "1275x763", image: "work/antrazal-astro.jpg" },
    { name: "Antrazal, Administrator set 3", shape: "1275x763", image: "work/antrazal-rabbit.jpg" }
  ],
  // image is the still shown before the video plays
  videos: [
    { name: "Halloween YouTube ad", shape: "wide", video: "work/dynacart-halloween-youtube.mp4", image: "work/dynacart-halloween-youtube.jpg" },
    { name: "Huggy Wuggy post", shape: "square", video: "work/dynacart-huggy-wuggy.mp4", image: "work/dynacart-huggy-wuggy.jpg" },
    { name: "Perfume story", shape: "story", video: "work/dynacart-perfume-story.mp4", image: "work/dynacart-perfume-story.jpg" }
  ],
  // Tall email screenshots, 600 px wide
  email: [
    { name: "Halloween night, Dynacart", image: "work/email-halloween-night.jpg" },
    { name: "Easter flash sale", image: "work/email-easter.jpg" },
    { name: "Halloween 30% off, Dynacart", image: "work/email-halloween-red.jpg" },
    { name: "Halloween countdown", image: "work/email-halloween-countdown.jpg" }
  ],
  logos: [
    { name: "Pastel Label", shape: "square", image: "work/logo-pastel-label.jpg" },
    { name: "Techobits", shape: "square", image: "work/logo-techobits.jpg" },
    { name: "Aaravita", shape: "square", image: "work/logo-aaravita.jpg" },
    { name: "Festiv", shape: "square", image: "work/logo-festiv.jpg" }
  ]
};
