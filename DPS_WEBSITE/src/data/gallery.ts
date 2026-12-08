export type GalleryItem = {
  slug: string;
  image: string;
  alt: string;
  title: { en: string; te: string };
  description: { en: string; te: string };
  category: { en: string; te: string };
  images: { src: string; alt: string }[];
};

export const galleryItems: GalleryItem[] = [
  {
    slug: "a-moment-of-stillness",
    image: "/gallery/kathina-pooja.jpg",
    alt: "Kathina robe offering ceremony",
    title: { en: "Kathina robe offering", te: "కటిన చివర దాన" },
    description: {
      en: "A glimpse of the Kathina robe offering and the generosity of our community.",
      te: "కటిన చివర దాన కార్యక్రమం మరియు మా సమాజ ఔదార్యపు జ్ఞాపకం.",
    },
    category: { en: "Ceremony", te: "కార్యక్రమం" },
    images: [
      {
        src: "/gallery/kathina-pooja-1.jpg",
        alt: "Kathina robe offering",
      },
      {
        src: "/gallery/kathina-pooja-2.jpg",
        alt: "Community at the Kathina ceremony",
      },
    ],
  },
];
