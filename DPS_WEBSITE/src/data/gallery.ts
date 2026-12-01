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
    image: "/gallery-generated/a-moment-of-stillness.jpg",
    alt: "Kathina robe offering ceremony",
    title: { en: "Kathina robe offering", te: "కటిన చివర దాన" },
    description: {
      en: "A glimpse of the Kathina robe offering and the generosity of our community.",
      te: "కటిన చివర దాన కార్యక్రమం మరియు మా సమాజ ఔదార్యపు జ్ఞాపకం.",
    },
    category: { en: "Ceremony", te: "కార్యక్రమం" },
    images: [
      {
        src: "/gallery-generated/a-moment-of-stillness-1.jpg",
        alt: "Kathina robe offering",
      },
      {
        src: "/gallery-generated/a-moment-of-stillness-2.jpg",
        alt: "Community at the Kathina ceremony",
      },
    ],
  },
  {
    slug: "making-space-to-reflect",
    image: "/gallery-generated/making-space-to-reflect.jpg",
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
    image: "/gallery-generated/growing-together.jpg",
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
    image: "/gallery-generated/shared-moments.jpg",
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
    image: "/gallery-generated/finding-calm-in-practice.jpg",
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
    image: "/gallery-generated/learning-from-one-another.jpg",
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
