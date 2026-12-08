export const CURSIVE_FONTS = [
  { id: "caveat", label: "Caveat (Natural Cursive)", family: "'Caveat', cursive" },
  { id: "dancing", label: "Dancing Script (Romantic)", family: "'Dancing Script', cursive" },
  { id: "sacramento", label: "Sacramento (Delicate)", family: "'Sacramento', cursive" },
  { id: "great-vibes", label: "Great Vibes (Calligraphy)", family: "'Great Vibes', cursive" },
  { id: "amsterdam", label: "Amsterdam One (Original Title)", family: "'Amsterdam One', cursive" },
  { id: "schoolbell", label: "Schoolbell (Original Note)", family: "'Schoolbell', cursive" },
];

export const SCRAPBOOK_DATA = {
  // Toggle true while picking your favorite cursive font, set false before sharing
  showFontCustomizer: false,
  defaultTitleFont: "'Amsterdam One','ScrapbookTitle', 'Great Vibes', 'Apple Chancery', 'Dancing Script', cursive",
  bodyFont: "'ScrapbookBody', 'Dancing Script', 'Apple Chancery', cursive",
  defaultBodyFont: "'Caveat','Dancing Script', 'Apple Chancery', cursive",

  assets: {
    pageBg: "./_assets/media/background.jpg",
    diaryBg: "./_assets/media/diary.png",
    heartBadgeIcon: "./_assets/media/pink_heart.png",
    sparkleSticker: "./_assets/media/star.png",
    heartSvg: "./_assets/media/red_multiple_hearts.svg",
  },

cover: {
    line1: "Happy",
    line2: "Birthday",
    line3: "Baby",
    ctaText: "click me!",
    envelopeBack: "./_assets/media/envelope.png",
    envelopeFront: "./_assets/media/outside_envelope.png",
    cameraSticker: "./_assets/media/camera.png",
    cardInsert: "./_assets/media/texture.png",
    sealSticker: "./_assets/media/boe.png",
    bouquetSticker: "./_assets/media/bouquet.png",
  },

  // spread1: {
  //   bookBg: "./_assets/media/dairy.png",
  //   ageNumber: "23",
  //   headingAndNote:
  //     "Happy Birthday baby!\nAnother year of being you, and somehow you keep making life a little better just by being in it. ♡",
  //   signOff: "I love you!",
  //   featuredPolaroid: {
  //     src: "./_assets/media/photos/IMG_6991.jpg",
  //     caption: "Everyday with you is my favorite day.",
  //     rotation: "6deg",
  //   },
  //   stickers: [
  //     "./_assets/media/672503d03e29e96d7d80da420cd66466.png",
  //     "./_assets/media/d8da46956fbf9628fcf723bde564a6ea.png",
  //     "./_assets/media/6699988e073374a70501b7c62b65cb6c.png",
  //     "./_assets/media/f027ba9fc2cd6cc531acca650ea3a033.png",
  //   ],
  // },
  spread1: {
    ageNumber: "23",
    headingAndNote:
      "Happy Birthday Baby!\nAnother year of being you, and\nsomehow you keep making life a little\nbetter just by being in it. ♡",
    signOff: "I love you!",
    featuredPolaroid: {
      src: "./_assets/media/photos/IMG_6991.jpg",
      caption: "Favorite person ♡", // Shown when zoomed in the lightbox
      rotation: "-3deg",
    },
    // Ordered by placement on the diary spread:
    // [0] Cupcake on the "20"
    // [1] Yellow flower (top-left of polaroid)
    // [2] "Favorite person" badge (top-right of polaroid)
    // [3] Twin stars (bottom-right of polaroid)
    stickers: [
      "./_assets/media/cupcake.png",
      "./_assets/media/yellow-flower.png",
      "./_assets/media/favorite-person.png",
      "./_assets/media/star.png",
    ],
  },

  spread2: {
    topNote:
      "It’s kind of funny how a whole year can pass without you even realizing it. There have been so many versions of us packed into these past few months—random plans, stupid jokes, quiet moments, and days that somehow became unforgettable. I hope today reminds you just how loved you are and how much brighter you make the lives of the people around you.",
    bottomNote:
      "I could keep a little box of everything from this year; it would probably be filled with blurry pictures, ridiculous conversations, tiny surprises, and all the moments that meant more than they seemed to at the time. For now, I just want you to enjoy being celebrated today because you absolutely deserve it. ❤️",
    framedMockups: [
      {
        src: "./_assets/media/photos/IMG_6948.png",
        caption: "Cute, Chaotic, Completly Mine", // can go with "our silly train date", "Cute, chaotic, completly mine", "Adoring Your Playful Side"
        rotation: "-2deg",
      },
      {
        src: "./_assets/media/photos/IMG_6711.png",
        caption: "Diwali Made For Two",
        rotation: "2deg",
      },
    ],
    filmstripPhotos: [
      { src: "./_assets/media/photos/IMG_6420.png", caption: "Frame 01" },
      { src: "./_assets/media/photos/IMG_6829.png", caption: "Frame 02" },
      { src: "./_assets/media/photos/IMG_6934.png", caption: "Frame 03" },
      { src: "./_assets/media/photos/IMG_6984.png", caption: "Frame 04" },
      { src: "./_assets/media/photos/IMG_6715.png", caption: "Frame 05" },
    ],
  },

  spread3: {
    journalBg: "./_assets/media/4f5f5e4697e65127fbeda0ff675573d4.png",
    closingLetter:
      "Today is all about celebrating my sweetest, brightest soul. Even though it’s only been a few months—from our first kiss and the first time I held you in my arms, to your stories, random plans like getting caught on our night out,  even the quiet moments, and every day that somehow became unforgettable. I hope today reminds you just how loved you are and how much brighter you make everyone’s life. You’re truly the best person anyone could ask for. ♡",

    polaroid: {
      src: "./_assets/media/photos/IMG_6702.png",
      caption: "Here's to what comes next",
      rotation: "8deg",
    },
    songCard: {
      stickerSrc: "./_assets/media/c27b2757c404218d1bdb9d01ae058d0e.png",
      ctaText: "Play our song",
      songLabel: "Our Song",
      youtubeUrl: "https://youtu.be/GDND88fqt1o?si=zqgI6JxUmfTJuxga",
    },
  },

  // Easily add extra polaroids or "Open When..." notes here
  extraMemories: [
    // {
    //   title: "Open when you miss me",
    //   message: "Write your custom note here...",
    //   photo: "./_assets/media/bb254741b3a99e1df309f65b393f9c79.png",
    // },
  ],
};