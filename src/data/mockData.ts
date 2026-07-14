export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  specs: {
    processor: string;
    ram: string;
    storage: string;
    display: string;
    battery: string;
    weight: string;
  };
  features: string[];
  stock: number;
  isNew?: boolean;
  isTrending?: boolean;
}

export const mockProducts: Product[] = [
  {
    id: 'zenith-book-pro-x',
    name: 'Zenith Book Pro X',
    brand: 'ZENITH',
    category: 'ultrabook',
    price: 189900,
    originalPrice: 213370,
    discount: 11,
    rating: 4.9,
    reviews: 128,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=1000',
    description: 'Unibody chassis, 3K OLED at 120Hz, and the new Intel Core Ultra 9. Engineered for creators and pros across India.',
    specs: {
      processor: 'Intel Core Ultra 9 185H',
      ram: '32GB LPDDR5X',
      storage: '1TB NVMe SSD',
      display: '14" 3K OLED 120Hz',
      battery: '18.2h',
      weight: '1.28kg'
    },
    features: ['2 Year Warranty', '10-Day Returns', 'No-Cost EMI'],
    stock: 45,
    isNew: true,
    isTrending: true
  },
  {
    id: 'aero-light-m4',
    name: 'Aero Light M4',
    brand: 'AERO',
    category: 'ultrabook',
    price: 129900,
    originalPrice: 147613,
    discount: 12,
    rating: 4.8,
    reviews: 342,
    image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&q=80&w=1000',
    description: 'The thinnest and lightest Aero ever. Powered by the M4 chip for extraordinary performance and all-day battery life.',
    specs: {
      processor: 'Apple M4',
      ram: '16GB Unified',
      storage: '512GB SSD',
      display: '13.6" Liquid Retina',
      battery: '18h',
      weight: '1.24kg'
    },
    features: ['1 Year Warranty', 'Free Express Delivery'],
    stock: 120,
    isTrending: true
  },
  {
    id: 'titan-g9-legion',
    name: 'Titan G9 Legion',
    brand: 'TITAN',
    category: 'gaming',
    price: 245900,
    originalPrice: 276292,
    discount: 11,
    rating: 4.7,
    reviews: 89,
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=1000',
    description: 'Desktop-class performance in a laptop. RTX 4080 graphics and a 240Hz display for the ultimate gaming experience.',
    specs: {
      processor: 'Ryzen 9 8945HX',
      ram: '32GB DDR5',
      storage: '2TB NVMe SSD',
      display: '16" QHD+ 240Hz',
      battery: '8h',
      weight: '2.5kg'
    },
    features: ['Vapor Chamber Cooling', 'RGB Keyboard', 'Xbox Game Pass'],
    stock: 8,
    isTrending: true
  },
  {
    id: 'nova-ultra-13',
    name: 'Nova Ultra 13',
    brand: 'NOVA',
    category: 'business',
    price: 114900,
    originalPrice: 130568,
    discount: 12,
    rating: 4.6,
    reviews: 56,
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=1000',
    description: 'Enterprise-grade security meets ultra-portability. Featuring the new Snapdragon X Elite for groundbreaking efficiency.',
    specs: {
      processor: 'Snapdragon X Elite',
      ram: '16GB LPDDR5x',
      storage: '512GB PCIe 4.0',
      display: '13.4" FHD+ IPS',
      battery: '22h',
      weight: '1.15kg'
    },
    features: ['Fingerprint Reader', 'IR Camera', 'LTE Optional'],
    stock: 30,
    isNew: true
  },
  {
    id: 'mainframe-zero-14',
    name: 'Mainframe Zero 14',
    brand: 'MAINFRAME',
    category: 'student',
    price: 74900,
    originalPrice: 83222,
    discount: 10,
    rating: 4.5,
    reviews: 412,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=1000',
    description: 'The perfect companion for campus life. Durable, reliable, and powerful enough for all your assignments.',
    specs: {
      processor: 'Intel Core Ultra 5 125H',
      ram: '16GB DDR5',
      storage: '512GB SSD',
      display: '14" WUXGA',
      battery: '12h',
      weight: '1.4kg'
    },
    features: ['Spill-resistant keyboard', 'MIL-STD-810H'],
    stock: 200,
    isTrending: true
  },
  {
    id: 'vortex-rift-15',
    name: 'Vortex Rift 15',
    brand: 'VORTEX',
    category: 'gaming',
    price: 135900,
    originalPrice: 151000,
    discount: 10,
    rating: 4.6,
    reviews: 145,
    image: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&q=80&w=1000',
    description: 'Enter the rift with high-octane performance. The sweet spot for 1440p gaming on the go.',
    specs: {
      processor: 'Intel Core i7-14700HX',
      ram: '16GB DDR5',
      storage: '1TB Gen4 SSD',
      display: '15.6" QHD 165Hz',
      battery: '7h',
      weight: '2.2kg'
    },
    features: ['RTX 4060 8GB', 'Advanced Optimus'],
    stock: 42
  }
];

export const categories = [
  { id: 'ultrabook', name: 'Ultrabooks', description: 'Thin, light, all-day battery' },
  { id: 'gaming', name: 'Gaming', description: 'High-refresh, discrete GPU' },
  { id: 'workstation', name: 'Workstations', description: 'Creator & pro workloads' },
  { id: 'business', name: 'Business', description: 'Enterprise grade reliability' },
  { id: 'student', name: 'Student', description: 'Value picks for campus' },
  { id: '2in1', name: '2-in-1', description: 'Convertible & touch' },
];

export const brands = [
  'KINETIC', 'ZENITH', 'AERO', 'TITAN', 'NOVA', 'MAINFRAME', 'VORTEX', 'AERIS'
];
