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
    image: "https://res.cloudinary.com/sxng0qtu/image/upload/f_auto/q_auto/images.jpg",

    alt: "A peaceful meditation space",
    title: { en: "A moment of stillness", te: "నిశ్శబ్దమైన క్షణం" },
    description: {
      en: "A quiet moment to pause, breathe, and reconnect with the present.",
      te: "ఆగి, శ్వాసపై ధ్యాస పెట్టి, వర్తమానంతో మళ్లీ అనుసంధానమయ్యే ప్రశాంత క్షణం.",
    },
    category: { en: "Meditation", te: "ధ్యానం" },
    images: [
      {
        src: "https://res.cloudinary.com/sxng0qtu/image/upload/f_auto/q_auto/pastel-coloured-sunset-landscape-with-female-yoga-pose_1048-21380.avif",
        alt: "Meditation and reflection",
      },
    ],
  },
  {
    slug: "making-space-to-reflect",
    image: "https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=1400&q=85",
    alt: "Meditation and reflection",
    title: { en: "Making space to reflect", te: "ఆత్మపరిశీలనకు సమయం" },
    description: {
      en: "A reminder that a little time for reflection can bring clarity and calm.",
      te: "ఆత్మపరిశీలనకు కొంత సమయం కేటాయించడం స్పష్టతను, ప్రశాంతతను ఇస్తుంది.",
    },
    category: { en: "Practice", te: "సాధన" },
    images: [],
  },
  {
    slug: "growing-together",
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1400&q=85",
    alt: "People connecting at a community gathering",
    title: { en: "Growing together", te: "కలిసి ఎదుగుదాం" },
    description: {
      en: "Our community grows through shared learning, kindness, and time together.",
      te: "కలిసి నేర్చుకోవడం, దయ చూపడం, సమయం గడపడం ద్వారా మన సమాజం ఎదుగుతుంది.",
    },
    category: { en: "Community", te: "సమాజం" },
    images: [],
  },
  {
    slug: "shared-moments",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1400&q=85",
    alt: "Friends spending time together outdoors",
    title: { en: "Shared moments", te: "పంచుకున్న జ్ఞాపకాలు" },
    description: {
      en: "Simple moments together become lasting memories and strengthen our bonds.",
      te: "కలిసి గడిపే సాధారణ క్షణాలే చిరకాల జ్ఞాపకాలుగా మారి మన అనుబంధాలను బలపరుస్తాయి.",
    },
    category: { en: "Gatherings", te: "సమావేశాలు" },
    images: [],
  },
  {
    slug: "finding-calm-in-practice",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1400&q=85",
    alt: "A person practising meditation",
    title: { en: "Finding calm in practice", te: "సాధనలో ప్రశాంతత" },
    description: {
      en: "A glimpse of the stillness and balance that regular practice can nurture.",
      te: "నిత్య సాధన పెంపొందించే నిశ్శబ్దం, సమతుల్యతకు ఒక చిన్న చూపు.",
    },
    category: { en: "Meditation", te: "ధ్యానం" },
    images: [],
  },
  {
    slug: "learning-from-one-another",
    image: "https://images.unsplash.com/photo-1531988042231-d39a9cc12a9a?auto=format&fit=crop&w=1400&q=85",
    alt: "A community sharing time together",
    title: { en: "Learning from one another", te: "ఒకరి నుంచి మరొకరు నేర్చుకుంటూ" },
    description: {
      en: "Every conversation is an opportunity to listen, share, and learn together.",
      te: "ప్రతి సంభాషణలో వినడం, పంచుకోవడం, కలిసి నేర్చుకోవడం సాధ్యమవుతుంది.",
    },
    category: { en: "Community", te: "సమాజం" },
    images: [],
  },
];
