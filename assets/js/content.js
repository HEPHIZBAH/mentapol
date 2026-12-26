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
    { type: "Book", title: "Wise As Serpents, Harmless As Doves", subtitle: "A Practical Security Handbook for African Pastors, Churches and Christian Homes", isbn: "978-978-58104-9-3", year: "2026", links: [],
      about: "Jesus commanded it. This handbook shows pastors how to obey it. Practical church security, protection of worshippers, children, offerings, premises and the pastor's family, without losing our Christian witness.",
      cover: "assets/img/book-wise-as-serpents.webp" },
    { type: "Book", title: "Security & Safety Education For Children", subtitle: "Book & Workbook", isbn: "978-978-48383-3-7", year: "2012", links: [],
      about: "The complete MENTAPOL curriculum for ages 6 to 13. Bible story, real-life story, safety skill, role-play and prayer in every lesson. For Sunday schools, Christian schools and parents at home.", cover: "assets/img/book-safety-education.webp" },
    { type: "Book", title: "Security Alert", subtitle: "1000+ Security and Safety Tips For Every Occasion", isbn: "", year: "2023", links: [],
      about: "Your pocket bodyguard. Over 1,000 tested tips for home, church, school, road, travel, office, market, phone and internet. Open any page, save a life.", cover: "" },
    { type: "Book", title: "Be Sober, Be Vigilant", subtitle: "Balancing Our Faith With Active Vigilance", isbn: "978-978-48383-5-1", year: "2021", links: [],
      about: "We pray, and we watch. This book destroys the false choice between faith and security. God is our Keeper, and He has given us eyes to keep watch.", cover: "assets/img/book-be-sober.webp" },
    { type: "Book", title: "Shine Your Eyes", subtitle: "Be Security Conscious", isbn: "978-978-48383-0-6", year: "2012", links: [],
      about: "The Nigerian street wisdom, turned into a security doctrine. How to read people, places and danger signs before trouble starts. Prevention is cheaper than rescue.", cover: "" }
  ],

  // size is optional: "width x height" of the photo stops the page jumping while it loads.
  gallery: [
    { src: "assets/img/church-extinguisher.webp", size: "409x468", alt: "Speaker lifts a fire extinguisher from a table while explaining into a microphone", caption: "Fire safety training, December 2022" },
    { src: "assets/img/church-audience.webp", size: "731x547", alt: "A full church hall seated facing a screen that shows a fire extinguisher", caption: "Church training, December 2022" },
    { src: "assets/img/camp-speaking.webp", size: "409x468", alt: "Speaker with a microphone on a raised platform, rows of young people in white behind him", caption: "Open-air session, November 2022" },
    { src: "assets/img/action-pointing.webp", size: "589x808", alt: "Rev. Goodness Udoh points up at a screen titled Merging natural and spiritual strategies", caption: "General Gathering, Nairobi, October 2026" },
    { src: "assets/img/group-church.webp", size: "731x547", alt: "Men and women standing together in front of a church stage", caption: "Church event, August 2026" },
    { src: "assets/img/action-walking.webp", size: "1140x708", alt: "Rev. Goodness Udoh walks across the stage, microphone in hand, gesturing as he explains", caption: "General Gathering, Nairobi, October 2026" },
    { src: "assets/img/teaching-hand.webp", size: "960x695", alt: "Rev. Goodness Udoh teaching with a microphone at a lectern", caption: "General Gathering, Nairobi, October 2026" },
    { src: "assets/img/group-steps.webp", size: "731x547", alt: "A large group of men and women on the steps of a building", caption: "Group photo, November 2026" },
    { src: "assets/img/action-definitions.webp", size: "589x455", alt: "A screen showing his definitions of wisdom, serpents and security beside live video of Rev. Goodness Udoh", caption: "His definitions of wisdom and security, on screen" },
    { src: "assets/img/action-explaining.webp", size: "940x638", alt: "Rev. Goodness Udoh speaks with force, one hand raised", caption: "General Gathering, Nairobi, October 2026" },
    { src: "assets/img/kenya-table.webp", size: "731x547", alt: "Three men at a conference table holding a framed photograph", caption: "General Gathering, Nairobi, October 2026" },
    { src: "assets/img/action-applause.webp", size: "1334x768", alt: "People in the front rows clap as Rev. Goodness Udoh takes his seat", caption: "Applause in Nairobi, October 2026" }
  ],

  // Real words from real people only. { quote: "", name: "", role: "Children's pastor, ..." }
  testimonials: [],

  teaching: {
    title: "Security in Christ: why Christmas is worth celebrating by every human",
    paragraphs: [
      "Every human being is looking for security. Security for life, for family, for the future, for eternity. But the first security failure in history happened in a garden, and the ultimate security was restored by a child born in Bethlehem.",
      "In Genesis 2:15, God placed Adam in Eden to abad and shamar it, to work it and to guard it. Adam was commissioned as gardener and watchman. But in Genesis 3, he failed to guard. The serpent entered, Eve was deceived, Adam disobeyed, and mankind lost Eden, lost fellowship, and lost security. For the first time, man was naked, ashamed, afraid, and hiding from God among the trees.",
      "Yet look carefully at how God judged that day. It reveals His love.",
      "To the serpent, God said in Genesis 3:14, “Cursed are you.” Satan is under a curse. Directly. Personally. Eternally.",
      "But to Adam, God did not say, “Cursed are you.” In Genesis 3:17, He said, “Cursed is the ground because of you.” God cursed the ground, not Adam. He did not curse Eve either. There were consequences for their disobedience: pain, thorns, sweat, toil, and death. But man, made in God’s image, was not cursed by God.",
      "Even the banishment from Eden was a demonstration of pure love. God drove them out lest they eat of the tree of life and live forever in a fallen state, Genesis 3:22. To live forever in sin and separation from God would have been hell without end. So God posted (angelic security guards) - cherubim - with a flaming sword at the east gate, guarding man from a worse forever. And before sending them out, He clothed them with coats of skins, Genesis 3:21. The first sacrifice. The first covering. Grace was on duty.",
      "But skins could cover shame; they could not lift the curse or conquer death. For true security, God Himself had to come.",
      "That is Christmas.",
      "The baby in the manger was the Last Adam, come to reverse the failure of the first Adam. Apostle Paul teaches this in Romans 5: by one man’s offence death reigned, but much more by Jesus Christ, grace reigns unto eternal life.",
      "For every minus of Adam, we have addition in Christ. For every subtraction of Eden, we have multiplication in Jesus.",
      "Adam failed to guard a garden; Jesus guarded us with His life. Adam brought thorns from cursed ground; Jesus wore a crown of thorns. Adam’s sin cursed the earth; on Golgotha, Christ’s innocent blood dropped on that ground and lifted the curse. Galatians 3:13 says Christ redeemed us from the curse, being made a curse for us.",
      "In Eden, cherubim guarded us out. In Christ, God guards us in. Jesus said, “Neither shall any man pluck them out of my hand,” John 10:28. Peter says we are “kept by the power of God,” 1 Peter 1:5. That is security no fence, no gate, no army, no religious piety can give: security of soul, security of eternity.",
      "This is why Christmas is worth celebrating by every human - Christian, Muslim, Buddhist, etc. We lost a garden; He gives a kingdom. We lost the tree of life; He gives eternal life. We lost security in Adam; we find perfect security in Jesus Christ.",
      "From Eden to Golgotha, God has loved us, covered us, and kept us.",
      "Merry Christmas.",
      "Goodness Udoh (The Watchman), Safety+Plus Consult"
    ]
  }
};
