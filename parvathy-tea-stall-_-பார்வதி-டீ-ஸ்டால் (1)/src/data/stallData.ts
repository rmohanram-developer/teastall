import heroTeaImg from '../assets/images/hero_south_indian_tea_1796493475156.jpg';
import filterCoffeeImg from '../assets/images/speciality_filter_coffee_1796493476084.jpg';
import kuzhiPaniyaramImg from '../assets/images/speciality_kuzhi_paniyaram_1796493475439.jpg';
import miniBondaImg from '../assets/images/speciality_mini_bonda_1796493476741.jpg';
import lemonTeaImg from '../assets/images/speciality_lemon_tea_1796493478497.jpg';
import aboutStallImg from '../assets/images/about_tea_stall_snacks_1796493479324.jpg';

export const BUSINESS_INFO = {
  name: 'Parvathy Tea Stall',
  tamilName: 'பார்வதி டீ ஸ்டால்',
  category: 'Tea Store',
  rating: '4.2',
  reviewCount: '2,121',
  phoneDisplay: '+91 84389 28580',
  phoneShort: '84389 28580',
  phoneHref: 'tel:+918438928580',
  addressLines: [
    'Sri Sakthi Vinayaka Complex,',
    'Bommaikuttaimedu,',
    'Sellappampatty,',
    'Tamil Nadu 637019, India.',
  ],
  fullAddress:
    'Sri Sakthi Vinayaka Complex, Bommaikuttaimedu, Sellappampatty, Tamil Nadu 637019, India.',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Parvathy+Tea+Stall+Sri+Sakthi+Vinayaka+Complex+Bommaikuttaimedu+Sellappampatty+Tamil+Nadu+637019',
  mapsReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=Parvathy+Tea+Stall+Sellappampatty',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Specialities', href: '#specialities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
] as const;

export const IMAGES = {
  heroTea: heroTeaImg,
  filterCoffee: filterCoffeeImg,
  kuzhiPaniyaram: kuzhiPaniyaramImg,
  miniBonda: miniBondaImg,
  lemonTea: lemonTeaImg,
  aboutStall: aboutStallImg,
} as const;

export interface SpecialityItem {
  id: string;
  name: string;
  tamilName: string;
  category: string;
  description: string;
  image?: string;
  imageAlt?: string;
}

export const PHOTO_SPECIALITIES: SpecialityItem[] = [
  {
    id: 'traditional-tea',
    name: 'Traditional Tea',
    tamilName: 'சுவையான டீ',
    category: 'Hot Beverage',
    description:
      'Steaming hot, full-bodied tea served in classic glass tumblers—a comforting companion for any time of day.',
    image: heroTeaImg,
    imageAlt: 'Steaming hot traditional South Indian tea in a clear glass tumbler at Parvathy Tea Stall',
  },
  {
    id: 'fresh-coffee',
    name: 'Fresh Coffee',
    tamilName: 'சூடான காபி',
    category: 'Hot Beverage',
    description:
      'Rich, aromatic hot coffee poured fresh with a velvety froth for a bright and satisfying break.',
    image: filterCoffeeImg,
    imageAlt: 'Hot frothy South Indian coffee served in a traditional stainless steel davara and tumbler',
  },
  {
    id: 'kuzhi-paniyaram',
    name: 'Kuzhi Paniyaram',
    tamilName: 'குழி பணியாரம்',
    category: 'Popular Favourite',
    description:
      'Golden, crisp-edged bites with a soft centre—a customer favourite enjoyed fresh alongside chutney.',
    image: kuzhiPaniyaramImg,
    imageAlt: 'Golden South Indian kuzhi paniyaram served on a banana leaf with kadalai chutney',
  },
  {
    id: 'mini-bonda',
    name: 'Mini Bonda',
    tamilName: 'மினி போண்டா',
    category: 'Tea-Time Snack',
    description:
      'Warm, crisp golden mini bondas prepared for quick bites and pleasant tea-time conversations.',
    image: miniBondaImg,
    imageAlt: 'Crispy golden South Indian mini bondas served on a banana leaf with chutney',
  },
  {
    id: 'lemon-tea',
    name: 'Lemon Tea',
    tamilName: 'லெமன் டீ',
    category: 'Refreshing Cup',
    description:
      'Bright, light, and soothing amber lemon tea served hot for a crisp and refreshing sip.',
    image: lemonTeaImg,
    imageAlt: 'Hot amber South Indian lemon tea in a classic faceted glass tumbler',
  },
  {
    id: 'traditional-snacks',
    name: 'Traditional Snacks',
    tamilName: 'பாரம்பரிய சிற்றுண்டிகள்',
    category: 'Daily Variety',
    description:
      'A welcoming selection of South Indian savoury snacks ready for a quick stop or relaxed takeaway.',
    image: aboutStallImg,
    imageAlt: 'Assorted traditional South Indian snacks and hot tea glasses on the counter at Parvathy Tea Stall',
  },
];

