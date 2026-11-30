export type GalleryItem = {
  image: string;
  alt: string;
  title: { en: string; te: string };
  category: { en: string; te: string };
};

export const galleryItems: GalleryItem[] = [
  {
    image: "https://res.cloudinary.com/sxng0qtu/image/upload/" +
      "f_auto/q_auto/Screenshot_2026-11-30_112821.png",
    alt: "A peaceful meditation space",
    title: { en: "A moment of stillness", te: "నిశ్శబ్దమైన క్షణం" },
    category: { en: "Meditation", te: "ధ్యానం" },
  },
  {
    image: "https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=1400&q=85",
    alt: "Meditation and reflection",
    title: { en: "Making space to reflect", te: "ఆత్మపరిశీలనకు సమయం" },
    category: { en: "Practice", te: "సాధన" },
  },
  {
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1400&q=85",
    alt: "People connecting at a community gathering",
    title: { en: "Growing together", te: "కలిసి ఎదుగుదాం" },
    category: { en: "Community", te: "సమాజం" },
  },
  {
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1400&q=85",
    alt: "Friends spending time together outdoors",
    title: { en: "Shared moments", te: "పంచుకున్న జ్ఞాపకాలు" },
    category: { en: "Gatherings", te: "సమావేశాలు" },
  },
  {
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1400&q=85",
    alt: "A person practising meditation",
    title: { en: "Finding calm in practice", te: "సాధనలో ప్రశాంతత" },
    category: { en: "Meditation", te: "ధ్యానం" },
  },
  {
    image: "https://images.unsplash.com/photo-1531988042231-d39a9cc12a9a?auto=format&fit=crop&w=1400&q=85",
    alt: "A community sharing time together",
    title: { en: "Learning from one another", te: "ఒకరి నుంచి మరొకరు నేర్చుకుంటూ" },
    category: { en: "Community", te: "సమాజం" },
  },
];
