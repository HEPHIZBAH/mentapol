/*
  MENTAPOL website content.
  This is the only file you need to edit for contact details, photos, books, testimonials and the teaching.
  Keep the quotes and commas as they are. Photos go in assets/img/ and are written as "assets/img/name.webp".
*/
window.SITE = {
  // true  = gold "Still needed" notes show what is missing.
  // false = the notes disappear and empty sections stay hidden.
  draft: false,

  contact: {
    whatsapp: "2348069168208",          // country code, no + and no leading 0
    whatsappShown: "0806 916 8208",     // how the number is written on the page
    phone: "0805 981 8558",
    email: "goodnessudoh67@gmail.com",
    city: "",                           // e.g. "Lagos, Nigeria"
    facebook: "",                       // full link
    youtube: ""                         // full link
  },

  photos: {
    hero: "assets/img/rev-goodness-udoh.webp",
    about: "assets/img/teaching-hand.webp",
    aboutAlt: "Rev. Goodness Udoh teaching with a microphone at the General Gathering in Nairobi, Kenya"
  },

  about: {
    bio: [],        // extra paragraphs, added after the ones already on about.html
    credentials: [
      { title: "Over 35 years in law enforcement", detail: "Retired Assistant Commandant, Nigeria Security and Civil Defence Corps (NSCDC)", photo: "" },
      { title: "Professional Diploma in Criminology and Security Management", detail: "Olabisi Onabanjo University, Nigeria", photo: "" },
      { title: "Master's degree in Pastoral Theology", detail: "A minister and preacher of the word", photo: "" }
    ]
  },

  // Paste seller links between the brackets: links: ["https://www.amazon.com/dp/..."]
  // The button names itself (Buy on Amazon, Buy on Selar, Buy from seller). For two sellers: ["link one", "link two"].
  // While links is empty, the button opens WhatsApp to ask where to get the book.
  // The first three show on the home page.
  products: [
    { type: "Book", title: "Put Safety In The Mind Of A Child", subtitle: "Life-saving Security Lessons for Children, Parents and Teachers", links: [],
      about: "Before A-B-C, SAFETY. Simple, unforgettable lessons that teach a child Ask First, Code Word, Shout and Tell, and protect them from strangers, abuse, kidnap and accidents.",
      cover: "assets/img/book-put-safety.webp" },
    { type: "Book", title: "Wise As Serpents, Harmless As Doves", subtitle: "A Handbook of Practical Security for African Pastors, Churches and Christian Homes", links: [],
      about: "Jesus commanded it. This handbook shows pastors how to obey it. Practical church security, protection of worshippers, children, offerings, premises and the pastor's family, without losing our Christian witness.",
      cover: "assets/img/book-wise-as-serpents.webp" },
    { type: "Book", title: "Security & Safety Education For Children", subtitle: "Book & Workbook", links: [],
      about: "The complete MENTAPOL curriculum for ages 6 to 13. Bible story, real-life story, safety skill, role-play and prayer in every lesson. For Sunday schools, Christian schools and parents at home.", cover: "" },
    { type: "Book", title: "Security Alert", subtitle: "1000+ Security and Safety Tips For Every Occasion", links: [],
      about: "Your pocket bodyguard. Over 1,000 tested tips for home, church, school, road, travel, office, market, phone and internet. Open any page, save a life.", cover: "" },
    { type: "Book", title: "Be Sober, Be Vigilant", subtitle: "Balancing Our Faith With Active Vigilance", links: [],
      about: "We pray, and we watch. This book destroys the false choice between faith and security. God is our Keeper, and He has given us eyes to keep watch.", cover: "" },
    { type: "Book", title: "Shine Your Eyes", subtitle: "Be Security Conscious", links: [],
      about: "The Nigerian street wisdom, turned into a security doctrine. How to read people, places and danger signs before trouble starts. Prevention is cheaper than rescue.", cover: "" }
  ],

  gallery: [
    { src: "assets/img/teaching-hand.webp", alt: "Rev. Goodness Udoh teaching with a microphone at a lectern", caption: "Teaching at the General Gathering, Nairobi, October 2026" },
    { src: "assets/img/group-church.webp", alt: "Men and women standing together in front of a church stage", caption: "Church event, August 2026" },
    { src: "assets/img/group-steps.webp", alt: "A large group of men and women on the steps of a building", caption: "Group photo, November 2026" },
    { src: "assets/img/teaching-raised.webp", alt: "Rev. Goodness Udoh raises a hand to his ear while speaking", caption: "General Gathering, Nairobi, October 2026" },
    { src: "assets/img/kenya-table.webp", alt: "Three men at a conference table holding a framed photograph", caption: "General Gathering, Nairobi, October 2026" },
    { src: "assets/img/kenya-stage.webp", alt: "Two men in front of the stage at the General Gathering", caption: "General Gathering, Nairobi, October 2026" }
  ],

  // Real words from real people only. { quote: "", name: "", role: "Children's pastor, ..." }
  testimonials: [],

  teaching: {
    title: "Wise as serpents, harmless as doves",
    paragraphs: [
      "For too long, African Christians and pastors were made to believe a dangerous lie: \u201cSecurity is for government only. Just pray.\u201d So we prayed, but we left our gates open. We trusted, but we did not watch. And the enemy came in.",
      "Jesus already gave us the strategy: \u201cBe ye therefore wise as serpents, and harmless as doves.\u201d (Matthew 10:16) It is time to obey Him."
    ]
  }
};