export const CHUTNEY_SPECIALITY: SpecialityItem = {
  id: 'kadalai-chutney',
  name: 'Kadalai Chutney',
  tamilName: 'கடலை சட்னி',
  category: 'Signature Accompaniment',
  description:
    'Smooth, flavourful kadalai chutney celebrated by regulars as the ideal pairing for hot kuzhi paniyaram and mini bonda.',
};

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  spanClass: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'glass-tea',
    title: 'Hot Tea in Traditional Glass Cups',
    caption: 'Classic steaming tea served in traditional glass tumblers.',
    image: heroTeaImg,
    alt: 'Hot tea in a traditional glass cup with steam rising at Parvathy Tea Stall',
    spanClass: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'south-indian-coffee',
    title: 'South Indian Coffee',
    caption: 'Rich hot coffee served in traditional davara and tumbler.',
    image: filterCoffeeImg,
    alt: 'Hot South Indian coffee in stainless steel davara and tumbler',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'kuzhi-paniyaram-gallery',
    title: 'Kuzhi Paniyaram',
    caption: 'Popular golden kuzhi paniyaram paired with kadalai chutney.',
    image: kuzhiPaniyaramImg,
    alt: 'Freshly prepared kuzhi paniyaram and kadalai chutney on a banana leaf',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'mini-bonda-gallery',
    title: 'Mini Bonda',
    caption: 'Crisp tea-time mini bondas served warm.',
    image: miniBondaImg,
    alt: 'Plate of crispy golden South Indian mini bondas with chutney',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'lemon-tea-snacks',
    title: 'Lemon Tea & Snacks',
    caption: 'Refreshing hot lemon tea alongside classic snacks.',
    image: lemonTeaImg,
    alt: 'Warm glowing glass of South Indian lemon tea on a wooden counter',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'stall-atmosphere',
    title: 'Tea Stall Atmosphere',
    caption: 'Friendly hospitality and a welcoming neighbourhood counter.',
    image: aboutStallImg,
    alt: 'Welcoming traditional Tamil tea stall counter with hot tea and fresh snacks',
    spanClass: 'md:col-span-2 md:row-span-1',
  },
];

export interface ReviewHighlight {
  id: string;
  label: string;
  highlight: string;
  summary: string;
}

export const REVIEW_HIGHLIGHTS: ReviewHighlight[] = [
  {
    id: 'review-1',
    label: 'Customer Feedback Highlight',
    highlight: 'Flavorful tea, delicious snacks, and a nice spot for a quick bite.',
    summary: 'Praised for quick refreshment',
  },
  {
    id: 'review-2',
    label: 'Customer Feedback Highlight',
    highlight: 'Very tasty tea and snacks. Famous for kuzhi paniyaram and kadalai chutney.',
    summary: 'Signature snack pairing',
  },
  {
    id: 'review-3',
    label: 'Customer Feedback Highlight',
    highlight: 'Hot coffee and mini bondas made for a pleasant refreshment experience.',
    summary: 'Warm hospitality & variety',
  },
];
