export interface Destination {
  id: string;
  name: string;
  region: 'Hill Country' | 'Cultural Triangle' | 'Coastal & Beach' | 'Wildlife & Nature';
  tagline: string;
  description: string;
  image: string;
  attractions: string[];
  bestExperiences: string[];
}

export interface TourPackage {
  id: string;
  title: string;
  duration: string;
  category: 'Highlights' | 'Hill Country' | 'Adventure' | 'Complete' | 'Grand';
  image: string;
  description: string;
  highlights: string[];
  itinerary: { day: number; title: string; detail: string }[];
  priceNote: string;
}

export interface TravelService {
  id: string;
  title: string;
  iconName: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  image?: string;
}

export interface VisaSuccessCase {
  id: string;
  country: string;
  role: string;
  clientInitials: string;
  departureRoute: string;
  processingTime: string;
  summary: string;
  image: string;
}

export const GCC_WORK_VISAS = [
  {
    country: 'United Arab Emirates (UAE)',
    image: '/src/assets/images/gcc_work_visa_1797251433678.jpg',
    description:
      'Complete UAE employment visa processing, Ministry of Human Resources & Emiratisation (MOHRE) permits, medical fitness tests, Emirates ID, and residence stamping for Dubai, Abu Dhabi, and all emirates.',
    features: [
      'Professional & Skilled Work Visas',
      'MOHRE Work Permit Approval',
      'Medical Test & Emirates ID Assistance',
      'Family Sponsorship Visas',
    ],
  },
  {
    country: 'Saudi Arabia (KSA)',
    image: '/src/assets/images/hero_travels_agency_1797251574529.jpg',
    description:
      'Kingdom of Saudi Arabia work visas, Qiwa contract attestation, embassy submission, Muqeem registration, and Iqama issuance for engineers, medical professionals, and corporate staff.',
    features: [
      'Work Visa Stamping (Muqeem)',
      'Qiwa Contract Attestation',
      'Medical & Police Clearance Guidance',
      'Family & Visit Visas',
    ],
  },
  {
    country: 'Qatar (HAYA A1, A2 & Work Visas)',
    image: '/src/assets/images/hero_travel_agency_flight_1797252011270.jpg',
    description:
      'Complete Qatar visa processing including Qatar HAYA A1 & A2 visas, tourist/residency permits, Doha employment entry visas, Ministry of Interior (MOI) approvals, and police clearance attestations.',
    features: [
      'Qatar HAYA A1 & A2 Visa Services',
      'Employment Entry Permits & RP Stamping',
      'Medical Commission Assistance',
      'Metrash2 & MOI Guidance',
    ],
  },
  {
    country: 'Oman, Bahrain & Kuwait',
    image: '/src/assets/images/flight_ticket_booking_1797251432251.jpg',
    description:
      'Comprehensive work visa processing for the Sultanate of Oman, Kingdom of Bahrain, and State of Kuwait with verified documentation support.',
    features: [
      'Royal Oman Police Work Visas',
      'Bahrain LMRA Work Permits',
      'Kuwait Public Authority Manpower Visas',
      'Fast-track Document Attestation',
    ],
  },
];

export const TICKET_BOOKING_SERVICES = [
  {
    title: 'International Flight Bookings',
    image: '/src/assets/images/flight_ticket_booking_1797251432251.jpg',
    description:
      'Best rates on major international airlines (Emirates, Qatar Airways, SriLankan Airlines, Etihad, Gulf Air, Saudia) from Colombo (CMB) to all GCC destinations and worldwide.',
    features: [
      'Instant E-Ticket Issuance',
      'Flexible Date Changes',
      'Special Corporate & Crew Fares',
      'Multi-City Itineraries',
    ],
  },
  {
    title: 'GCC Route Specialist & Work Visa Holder Fares',
    image: '/src/assets/images/hero_travel_clean_1797252135687.jpg',
    description:
      'Special discounted one-way and return airfares tailored specifically for GCC work visa holders, expats, and family dependents traveling to Dubai, Riyadh, Doha, Muscat, Bahrain, and Kuwait.',
    features: [
      'Extra Baggage Allowance Included',
      'One-Way Work Visa Holder Discounts',
      '24/7 Flight Support',
      'Urgent Departure Bookings',
    ],
  },
];

