
import { Category, Service } from './types';

export const SERVICES: Service[] = [
  // Beauty & Bridal
  {
    id: '1',
    name: 'Bridal Studio & Professional Makeup',
    category: Category.BEAUTY,
    priceRange: 'Premium',
    description: 'Expert bridal transformations with luxury products and experienced artists.',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600'
  },
//   {
//   id: '2',
//   name: 'Mehandi, Nail Art & Bangles Stall',
//   category: Category.BEAUTY,
//   priceRange: 'Standard',
//   description: 'Traditional Mehandi artists and a vibrant stall for bangles and nail customization.',
//   image: 'https://images.unsplash.com/photo-1601050690597-2a8c2c1e2d34'
// },

//   // Decor
//   {
//     id: '3',
//     name: 'New Trending Decor Collection',
//     category: Category.DECOR,
//     priceRange: 'Custom',
//     description: 'Modern and trending themes tailored to your unique personality.',
//     image: 'https://images.unsplash.com/photo-1519225495806-7d5d7672f23b?auto=format&fit=crop&w=600&q=80'

//   },
  {
    id: '4',
    name: 'Wedding Garland (Traditional)',
    category: Category.DECOR,
    priceRange: 'Affordable',
    description: 'Freshly handpicked flowers for elegant and spiritual garlands.',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600'
  },
  {
    id: '5',
    name: 'Plate Decor & Arthi Decor',
    category: Category.DECOR,
    priceRange: 'Artistic',
    description: 'Detailed handicraft for puja thalis and ceremonial plates.',
    image: 'https://images.unsplash.com/photo-1606293926075-69a00dbfde81?q=80&w=600'
  },
  {
    id: '6',
    name: 'Stage Decoration (Grand Scale)',
    category: Category.DECOR,
    priceRange: 'Premium',
    description: 'Massive floral and LED stage setups for that royal feel.',
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=600'
  },
  // Entertainment
  {
    id: '7',
    name: 'Welcome Girls (Kerala Style)',
    category: Category.ENTERTAINMENT,
    priceRange: 'Premium',
    description: 'Traditional Kerala welcome with Kasavu sarees and lamp ceremony.',
    image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?q=80&w=600'
  },
  // {
  //   id: '8',
  //   name: 'KATHAKALI Team Performance',
  //   category: Category.ENTERTAINMENT,
  //   priceRange: 'Exclusive',
  //   description: 'Live world-class Kathakali dance and storytelling team.',
  //   image: 'https://images.unsplash.com/photo-1599307730998-132049d9f583?q=80&w=600'
  // },
  {
    id: '9',
    name: 'Horse Chariot & Horse Dance',
    category: Category.ENTERTAINMENT,
    priceRange: 'Luxury',
    description: 'A grand royal entry with decorated horses and majestic chariots.',
    image: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?q=80&w=600'
  },
  {
    id: '10',
    name: 'CO2 Jumbo Paper Blaster & Popperz',
    category: Category.ENTERTAINMENT,
    priceRange: 'Standard',
    description: 'Cinematic entries with high-power confetti and CO2 effects.',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=600'
  },
  {
    id: '11',
    name: 'DJ, Lighting & Sound System',
    category: Category.ENTERTAINMENT,
    priceRange: 'Dynamic',
    description: 'Pro DJ setups with intelligent fancy lighting and top-tier audio.',
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=600'
  },
  // {
  //   id: '12',
  //   name: 'Punjabi Dhol, Drums & Thappatham',
  //   category: Category.ENTERTAINMENT,
  //   priceRange: 'Energetic',
  //   description: 'Loud and festive percussion groups to get the party started.',
  //   image: 'https://images.unsplash.com/photo-1514525253361-b83a859b127e?q=80&w=600'
  // },
  {
    id: '13',
    name: 'Dancing Girls Performance',
    category: Category.ENTERTAINMENT,
    priceRange: 'Professional',
    description: 'Choreographed group dances in various styles (Classical/Contemporary).',
    image: 'https://images.unsplash.com/photo-1547153760-18fc86324498?q=80&w=600'
  },
  {
    id: '14',
    name: 'Teddy Bear & Toy Mascot',
    category: Category.ENTERTAINMENT,
    priceRange: 'Affordable',
    description: 'Friendly life-size mascots to entertain kids and guests.',
    image: 'https://images.unsplash.com/photo-1559454403-b8fb88521f11?q=80&w=600'
  },
  // Catering
  {
    id: '15',
    name: 'The Best Kalyana Biriyani (Non-Veg)',
    category: Category.CATERING,
    priceRange: 'High Class',
    description: 'Authentic firewood-cooked Seeraga Samba Biriyani with rich flavors.',
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=600'
  },
  {
    id: '16',
    name: 'High Class Vegetarian Catering',
    category: Category.CATERING,
    priceRange: 'Premium',
    description: 'A massive spread of traditional South Indian veg delicacies.',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=600'
  },
  // {
  //   id: '17',
  //   name: 'Juice, Icecream & Candies Bar',
  //   category: Category.CATERING,
  //   priceRange: 'Vibrant',
  //   description: 'Assorted live counters for refreshing treats and sweet delights.',
  //   image: 'https://images.unsplash.com/photo-1505394033323-42474221bc3b?q=80&w=600'
  // },
  // {
  //   id: '18',
  //   name: 'Wedding & Birthday Designer Cakes',
  //   category: Category.CATERING,
  //   priceRange: 'Custom',
  //   description: 'Delicious multi-tier cakes customized for your special theme.',
  //   image: 'https://images.unsplash.com/photo-1535254973040-607b474cb80d?q=80&w=600'
  // },
  // Logistics
  {
    id: '19',
    name: 'Photography & Videography',
    category: Category.LOGISTICS,
    priceRange: 'Cinematic',
    description: 'Capturing moments through Candid and Traditional photography.',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=600'
  },
  // {
  //   id: '20',
  //   name: 'Sivakasi Crackers (Grand Display)',
  //   category: Category.LOGISTICS,
  //   priceRange: 'Standard',
  //   description: 'High-quality safe firework displays for celebrations.',
  //   image: 'https://images.unsplash.com/photo-1533230393619-3f328f2445e9?q=80&w=600'
  // },
  {
    id: '21',
    name: 'Professional Bouncers & Security',
    category: Category.LOGISTICS,
    priceRange: 'Standard',
    description: 'Well-trained security personnel for high-profile events.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600'
  },
  // {
  //   id: '22',
  //   name: 'Custom Invitation Cards',
  //   category: Category.LOGISTICS,
  //   priceRange: 'Varied',
  //   description: 'From traditional scrolls to modern digital video invites.',
  //   image: 'https://images.unsplash.com/photo-1574621100236-d25b64cfdd03?q=80&w=600'
  // },
  // // Packages
  {
    id: '23',
    name: 'Honeymoon Packages (Domestic/Intl)',
    category: Category.PACKAGES,
    priceRange: 'Luxury',
    description: 'Tailor-made travel experiences for the newlyweds.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600'
  },
  {
    id: '24',
    name: 'NNM_GIFT World & Custom Gifts',
    category: Category.PACKAGES,
    priceRange: 'Artistic',
    description: 'Unique return gifts and personalized mementos for guests.',
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=600'
  }
];

export const OWNER_WHATSAPP = "919000000000"; // Placeholder - owner's number
export const OWNER_EMAIL = "nannilamaashar@gmail.com";
