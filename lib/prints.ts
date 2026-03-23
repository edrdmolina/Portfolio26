export type PrintSize = {
  label: string;
  price: number;
};

export type Print = {
  id: string;
  title: string;
  subtitle: string;
  camera: string;
  filmStock: string;
  location: string;
  category: "landscape" | "street";
  edition: number;
  image: string;
  sizes: PrintSize[];
  featured?: boolean;
};

export const PRINT_SIZES: PrintSize[] = [
  { label: "8×10", price: 85 },
  { label: "11×14", price: 145 },
  { label: "16×20", price: 220 },
];

export const prints: Print[] = [
  {
    id: "horizontals-at-zion",
    title: "Horizontals at Zion",
    subtitle: "Utah canyon light, medium format.",
    camera: "Fuji GS645",
    filmStock: "Kodak Gold / Cinestill 50D",
    location: "Zion National Park, UT",
    category: "landscape",
    edition: 25,
    image: "https://picsum.photos/seed/zion-canyon/800/1000",
    sizes: PRINT_SIZES,
    featured: true,
  },
  {
    id: "pink-sand-dunes",
    title: "Pink Sand Dunes State Park",
    subtitle: "Pastel dunes on Cinestill.",
    camera: "Fuji GS645",
    filmStock: "Cinestill 50D",
    location: "Pink Sand Dunes State Park, UT",
    category: "landscape",
    edition: 25,
    image: "https://picsum.photos/seed/pink-dunes/800/1000",
    sizes: PRINT_SIZES,
    featured: true,
  },
  {
    id: "grand-staircase",
    title: "The Grand Staircase",
    subtitle: "National Monument, Kodak rendered.",
    camera: "Leica M4-2",
    filmStock: "Kodak",
    location: "Grand Staircase–Escalante National Monument, UT",
    category: "landscape",
    edition: 25,
    image: "https://picsum.photos/seed/grand-staircase/800/1000",
    sizes: PRINT_SIZES,
    featured: true,
  },
  {
    id: "canyon-lands-morning",
    title: "Good Morning, Canyon Lands",
    subtitle: "Dawn over the Colorado Plateau.",
    camera: "Leica M4-2",
    filmStock: "Vision3 250D ECN-2",
    location: "Canyonlands National Park, UT",
    category: "landscape",
    edition: 25,
    image: "https://picsum.photos/seed/canyonlands/800/1000",
    sizes: PRINT_SIZES,
  },
  {
    id: "washington-square-activities",
    title: "Washington Square Park Activities",
    subtitle: "A Saturday afternoon in black and white.",
    camera: "Leica M4-2",
    filmStock: "Kentmere Pan 400",
    location: "Washington Square Park, New York, NY",
    category: "street",
    edition: 25,
    image: "https://picsum.photos/seed/washington-sq/800/1000",
    sizes: PRINT_SIZES,
  },
  {
    id: "new-york-couples",
    title: "Couples",
    subtitle: "New York street series — grain and grit.",
    camera: "Leica M4-2",
    filmStock: "Kentmere Pan 400",
    location: "New York, NY",
    category: "street",
    edition: 25,
    image: "https://picsum.photos/seed/nyc-couples/800/1000",
    sizes: PRINT_SIZES,
  },
];
