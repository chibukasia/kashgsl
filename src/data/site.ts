/* ------------------------------------------------------------------ */
/*  Single source of truth for site-wide content.                      */
/*  Update copy, contacts and service details here.                    */
/* ------------------------------------------------------------------ */

export const site = {
  name: 'Kash General Suppliers Limited',
  shortName: 'Kash General Suppliers',
  legalName: 'Kash General Suppliers Limited',
  tagline: 'One trusted partner. Every service you need.',
  description:
    'Kash General Suppliers Limited is a Kenyan multi-service company delivering accommodation, quality food products and reliable transport — all under one trusted roof.',
  url: 'https://kashgeneralsuppliers.co.ke',
  email: 'info@shopinn.co.ke', // testing inbox
  phoneDisplay: '+254 700 000 000',
  phoneHref: '+254700000000',
  whatsappDisplay: '+254 711 000 000',
  whatsappHref: '254711000000',
  address: {
    street: 'Kenyatta Avenue',
    city: 'Nairobi',
    region: 'Nairobi County',
    country: 'Kenya',
    countryCode: 'KE',
  },
  hours: 'Mon – Sat: 7:00 AM – 8:00 PM',
  founded: '2018',
  // Web3Forms access key — replace with your real key from https://web3forms.com
  web3formsKey: 'YOUR-WEB3FORMS-ACCESS-KEY',
  social: {
    facebook: 'https://facebook.com/',
    instagram: 'https://instagram.com/',
    twitter: 'https://twitter.com/',
    linkedin: 'https://linkedin.com/',
  },
} as const;

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Hospitality', href: '/hospitality' },
  { label: 'Food Products', href: '/food-products' },
  { label: 'Transport', href: '/transport' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

/* ----------------------------- Services ---------------------------- */

export type SubService = {
  title: string;
  description: string;
  image: string;
  features: string[];
};

export type ServicePillar = {
  slug: string;
  href: string;
  accent: 'blue' | 'teal' | 'amber' | 'crimson';
  eyebrow: string;
  title: string;
  short: string;
  heroLine: string;
  intro: string;
  image: string;
  highlights: string[];
  subServices: SubService[];
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
};

// Pexels photos depicting Kenyan / African scenes, sized on the fly.
// (Stable, free, no attribution required — swap IDs to change a photo.)
const img = (id: string, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}`;

export const services: ServicePillar[] = [
  {
    slug: 'hospitality',
    href: '/hospitality',
    accent: 'blue',
    eyebrow: 'Stay With Us',
    title: 'Hospitality',
    short: 'Premium Airbnbs, hotels, lodges & serviced stays curated for comfort across Kenya.',
    heroLine: 'Rest easy, wherever business or leisure takes you.',
    intro:
      'From self-check-in Airbnb apartments to full-service hotels and luxury safari lodges, Kash General Suppliers connects you with refined, secure and well-located stays. Every property in our network is vetted for comfort, safety and honest pricing — so you book with total confidence.',
    image: img('12715584'),
    highlights: [
      'Hand-vetted, verified properties',
      'Instant booking & flexible check-in',
      'Transparent, all-inclusive pricing',
      '24/7 guest support',
    ],
    subServices: [
      {
        title: 'Airbnb & Serviced Apartments',
        description:
          'Fully furnished short-stay apartments with fast Wi-Fi, kitchens and self check-in — ideal for travellers, remote workers and families who want a home away from home.',
        image: img('34672504'),
        features: ['Self check-in', 'Fast Wi-Fi & workspace', 'Fully equipped kitchens', 'Daily & weekly rates'],
      },
      {
        title: 'Hotels & Lodges',
        description:
          'Comfortable rooms and suites from trusted hotel partners, complete with housekeeping, dining and conference facilities for both business and leisure guests.',
        image: img('24807132'),
        features: ['Housekeeping daily', 'On-site dining', 'Conference & events', 'Business & leisure rates'],
      },
      {
        title: 'Corporate & Group Stays',
        description:
          'Negotiated rates and managed bookings for teams, events and long stays. We handle the logistics so your people simply arrive and settle in.',
        image: img('9833512'),
        features: ['Negotiated group rates', 'Single point of contact', 'Long-stay packages', 'Invoiced billing'],
      },
    ],
    metaTitle: 'Hospitality in Kenya — Airbnbs, Hotels, Lodges & Serviced Stays',
    metaDescription:
      'Book vetted Airbnbs, hotels, luxury lodges and serviced apartments across Kenya with Kash General Suppliers. Transparent pricing, flexible check-in and 24/7 guest support.',
    keywords: [
      'hospitality Kenya',
      'Airbnb Kenya',
      'hotels in Kenya',
      'luxury safari lodge Kenya',
      'serviced apartments Nairobi',
      'accommodation booking Kenya',
    ],
  },
  {
    slug: 'food-products',
    href: '/food-products',
    accent: 'amber',
    eyebrow: 'Farm To Table',
    title: 'Food Products & Fresh Supply',
    short: 'Quality butchery, farm-fresh produce and great eateries — sourced and served with care.',
    heroLine: 'Fresh, traceable, and always delivered on time.',
    intro:
      'Kash General Suppliers brings the whole food chain together — premium butchery, farm-fresh produce and well-run eateries. We work directly with trusted farmers and producers so households, restaurants and institutions get quality they can taste and supply they can rely on.',
    image: img('2255935'),
    highlights: [
      'Direct-from-farm sourcing',
      'Cold-chain handled, hygiene first',
      'Wholesale & retail quantities',
      'Reliable scheduled delivery',
    ],
    subServices: [
      {
        title: 'Butchery & Meat',
        description:
          'Fresh, hygienically handled beef, goat, lamb and poultry — expertly cut to order. Halal options available, with bulk supply for homes, hotels and restaurants.',
        image: img('8477071'),
        features: ['Cut to order', 'Halal options', 'Cold-chain handled', 'Bulk & retail supply'],
      },
      {
        title: 'Farm Produce',
        description:
          'Seasonal fruits, vegetables, grains and cereals sourced straight from vetted Kenyan farmers — picked fresh and delivered fast to lock in flavour and nutrition.',
        image: img('8633675'),
        features: ['Farm-direct sourcing', 'Seasonal & fresh', 'Graded & sorted', 'Wholesale pricing'],
      },
      {
        title: 'Restaurants & Eateries',
        description:
          'Hearty, freshly cooked local and continental meals from our partner eateries — for dine-in, takeaway and event catering that keeps guests coming back.',
        image: img('29122090'),
        features: ['Local & continental', 'Dine-in & takeaway', 'Event catering', 'Hygiene-certified kitchens'],
      },
    ],
    metaTitle: 'Food Products in Kenya — Butchery, Farm Produce & Eateries',
    metaDescription:
      'Premium butchery, farm-fresh produce and quality eateries from Kash General Suppliers. Wholesale and retail food supply with reliable delivery across Kenya.',
    keywords: [
      'butchery Kenya',
      'fresh farm produce Kenya',
      'meat supplier Nairobi',
      'restaurant supply Kenya',
      'vegetable supplier',
    ],
  },
  {
    slug: 'transport',
    href: '/transport',
    accent: 'teal',
    eyebrow: 'Move Freely',
    title: 'Transport & Mobility',
    short: 'Long-distance, short-distance, cab hailing and car hire — safe, on-time, every time.',
    heroLine: 'Wherever you are headed, we get you there.',
    intro:
      'Mobility made simple. Whether you are crossing the country, dashing across town, hailing a quick cab or hiring a car for the week, Kash General Suppliers offers vetted drivers, well-maintained vehicles and clear, upfront pricing — built around your schedule.',
    image: img('32512194'),
    highlights: [
      'Vetted, professional drivers',
      'Well-maintained, insured fleet',
      'Upfront, fair pricing',
      'GPS-tracked trips',
    ],
    subServices: [
      {
        title: 'Long-Distance Travel',
        description:
          'Comfortable inter-city and cross-country journeys with experienced drivers and reliable vehicles — perfect for upcountry trips, group travel and intercity business.',
        image: img('18029613'),
        features: ['Inter-city routes', 'Experienced drivers', 'Comfort & rest stops', 'Group bookings'],
      },
      {
        title: 'Short-Distance Trips',
        description:
          'Quick, dependable transfers around town — airport runs, errands and daily commutes handled with speed, safety and a friendly driver.',
        image: img('6552198'),
        features: ['Airport transfers', 'City commutes', 'Fast pickup', 'Fixed fares'],
      },
      {
        title: 'Cab Hailing',
        description:
          'On-demand rides at your fingertips. Request a nearby vetted driver, track your trip in real time and pay cashless — convenience without the wait.',
        image: img('18346535'),
        features: ['On-demand pickup', 'Real-time tracking', 'Cashless payment', 'Vetted drivers'],
      },
      {
        title: 'Car Hire',
        description:
          'Self-drive or chauffeured car hire by the day, week or month. A clean, well-serviced fleet from compact saloons to SUVs — fully insured and ready to roll.',
        image: img('5288744'),
        features: ['Self-drive or chauffeur', 'Daily / weekly / monthly', 'Saloons to SUVs', 'Fully insured'],
      },
    ],
    metaTitle: 'Transport in Kenya — Long & Short Distance, Cabs & Car Hire',
    metaDescription:
      'Reliable long-distance and short-distance transport, cab hailing and car hire across Kenya from Kash General Suppliers. Vetted drivers, insured fleet, fair pricing.',
    keywords: [
      'car hire Kenya',
      'taxi Nairobi',
      'cab hailing Kenya',
      'long distance travel Kenya',
      'car rental Nairobi',
    ],
  },
];

export const stats = [
  { value: '15K+', label: 'Happy customers served' },
  { value: '3', label: 'Core service divisions' },
  { value: '47', label: 'Counties reached' },
  { value: '24/7', label: 'Customer support' },
];

export const values = [
  {
    title: 'Trust First',
    body: 'Every property, product and driver is vetted. We earn your confidence on each transaction — no surprises, no shortcuts.',
    accent: 'blue' as const,
  },
  {
    title: 'Quality You Feel',
    body: 'From farm-fresh produce to spotless vehicles and comfortable stays, quality is the standard we refuse to compromise.',
    accent: 'amber' as const,
  },
  {
    title: 'Always On Time',
    body: 'Reliability is our promise. Deliveries, pickups and check-ins happen when we say they will — your time matters.',
    accent: 'teal' as const,
  },
  {
    title: 'Local & Caring',
    body: 'Proudly Kenyan, we support local farmers, drivers and hosts while serving our community with genuine care.',
    accent: 'crimson' as const,
  },
];

export const steps = [
  { n: '01', title: 'Tell us what you need', body: 'Reach out by phone, WhatsApp or our contact form — a stay, a supply order or a ride.' },
  { n: '02', title: 'We match & confirm', body: 'We pair you with the right vetted partner and confirm clear, upfront pricing.' },
  { n: '03', title: 'Sit back — we deliver', body: 'Enjoy your stay, receive your order or take your trip, backed by 24/7 support.' },
];

export const testimonials = [
  {
    quote:
      'Kash sorted our office team’s upcountry travel and accommodation in one call. Smooth, affordable and genuinely reliable.',
    name: 'Wanjiru K.',
    role: 'Operations Lead, Nairobi',
    accent: 'blue' as const,
  },
  {
    quote:
      'Our restaurant gets fresh produce and quality meat delivered like clockwork. The consistency has been a game-changer.',
    name: 'Otieno M.',
    role: 'Restaurant Owner, Kisumu',
    accent: 'amber' as const,
  },
  {
    quote:
      'I hired a car for a week and the whole process was effortless. Clean vehicle, fair price, friendly service.',
    name: 'Achieng A.',
    role: 'Frequent Traveller',
    accent: 'teal' as const,
  },
];