export const VISA_SUCCESS_HIGHLIGHTS: VisaSuccessCase[] = [
  {
    id: 'vs-1',
    country: 'United Arab Emirates',
    role: 'Site Electrical Technician — Dubai',
    clientInitials: 'M. N. Fazil (Kurunegala)',
    departureRoute: 'CMB → DXB · Emirates',
    processingTime: '14 Working Days',
    summary: 'MOHRE permit verification, GAMCA medical scheduling, SLBFE final approval, and 40kg worker-fare e-ticket completed seamlessly.',
    image: '/src/assets/images/gcc_work_visa_1797251433678.jpg',
  },
  {
    id: 'vs-2',
    country: 'Saudi Arabia (KSA)',
    role: 'Hospitality Supervisor — Riyadh',
    clientInitials: 'R. A. Sampath (Kandy)',
    departureRoute: 'CMB → RUH · Saudia',
    processingTime: '18 Working Days',
    summary: 'Qiwa employment contract attestation, Enjaz/VFS biometrics guidance, embassy visa stamping, and direct Riyadh flight departure.',
    image: '/src/assets/images/flight_ticket_booking_1797251432251.jpg',
  },
  {
    id: 'vs-3',
    country: 'Qatar',
    role: 'Heavy Vehicle Driver — Doha',
    clientInitials: 'K. Selvaraj (Matale)',
    departureRoute: 'CMB → DOH · Qatar Airways',
    processingTime: '12 Working Days',
    summary: 'Qatar QVC/MOI entry visa verification, police clearance attestation, SLBFE clearance, and priority Doha departure.',
    image: '/src/assets/images/hero_travel_agency_flight_1797252011270.jpg',
  },
];

