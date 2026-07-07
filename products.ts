// ShopSphere seed catalog. Static demo data for the storefront first pass.
// (Will be replaced by Lovable Cloud tables when the backend is wired up.)

export interface Category {
  id: string;
  name: string;
  icon: string;
  blurb: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string; // category id
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  featured?: boolean;
  createdAt: number; // for "latest" sorting
  stock: number;
}

export const categories: Category[] = [
  { id: "electronics", name: "Electronics", icon: "Cpu", blurb: "Smart gadgets & gear" },
  { id: "audio", name: "Audio", icon: "Headphones", blurb: "Sound that moves you" },
  { id: "wearables", name: "Wearables", icon: "Watch", blurb: "Tech on your wrist" },
  { id: "computers", name: "Computers", icon: "Laptop", blurb: "Power to create" },
  { id: "home", name: "Smart Home", icon: "Home", blurb: "A connected home" },
  { id: "gaming", name: "Gaming", icon: "Gamepad2", blurb: "Level up your play" },
  { id: "cameras", name: "Cameras", icon: "Camera", blurb: "Capture every moment" },
  { id: "accessories", name: "Accessories", icon: "Cable", blurb: "The finishing touch" },
];

const img = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=80`;

export const products: Product[] = [
  { id: "aurora-buds", name: "Aurora Pro Wireless Earbuds", brand: "Sonik", category: "audio", price: 149, oldPrice: 199, rating: 4.8, reviews: 1240, image: img("1590658268037-6bf12165a8df"), description: "Active noise cancellation, 32-hour battery, and crystal-clear spatial audio in a feather-light shell.", featured: true, createdAt: 20, stock: 42 },
  { id: "halo-headphones", name: "Halo Studio Headphones", brand: "Sonik", category: "audio", price: 279, oldPrice: 329, rating: 4.9, reviews: 890, image: img("1505740420928-5e560c06d30e"), description: "Reference-grade over-ear headphones with plush memory-foam cushions and 40mm drivers.", featured: true, createdAt: 18, stock: 27 },
  { id: "pulse-watch", name: "Pulse Smartwatch Series 7", brand: "Kairo", category: "wearables", price: 329, oldPrice: 399, rating: 4.7, reviews: 2103, image: img("1523275335684-37898b6baf30"), description: "AMOLED always-on display, ECG, GPS and a 7-day battery to track every heartbeat.", featured: true, createdAt: 19, stock: 60 },
  { id: "nova-laptop", name: "Nova UltraBook 14", brand: "Volt", category: "computers", price: 1299, oldPrice: 1499, rating: 4.8, reviews: 540, image: img("1496181133206-80ce9b88a853"), description: "14-inch Retina-class display, 18-hour battery, and whisper-quiet all-day performance.", featured: true, createdAt: 17, stock: 15 },
  { id: "orbit-speaker", name: "Orbit 360 Smart Speaker", brand: "Sonik", category: "audio", price: 129, rating: 4.6, reviews: 760, image: img("1608043152269-423dbba4e7e1"), description: "Room-filling 360° sound with built-in voice assistant and adaptive EQ.", createdAt: 16, stock: 88 },
  { id: "vision-cam", name: "Vision 4K Action Camera", brand: "Lynx", category: "cameras", price: 399, oldPrice: 449, rating: 4.7, reviews: 430, image: img("1526170375885-4d8ecf77b99f"), description: "Rugged, waterproof 4K/120fps camera with hyper-smooth stabilization.", createdAt: 15, stock: 33 },
  { id: "quantum-mouse", name: "Quantum Wireless Mouse", brand: "Volt", category: "accessories", price: 59, oldPrice: 79, rating: 4.5, reviews: 980, image: img("1527864550417-7fd91fc51a46"), description: "Ergonomic silent-click mouse with 8K DPI sensor and USB-C fast charge.", createdAt: 14, stock: 120 },
  { id: "titan-console", name: "Titan X Gaming Console", brand: "Volt", category: "gaming", price: 499, rating: 4.9, reviews: 3200, image: img("1486401899868-0e435ed85128"), description: "4K/120Hz gaming with ultra-fast SSD and a library of thousands of titles.", featured: true, createdAt: 13, stock: 9 },
  { id: "spectra-keyboard", name: "Spectra Mechanical Keyboard", brand: "Volt", category: "accessories", price: 119, oldPrice: 149, rating: 4.7, reviews: 660, image: img("1587829741301-dc798b83add3"), description: "Hot-swappable RGB mechanical keyboard with satisfying tactile switches.", createdAt: 12, stock: 74 },
  { id: "nimbus-hub", name: "Nimbus Smart Home Hub", brand: "Kairo", category: "home", price: 89, rating: 4.4, reviews: 410, image: img("1558002038-1055907df827"), description: "Control lights, locks and climate from one elegant touchscreen hub.", createdAt: 11, stock: 95 },
  { id: "flux-charger", name: "Flux 3-in-1 Charging Dock", brand: "Kairo", category: "accessories", price: 69, oldPrice: 89, rating: 4.6, reviews: 1120, image: img("1583863788434-e58a36330cf0"), description: "Charge phone, watch and earbuds at once on a sleek magnetic stand.", createdAt: 10, stock: 140 },
  { id: "zen-tablet", name: "Zen Tab Pro 11", brand: "Volt", category: "computers", price: 649, oldPrice: 749, rating: 4.7, reviews: 380, image: img("1544244015-0df4b3ffc6b0"), description: "11-inch liquid display tablet with stylus support and desktop-class chip.", createdAt: 9, stock: 38 },
  { id: "echo-drone", name: "Echo Mini Camera Drone", brand: "Lynx", category: "cameras", price: 599, rating: 4.5, reviews: 220, image: img("1473968512647-3e447244af8f"), description: "Palm-sized drone with 4K gimbal camera and 34-minute flight time.", createdAt: 8, stock: 21 },
  { id: "glow-lamp", name: "Glow Ambient Smart Lamp", brand: "Kairo", category: "home", price: 79, oldPrice: 99, rating: 4.6, reviews: 540, image: img("1507473885765-e6ed057f782c"), description: "16-million-color ambient lamp that syncs with music and routines.", createdAt: 7, stock: 110 },
  { id: "strike-headset", name: "Strike Pro Gaming Headset", brand: "Sonik", category: "gaming", price: 149, oldPrice: 189, rating: 4.7, reviews: 870, image: img("1618366712010-f4ae9c647dcb"), description: "Surround-sound gaming headset with noise-isolating mic and RGB accents.", createdAt: 6, stock: 64 },
  { id: "core-phone", name: "Core X5 Smartphone", brand: "Volt", category: "electronics", price: 899, oldPrice: 999, rating: 4.8, reviews: 4100, image: img("1511707171634-5f897ff02aa9"), description: "6.7-inch OLED, triple 50MP camera system and a two-day battery.", featured: true, createdAt: 5, stock: 52 },
  { id: "band-fit", name: "Fit Band Active 3", brand: "Kairo", category: "wearables", price: 59, rating: 4.4, reviews: 1900, image: img("1575311373937-040b8e1fd5b6"), description: "Slim fitness band with SpO2, sleep tracking and 14-day battery.", createdAt: 4, stock: 200 },
  { id: "prism-monitor", name: "Prism 27\" 4K Monitor", brand: "Volt", category: "computers", price: 449, oldPrice: 549, rating: 4.8, reviews: 300, image: img("1527443224154-c4a3942d3acf"), description: "27-inch 4K HDR monitor with 99% sRGB and USB-C single-cable setup.", createdAt: 3, stock: 29 },
  { id: "vibe-mini", name: "Vibe Mini Bluetooth Speaker", brand: "Sonik", category: "audio", price: 49, oldPrice: 69, rating: 4.5, reviews: 2600, image: img("1589003077984-894e133dabab"), description: "Pocket-sized waterproof speaker with punchy bass and 20-hour battery.", createdAt: 2, stock: 320 },
  { id: "guardian-cam", name: "Guardian Smart Security Cam", brand: "Kairo", category: "home", price: 129, oldPrice: 159, rating: 4.6, reviews: 720, image: img("1558002038-1055907df827"), description: "2K indoor security camera with night vision and AI motion alerts.", createdAt: 1, stock: 85 },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);
export const getCategory = (id: string) => categories.find((c) => c.id === id);
export const featuredProducts = products.filter((p) => p.featured);
export const latestProducts = [...products].sort((a, b) => b.createdAt - a.createdAt).slice(0, 8);