export const DESTINATIONS: Destination[] = [
  {
    id: 'ella',
    name: 'Ella',
    region: 'Hill Country',
    tagline: 'Misty mountain paradise with breathtaking viewpoints and waterfalls.',
    description:
      'A charming mountain village nestled in the central highlands, Ella is famous for its panoramic views, lush green tea estates, and misty mountain gaps.',
    image: '/src/assets/images/tours_sri_lanka_1797251060480.jpg',
    attractions: ['Nine Arch Bridge', "Little Adam's Peak", 'Ravana Falls', 'Ella Rock'],
    bestExperiences: [
      'Scenic train ride through the mountains',
      "Sunrise hike at Little Adam's Peak",
      'Traditional tea factory tour',
    ],
  },
  {
    id: 'sigiriya',
    name: 'Sigiriya',
    region: 'Cultural Triangle',
    tagline: 'Ancient palace fortress atop a towering monolithic rock.',
    description:
      'A UNESCO World Heritage site featuring the magnificent 5th-century rock fortress of King Kasyapa, complete with stunning frescoes and landscaped water gardens.',
    image: '/src/assets/images/destinations_sri_lanka_1797251059079.jpg',
    attractions: [
      'Sigiriya Lion Rock Fortress',
      'Pidurangala Rock',
      'Ancient Water Gardens',
      'Frescoes Gallery',
    ],
    bestExperiences: [
      'Climbing the fortress at sunrise',
      'Pidurangala panoramic view hike',
      'Village bullock cart & catamaran safari',
    ],
  },
  {
    id: 'kandy',
    name: 'Kandy',
    region: 'Cultural Triangle',
    tagline: 'The cultural capital nestled around a serene central lake.',
    description:
      'The spiritual heart of Sri Lanka, home to the Temple of the Sacred Tooth Relic, vibrant cultural dance performances, and lush botanical gardens.',
    image: '/src/assets/images/destinations_sri_lanka_1797251059079.jpg',
    attractions: [
      'Temple of the Tooth Relic',
      'Royal Botanical Gardens Peradeniya',
      'Kandy Lake',
      'Bahirawakanda Buddha Statue',
    ],
    bestExperiences: [
      'Evening puja ceremony at the Temple of the Tooth',
      'Strolling through Royal Orchid gardens',
      'Traditional Kandyan dance show',
    ],
  },
  {
    id: 'nuwara-eliya',
    name: 'Nuwara Eliya',
    region: 'Hill Country',
    tagline: 'Little England with rolling emerald tea gardens and crisp mountain air.',
    description:
      'Known as Little England, this misty hill station features colonial-era architecture, cascading waterfalls, and sprawling tea plantations producing world-class Ceylon tea.',
    image: '/src/assets/images/hero_sri_lanka_1797251058925.jpg',
    attractions: ['Gregory Lake', "Horton Plains & World's End", 'Pedro Tea Estate', 'Victoria Park'],
    bestExperiences: [
      "Trekking to World's End cliff drop",
      'High tea at Grand colonial hotels',
      'Plucking tea leaves in traditional attire',
    ],
  },
  {
    id: 'galle',
    name: 'Galle',
    region: 'Coastal & Beach',
    tagline: 'A historic 17th-century fortified coastal city blending European and Asian architecture.',
    description:
      'Galle Fort is a UNESCO World Heritage site where cobblestone streets are lined with boutiques, cafes, art galleries, and historic ramparts overlooking the Indian Ocean.',
    image: '/src/assets/images/beach_sri_lanka_1797251060931.jpg',
    attractions: ['Galle Fort Ramparts', 'Galle Lighthouse', 'Dutch Reformed Church', 'Maritime Museum'],
    bestExperiences: [
      'Sunset walk along the ancient fort walls',
      'Exploring boutique gem and handicraft shops',
      'Seafood dining by the ocean ramparts',
    ],
  },
  {
    id: 'mirissa',
    name: 'Mirissa',
    region: 'Coastal & Beach',
    tagline: 'Tropical beach haven renowned for whale watching and golden sands.',
    description:
      'A crescent-shaped paradise beach offering world-class whale and dolphin watching excursions, vibrant beachside dining, and gentle turquoise waves.',
    image: '/src/assets/images/beach_sri_lanka_1797251060931.jpg',
    attractions: ['Coconut Tree Hill', 'Mirissa Fisheries Harbor', 'Secret Beach', 'Parrot Rock'],
    bestExperiences: [
      'Morning blue whale watching catamaran cruise',
      'Sunset cocktails at Coconut Tree Hill',
      'Snorkeling with sea turtles',
    ],
  },
  {
    id: 'bentota',
    name: 'Bentota',
    region: 'Coastal & Beach',
    tagline: 'Premier resort town famous for water sports and golden lagoons.',
    description:
      'Situated on the southwestern coast, Bentota offers tranquil river safaris, thrilling water sports, and luxurious beachfront resorts for ultimate relaxation.',
    image: '/src/assets/images/beach_sri_lanka_1797251060931.jpg',
    attractions: ['Madu River Estuary', 'Brief Garden by Bevis Bawa', 'Bentota Beach', 'Turtle Hatchery'],
    bestExperiences: [
      'Madu River boat safari through mangrove tunnels',
      'Jet skiing and banana boat rides',
      'Ayurvedic herbal spa treatments',
    ],
  },
  {
    id: 'yala',
    name: 'Yala National Park',
    region: 'Wildlife & Nature',
    tagline: "The premier wildlife sanctuary with the world's highest leopard density.",
    description:
      "Sri Lanka's most famous national park boasts an astonishing diversity of wildlife including leopards, elephants, sloth bears, and exotic migratory birds.",
    image: '/src/assets/images/wildlife_sri_lanka_1797251060847.jpg',
    attractions: ['Leopard Rock', 'Patana Grasslands', 'Sithulpawwa Rock Temple', 'Coastal lagoons'],
    bestExperiences: [
      'Full-day private 4x4 wildlife safari with expert tracker',
      'Luxury tented camping under the stars',
      'Bird watching at dawn',
    ],
  },
  {
    id: 'arugam-bay',
    name: 'Arugam Bay',
    region: 'Coastal & Beach',
    tagline: 'World-famous surfing mecca on the rugged eastern shore.',
    description:
      'A laid-back surf town offering legendary point breaks, pristine wildlife lagoons, vibrant beach culture, and stunning coastal sunrises.',
    image: '/src/assets/images/beach_sri_lanka_1797251060931.jpg',
    attractions: ['Main Point Surf Break', 'Elephant Rock', 'Lahugala National Park', 'Pottuvil Lagoon'],
    bestExperiences: [
      'Surfing legendary waves at Main Point',
      'Lagoon safari by canoe spotting elephants',
      'Relaxed beach bonfire dinners',
    ],
  },
  {
    id: 'trincomalee',
    name: 'Trincomalee',
    region: 'Coastal & Beach',
    tagline: 'Natural deep-water harbor featuring pristine white sand beaches and ancient temples.',
    description:
      'Home to some of the finest beaches in the Indian Ocean (Nilaveli and Uppuveli), crystal-clear waters for snorkeling, and the cliffside Koneswaram Temple.',
    image: '/src/assets/images/beach_sri_lanka_1797251060931.jpg',
    attractions: ['Koneswaram Temple', 'Pigeon Island National Park', 'Nilaveli Beach', 'Hot Wells of Kanniya'],
    bestExperiences: [
      'Snorkeling with reef sharks at Pigeon Island',
      'Whale and dolphin watching on the east coast',
      'Exploring cliffside Hindu shrines',
    ],
  },
  {
    id: 'anuradhapura',
    name: 'Anuradhapura',
    region: 'Cultural Triangle',
    tagline: 'Ancient sacred capital filled with majestic colossal stupas and sacred bodhi trees.',
    description:
      "The ancient capital of Sri Lanka dating back to the 4th century BC, featuring some of the world's oldest preserved archaeological monuments and sacred Buddhist shrines.",
    image: '/src/assets/images/destinations_sri_lanka_1797251059079.jpg',
    attractions: ['Sri Maha Bodhi Sacred Tree', 'Ruwanwelisaya Stupa', 'Jetavanarama Dagoba', 'Samadhi Buddha Statue'],
    bestExperiences: [
      'Pilgrimage tour of ancient dagobas at sunset',
      'Cycling through archaeological park ruins',
      'Witnessing evening offerings at Sri Maha Bodhi',
    ],
  },
  {
    id: 'dambulla',
    name: 'Dambulla',
    region: 'Cultural Triangle',
    tagline: 'Magnificent cave temple complex housing exquisite ancient murals and statues.',
    description:
      'The largest and best-preserved cave temple complex in Sri Lanka, adorned with over 150 stunning Buddha statues and intricate rock ceiling paintings.',
    image: '/src/assets/images/destinations_sri_lanka_1797251059079.jpg',
    attractions: ['Dambulla Cave Temple', 'Golden Buddha Statue', 'Ibbankatuwa Megalithic Cemetery', 'Rangiri Dambulla Stadium'],
    bestExperiences: [
      'Exploring the 5 sacred cave chambers',
      'Panoramic views from the golden temple plateau',
      'Sampling fresh tropical fruits from roadside stalls',
    ],
  },
];

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'pkg-3d',
    title: 'Sri Lanka Highlights',
    duration: '3 Days / 2 Nights',
    category: 'Highlights',
    image: '/src/assets/images/destinations_sri_lanka_1797251059079.jpg',
    description: 'A swift yet captivating journey covering Sigiriya rock fortress, the cultural heart of Kandy, and lush tea country.',
    highlights: ['Sigiriya Rock Fortress climb', 'Temple of the Tooth Relic in Kandy', 'Tea plantation & waterfall tour in Ramboda'],
    itinerary: [
      { day: 1, title: 'Airport / Colombo to Sigiriya', detail: 'Meet your private AL Tawi chauffeur, transfer to Sigiriya, climb the majestic Lion Rock at afternoon.' },
      { day: 2, title: 'Sigiriya to Kandy via Dambulla', detail: 'Explore Dambulla Cave Temple en route to Kandy. Evening cultural dance & Temple of the Tooth visit.' },
      { day: 3, title: 'Kandy Botanical Gardens & Departure', detail: 'Stroll through Royal Botanical Gardens before scenic transfer back to Colombo or airport.' },
    ],
    priceNote: 'Contact for Price',
  },
  {
    id: 'pkg-5d',
    title: 'Hill Country Escape',
    duration: '5 Days / 4 Nights',
    category: 'Hill Country',
    image: '/src/assets/images/tours_sri_lanka_1797251060480.jpg',
    description: "Immerse yourself in the cool misty mountains, cascading waterfalls, and world-famous train journeys of Sri Lanka's highlands.",
    highlights: ['World famous Kandy to Ella train ride', "Nine Arch Bridge & Little Adam's Peak", "Horton Plains World's End trek", 'Nuwara Eliya tea estates'],
    itinerary: [
      { day: 1, title: 'Arrival & Transfer to Kandy', detail: 'Pick up and scenic drive to Kandy, evening temple tour.' },
      { day: 2, title: 'Scenic Train to Ella', detail: 'Board the iconic blue train through emerald valleys and misty mountain tunnels to Ella.' },
      { day: 3, title: 'Ella Exploration', detail: "Sunrise hike at Little Adam's Peak, visit Nine Arch Bridge and Ravana Falls." },
      { day: 4, title: 'Ella to Nuwara Eliya', detail: 'Drive through tea plantations, visit Pedro tea factory and Horton Plains national park.' },
      { day: 5, title: 'Departure', detail: 'Return transfer to Colombo / Airport with wonderful highland memories.' },
    ],
    priceNote: 'Contact for Price',
  },
  {
    id: 'pkg-7d',
    title: 'Sri Lanka Adventure',
    duration: '7 Days / 6 Nights',
    category: 'Adventure',
    image: '/src/assets/images/wildlife_sri_lanka_1797251060847.jpg',
    description: 'The ultimate blend of ancient wonders, wildlife safaris, misty mountains, and golden beaches.',
    highlights: ['Sigiriya & Dambulla ancient sites', 'Kandy cultural highlights', 'Ella mountain vistas', 'Yala National Park leopard safari', 'Galle Fort coastal charm'],
    itinerary: [
      { day: 1, title: 'Airport to Sigiriya', detail: 'Welcome by Hasri & team, transfer to Sigiriya.' },
      { day: 2, title: 'Sigiriya Rock & Minneriya Safari', detail: 'Climb Sigiriya in morning, evening elephant gathering jeep safari in Minneriya.' },
      { day: 3, title: 'Sigiriya to Kandy', detail: 'Visit Dambulla cave temple, spice garden, and Kandy temple.' },
      { day: 4, title: 'Kandy to Ella via Train', detail: 'Breathtaking train journey to Ella.' },
      { day: 5, title: 'Ella to Yala National Park', detail: 'Drive down south to Yala, evening wildlife safari.' },
      { day: 6, title: 'Yala to Galle Fort', detail: 'Scenic coastal drive, explore UNESCO Galle Fort and ramparts.' },
      { day: 7, title: 'Galle to Colombo / Departure', detail: 'Coastal expressway transfer to airport for departure.' },
    ],
    priceNote: 'Contact for Price',
  },
  {
    id: 'pkg-10d',
    title: 'Complete Sri Lanka Experience',
    duration: '10 Days / 9 Nights',
    category: 'Complete',
    image: '/src/assets/images/hero_sri_lanka_1797251058925.jpg',
    description: 'An in-depth exploration covering cultural triangles, hill stations, wildlife sanctuaries, and pristine southern beaches.',
    highlights: ['Anuradhapura & Polonnaruwa ancient capitals', 'Sigiriya & Dambulla', 'Kandy & Ella mountains', 'Yala leopard safari', 'Mirissa whale watching & beaches'],
    itinerary: [
      { day: 1, title: 'Arrival & Negombo Beach', detail: 'Relaxing coastal start in Negombo after flight.' },
      { day: 2, title: 'Negombo to Anuradhapura', detail: 'Explore ancient sacred capital of Anuradhapura.' },
      { day: 3, title: 'Anuradhapura to Sigiriya', detail: 'Sigiriya Rock Fortress climb and village tour.' },
      { day: 4, title: 'Polonnaruwa ruins & Minneriya', detail: 'Cycle ancient city ruins of Polonnaruwa.' },
      { day: 5, title: 'Sigiriya to Kandy', detail: 'Spice gardens, Dambulla cave temple, Temple of Tooth.' },
      { day: 6, title: 'Kandy to Nuwara Eliya', detail: 'Tea factory visit and waterfall treks.' },
      { day: 7, title: 'Train to Ella', detail: 'Iconic mountain train ride and Nine Arch bridge.' },
      { day: 8, title: 'Ella to Yala Safari', detail: 'Private 4x4 safari in Yala National Park.' },
      { day: 9, title: 'Yala to Mirissa', detail: 'Coastal drive to Mirissa beach, sunset at Coconut Tree Hill.' },
      { day: 10, title: 'Mirissa / Galle to Departure', detail: 'Whale watching option in morning, transfer to airport.' },
    ],
    priceNote: 'Contact for Price',
  },
  {
    id: 'pkg-14d',
    title: 'Grand Sri Lanka Tour',
    duration: '14 Days / 13 Nights',
    category: 'Grand',
    image: '/src/assets/images/beach_sri_lanka_1797251060931.jpg',
    description: 'The ultimate luxury island immersion covering every major region from north to south, east to west in absolute comfort.',
    highlights: ['Full island circumnavigation', 'Trincomalee beaches & snorkeling', 'Cultural Triangle deep dive', 'Highland tea country & train', 'Yala & Udawalawe safaris', 'Galle & Bentota luxury beach stays'],
    itinerary: [
      { day: 1, title: 'Arrival & Negombo', detail: 'Welcome and hotel check-in.' },
      { day: 2, title: 'Negombo to Cultural Triangle', detail: 'Transfer to Sigiriya.' },
      { day: 3, title: 'Sigiriya & Polonnaruwa', detail: 'Rock fortress and ancient ruins.' },
      { day: 4, title: 'Sigiriya to Trincomalee', detail: 'Drive east to Trincomalee white sand beaches.' },
      { day: 5, title: 'Trincomalee & Pigeon Island', detail: 'Snorkeling and Koneswaram temple visit.' },
      { day: 6, title: 'Trincomalee to Kandy', detail: 'Scenic inland transfer to Kandy.' },
      { day: 7, title: 'Kandy cultural day', detail: 'Botanical gardens and cultural dance.' },
      { day: 8, title: 'Kandy to Nuwara Eliya', detail: 'Tea estate exploration.' },
      { day: 9, title: 'Nuwara Eliya to Ella', detail: 'Mountain train ride and Ella sights.' },
      { day: 10, title: 'Ella to Yala National Park', detail: 'Wildlife safari experience.' },
      { day: 11, title: 'Yala to Arugam Bay / Mirissa', detail: 'Southern coastal exploration.' },
      { day: 12, title: 'Mirissa Whale Watching & Galle', detail: 'Whale cruise and Galle Fort.' },
      { day: 13, title: 'Bentota Water Sports & Relaxation', detail: 'River safari and beach resort luxury.' },
      { day: 14, title: 'Departure', detail: 'Transfer to Bandaranaike International Airport.' },
    ],
    priceNote: 'Contact for Price',
  },
];

export const SERVICES: TravelService[] = [
  {
    id: 'gcc-work-visas',
    title: 'GCC Work Visa Services',
    iconName: 'FileText',
    shortDesc: 'All kinds of work visas for UAE, Saudi Arabia, Qatar, Oman, Bahrain, and Kuwait.',
    fullDesc: 'Expert documentation, attestation, medical guidance, and embassy stamping for employment and residence visas across all GCC nations.',
    features: ['UAE, KSA, Qatar, Oman, Bahrain, Kuwait work visas', 'MOHRE & Qiwa contract approvals', 'Medical fitness & ID assistance', 'Fast-track processing'],
    image: '/src/assets/images/gcc_work_visa_1797251433678.jpg',
  },
  {
    id: 'ticket-booking',
    title: 'Flight Ticket Booking',
    iconName: 'Plane',
    shortDesc: 'Best airline rates, one-way & return tickets, and special worker/expat airfares.',
    fullDesc: 'Instant e-ticketing on major international airlines with special discounted fares for GCC work visa holders and holiday travelers.',
    features: ['All major international airlines', 'Special GCC worker fares', 'Flexible date changes & baggage', '24/7 booking support'],
    image: '/src/assets/images/flight_ticket_booking_1797251432251.jpg',
  },
  {
    id: 'airport-transfers',
    title: 'Airport Transfers',
    iconName: 'Car',
    shortDesc: 'Punctual, safe, and comfortable airport pickup and drop-off services across Sri Lanka.',
    fullDesc: 'Start your holiday the moment you land. Our professional chauffeurs meet you right at the arrival lounge with comfortable, air-conditioned luxury vehicles.',
    features: ['24/7 Flight tracking', 'Meet & greet with name board', 'Child safety seats on request', 'Complimentary bottled water & Wi-Fi'],
  },
  {
    id: 'private-transport',
    title: 'Private Transportation',
    iconName: 'ShieldCheck',
    shortDesc: 'Dedicated luxury cars, vans, and coaches with experienced English-speaking chauffeurs.',
    fullDesc: 'Travel at your own pace with our fleet of immaculate vehicles and courteous driver-guides who know every scenic shortcut and hidden gem.',
    features: ['English-speaking expert chauffeur-guides', 'Immaculate air-conditioned fleet', 'Flexible itinerary stops', 'All fuel, parking & toll charges included'],
  },
  {
    id: 'custom-tours',
    title: 'Customized Sri Lanka Tours',
    iconName: 'Compass',
    shortDesc: 'Tailor-made itineraries designed exclusively around your preferences, budget, and schedule.',
    fullDesc: 'Have a specific dream holiday in mind? Share your vision with Hasri and our team, and we will craft a bespoke journey tailored precisely to you.',
    features: ['Personalized itinerary planning', 'Exclusive hotels & boutique villas', 'Dedicated 24/7 concierge support', 'Handpicked authentic local experiences'],
  },
  {
    id: 'family-holidays',
    title: 'Family Holidays',
    iconName: 'Users',
    shortDesc: 'Safe, engaging, and stress-free family travel packages for all generations.',
    fullDesc: 'Create unforgettable family memories with child-friendly wildlife safaris, gentle beach stays, cultural treasure hunts, and comfortable spacious transport.',
    features: ['Child-friendly hotels with pools', 'Engaging interactive activities', 'Flexible pacing for kids', 'Experienced polite guides'],
  },
  {
    id: 'honeymoon-packages',
    title: 'Honeymoon Packages',
    iconName: 'Heart',
    shortDesc: 'Romantic getaways in misty mountain villas and secluded beachfront resorts.',
    fullDesc: 'Celebrate your love amidst Sri Lanka’s most romantic backdrops. Candlelit beach dinners, luxury boutique suites, couples spa treatments, and champagne sunsets.',
    features: ['Romantic villa upgrades', 'Candlelit beach dinners', 'Couples spa treatments', 'Complimentary honeymoon cakes & flowers'],
  },
  {
    id: 'adventure-tours',
    title: 'Adventure Tours',
    iconName: 'Mountain',
    shortDesc: 'Thrilling mountain treks, white-water rafting, surfing, and camping expeditions.',
    fullDesc: 'For the thrill-seekers! Conquer mountain peaks, ride world-class surf waves in Arugam Bay, raft rapid rivers in Kitulgala, and camp under the stars.',
    features: ['Certified adventure guides', 'Top-tier safety equipment', 'Off-the-beaten-path trails', 'Scenic camping setups'],
  },
  {
    id: 'wildlife-safaris',
    title: 'Wildlife Safaris',
    iconName: 'Binoculars',
    shortDesc: 'Private 4x4 jeep safaris in Yala, Wilpattu, Minneriya, and Udawalawe national parks.',
    fullDesc: 'Witness wild leopards, majestic elephants, sloth bears, and hundreds of bird species with expert naturalist trackers in Sri Lanka’s premier parks.',
    features: ['Customized 4x4 safari jeeps', 'Expert tracker naturalists', 'Park permit arrangements', 'Binoculars provided'],
  },
  {
    id: 'cultural-tours',
    title: 'Cultural Tours',
    iconName: 'Landmark',
    shortDesc: 'Explore millennia of ancient kingdoms, sacred temples, and UNESCO heritage wonders.',
    fullDesc: 'Journey through the ancient Cultural Triangle with knowledgeable guides who bring 2,500 years of living history, architecture, and legends to life.',
    features: ['Expert historical guide lecture', 'Priority temple access', 'Traditional village immersion', 'Authentic local culinary tasting'],
  },
  {
    id: 'hotel-booking',
    title: 'Hotel Booking Assistance',
    iconName: 'Hotel',
    shortDesc: 'Access to exclusive rates at luxury resorts, boutique tea bungalows, and beach villas.',
    fullDesc: 'We partner with Sri Lanka’s finest boutique hotels, eco-lodges, and luxury beach resorts to secure the best rooms, views, and complimentary perks.',
    features: ['Handpicked verified hotels', 'Exclusive corporate rates', 'Special celebration arrangements', 'Seamless check-in assistance'],
  },
  {
    id: 'guided-sightseeing',
    title: 'Guided Sightseeing',
    iconName: 'MapPin',
    shortDesc: 'Immersive city walks, spice garden tours, gem mine visits, and tea factory tours.',
    fullDesc: 'Discover the living soul of Sri Lanka with guided tours through historic colonial forts, bustling local bazaars, fragrant spice gardens, and gem treasuries.',
    features: ['Licensed local expert guides', 'Skip-the-line assistance', 'Authentic handicraft workshops', 'Customized daily pacing'],
  },
];

export const GALLERY_IMAGES = [
  {
    url: '/src/assets/images/gcc_work_visa_1797251433678.jpg',
    category: 'Work Visas',
    title: 'GCC Work Visa & Documentation',
  },
  {
    url: '/src/assets/images/flight_ticket_booking_1797251432251.jpg',
    category: 'Ticket Booking',
    title: 'International Flight Ticket Booking',
  },
  {
    url: '/src/assets/images/hero_sri_lanka_1797251058925.jpg',
    category: 'Mountains',
    title: 'Nuwara Eliya Tea Plantations',
  },
  {
    url: '/src/assets/images/destinations_sri_lanka_1797251059079.jpg',
    category: 'Cultural',
    title: 'Sigiriya Rock Fortress',
  },
  {
    url: '/src/assets/images/tours_sri_lanka_1797251060480.jpg',
    category: 'Mountains',
    title: 'Nine Arch Bridge, Ella',
  },
  {
    url: '/src/assets/images/wildlife_sri_lanka_1797251060847.jpg',
    category: 'Wildlife',
    title: 'Yala National Park Leopard',
  },
  {
    url: '/src/assets/images/beach_sri_lanka_1797251060931.jpg',
    category: 'Beaches',
    title: 'Mirissa Sunset Beach',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Mohamed Rameez',
    location: 'Saudi Arabia Work Visa Client',
    tour: 'KSA Work Visa & Air Ticket',
    text: 'AL Tawi Travels handled my Saudi work visa process and flight booking with absolute professionalism. Hasri personally made sure all paperwork was verified. Highly recommended!',
    rating: 5,
  },
  {
    name: 'David & Sarah Jenkins',
    location: 'United Kingdom',
    tour: '7 Days Sri Lanka Adventure',
    text: 'Hasri and AL Tawi Travels made our honeymoon absolutely magical! From the private chauffeur who was always punctual and polite, to the breathtaking hotels and wildlife safaris.',
    rating: 5,
  },
  {
    name: 'Fathima Nusra',
    location: 'UAE Employment Visa Client',
    tour: 'Dubai Work Permit & Ticket',
    text: 'Fastest service for UAE employment visas and ticket booking! Got my visa stamped and flight confirmed within days. Thank you Hasri!',
    rating: 5,
  },
];
