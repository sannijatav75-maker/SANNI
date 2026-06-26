export interface MenuItem {
  id: string;
  name: string;
  hindiName: string;
  category: 'main' | 'bread' | 'rice' | 'beverage' | 'snack';
  description: string;
  priceEstimate: string;
  isPopular: boolean;
  image: string;
}

export interface Feature {
  id: string;
  title: string;
  hindiTitle: string;
  description: string;
  iconName: string;
}

export interface ComparisonCard {
  id: string;
  title: string;
  description: string;
  metric: string;
  highlight: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  source: 'Google' | 'Highway Traveler';
  date: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  isDemo: boolean;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'm1',
    name: 'Dal Fry Special',
    hindiName: 'दाल फ्राई स्पेशल',
    category: 'main',
    description: 'Slow-cooked yellow lentils tempered with ghee, cumin, garlic, and fresh herbs. A comforting highway favorite.',
    priceEstimate: '₹140 - ₹180',
    isPopular: true,
    image: '/src/assets/images/dal_fry_special.jpg'
  },
  {
    id: 'm2',
    name: 'Kadhai Paneer',
    hindiName: 'कढ़ाई पनीर',
    category: 'main',
    description: 'Fresh cottage cheese cubes tossed with bell peppers, onions, and freshly ground whole spices in a rich tomato gravy.',
    priceEstimate: '₹220 - ₹260',
    isPopular: true,
    image: '/src/assets/images/paneer_curry_dish_1782456989327.jpg'
  },
  {
    id: 'm3',
    name: 'Mix Veg Jaipuri',
    hindiName: 'मिक्स वेज जयपुरी',
    category: 'main',
    description: 'A colorful assortment of seasonal vegetables cooked with mild spices and topped with crispy papad pieces.',
    priceEstimate: '₹160 - ₹200',
    isPopular: false,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'm4',
    name: 'Butter Roti / Tandoori Roti',
    hindiName: 'तंदूरी बटर रोटी',
    category: 'bread',
    description: 'Freshly baked whole wheat flatbread in a clay tandoor, brushed with pure desi ghee or butter.',
    priceEstimate: '₹15 - ₹25',
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'm5',
    name: 'Aloo Paratha with White Makkhan',
    hindiName: 'आलू परांठा मक्खन के साथ',
    category: 'bread',
    description: 'Generously stuffed spiced potato flatbread, shallow fried on tawa, served with fresh homemade butter.',
    priceEstimate: '₹60 - ₹80',
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'm6',
    name: 'Jeera Rice / Plain Basmati',
    hindiName: 'जीरा राइस',
    category: 'rice',
    description: 'Fragrant, fluffy long-grain basmati rice tempered with aromatic cumin seeds and coriander.',
    priceEstimate: '₹100 - ₹130',
    isPopular: false,
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'm7',
    name: 'Special Kulhad Chai',
    hindiName: 'कुल्हड़ मसाला चाय',
    category: 'beverage',
    description: 'Traditional highway cardamon-ginger milk tea, brewed to perfection and served in authentic clay cups (kulhad).',
    priceEstimate: '₹20 - ₹30',
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'm8',
    name: 'Samosa & Mirchi Vada Platters',
    hindiName: 'समोसा और मिर्ची वड़ा',
    category: 'snack',
    description: 'Crispy Rajasthani spicy snacks served with sweet tamarind chutney and spicy mint-coriander dip.',
    priceEstimate: '₹40 - ₹60',
    isPopular: false,
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=600'
  }
];

export const FEATURES: Feature[] = [
  {
    id: 'f1',
    title: 'Open 24 Hours',
    hindiTitle: '24 घंटे खुला है',
    description: 'Driving late or starting before dawn? We are always open to serve hot, fresh meals with a warm smile.',
    iconName: 'Clock'
  },
  {
    id: 'f2',
    title: '100% Pure Vegetarian',
    hindiTitle: 'पूर्णतः शाकाहारी',
    description: 'Strictly vegetarian kitchen ensuring complete purity (Pavitra) and hygiene. Ideal for spiritual and traditional travelers.',
    iconName: 'CheckCircle'
  },
  {
    id: 'f3',
    title: 'Dedicated Family Seating',
    hindiTitle: 'परिवार के लिए विशेष व्यवस्था',
    description: 'A clean, quiet, and highly respectful dining zone separated from single-driver areas for family comfort.',
    iconName: 'Users'
  },
  {
    id: 'f4',
    title: 'Clean & Sanitized Restrooms',
    hindiTitle: 'स्वच्छ शौचालय',
    description: 'Hygienic and well-maintained washrooms with running water. A refreshing pitstop during long exhausting road trips.',
    iconName: 'Sparkles'
  },
  {
    id: 'f5',
    title: 'Ample Safe Parking',
    hindiTitle: 'सुरक्षित पार्किंग',
    description: 'Spacious parking right off the highway. (Note: Capacity is unconfirmed, kindly verify with owner on arrival).',
    iconName: 'ShieldCheck'
  },
  {
    id: 'f6',
    title: 'Super-Fast Service',
    hindiTitle: 'त्वरित सेवा',
    description: 'We value your transit time. Fresh food is served hot within minutes of ordering so you can stay on schedule.',
    iconName: 'Zap'
  },
  {
    id: 'f7',
    title: 'Always Freshly Cooked',
    hindiTitle: 'ताजा भोजन',
    description: 'No pre-packaged or stale meals. Every roti is tossed onto the tandoor and every curry made live on your order.',
    iconName: 'Flame'
  },
  {
    id: 'f8',
    title: 'Right On The Highway',
    hindiTitle: 'राजमार्ग पर स्थित',
    description: 'Conveniently located directly on the Jaipur-Ajmer highway with easy-in and easy-out vehicle access.',
    iconName: 'MapPin'
  },
  {
    id: 'f9',
    title: 'Warm Rajasthani Hospitality',
    hindiTitle: 'राजस्थानी मेहमाननवाजी',
    description: 'Embodying \"Athithi Devo Bhava\" with quick attention, warm water on arrival, and customizable spice levels.',
    iconName: 'Heart'
  }
];

export const COMPARISON_CARDS: ComparisonCard[] = [
  {
    id: 'c1',
    title: 'Freshly Prepared Live Food',
    description: 'Most highway rest houses serve bulk-cooked food kept in heating pots. We prepare every single order fresh upon request, guaranteeing steaming hot rotis and rich aromatic gravies.',
    metric: '100%',
    highlight: 'Made to Order'
  },
  {
    id: 'c2',
    title: 'Spacious Family Atmosphere',
    description: 'Instead of crowded truck-only seating, we provide dedicated, beautifully lit, air-cooled family dining zones where you can relax, charge your devices, and eat with complete peace of mind.',
    metric: 'Comfortable',
    highlight: 'Family Friendly'
  },
  {
    id: 'c3',
    title: 'Hygienic Transit Experience',
    description: 'We prioritize clean tables, glass plates, purified water, and sanitized washrooms, raising the highway dining experience to elite premium hospitality standards.',
    metric: 'Premium',
    highlight: 'Hygienic Standards'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Rajesh Sharma',
    role: 'Family Traveler (Delhi to Udaipur)',
    rating: 5,
    text: 'What an absolute gem on the highway! We were traveling with kids and elderly parents at 2 AM. The family seating was incredibly clean, peaceful, and the Paneer Curry with Tandoori Butter Roti was simply outstanding. Genuine Rajasthani hospitality.',
    source: 'Google',
    date: '2 weeks ago'
  },
  {
    id: 't2',
    name: 'Pooja Choudhary',
    role: 'Frequent Commuter (Jaipur to Ajmer)',
    rating: 4,
    text: 'This is my permanent halt. The Kulhad Chai is spectacular and very refreshing. Highly recommend their Dal Fry and hot Tawa Parathas. Safe parking and very quick service. Standard of cleanliness is very high.',
    source: 'Google',
    date: '1 month ago'
  },
  {
    id: 't3',
    name: 'Sandeep Singhal',
    role: 'Road Tripper',
    rating: 5,
    text: 'Finding an authentic 100% pure veg place that is open 24 hours with spotless family seating is rare. Bankey Bihari Pavitra Bhojnalay is exceptionally managed. Friendly owner who made sure we had enough warm ghee rotis.',
    source: 'Highway Traveler',
    date: '3 weeks ago'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Our Welcoming Highway Front',
    category: 'Restaurant Front',
    image: '/src/assets/images/restaurant_exterior_hero_1782456958536.jpg',
    isDemo: true
  },
  {
    id: 'g2',
    title: 'Warm & Spacious Seating for Families',
    category: 'Dining Area',
    image: '/src/assets/images/restaurant_dining_area_1782457002252.jpg',
    isDemo: true
  },
  {
    id: 'g3',
    title: 'Our Signature Traditional Thali',
    category: 'Food',
    image: '/src/assets/images/traditional_indian_thali_1782456973848.jpg',
    isDemo: true
  },
  {
    id: 'g7',
    title: 'Our Premium Dal Fry Special',
    category: 'Food',
    image: '/src/assets/images/dal_fry_special.jpg',
    isDemo: false
  },
  {
    id: 'g4',
    title: 'Live Tandoor & Hygienic Kitchen Area',
    category: 'Kitchen',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800',
    isDemo: true
  },
  {
    id: 'g5',
    title: 'Scenic Rajasthan Highway Outlook',
    category: 'Highway View',
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=800',
    isDemo: true
  },
  {
    id: 'g6',
    title: 'Dedicated Cozy Seating Corners',
    category: 'Family Seating',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800',
    isDemo: true
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'q1',
    question: 'Is Bankey Bihari Pavitra Bhojnalay open 24/7?',
    answer: 'Yes! We are fully operational 24 hours a day, all 7 days of the week, including holidays. You can walk in for hot meals at any hour of the day or night.'
  },
  {
    id: 'q2',
    question: 'Is there separate family seating available?',
    answer: 'Absolutely. We have a dedicated, comfortable, air-cooled family dining section that is separate from other areas. This ensures a quiet, safe, and pleasant environment for families and tourists.'
  },
  {
    id: 'q3',
    question: 'Do you serve purely vegetarian food?',
    answer: 'Yes, we are a 100% "Pavitra" (Pure) Vegetarian restaurant. We do not prepare, serve, or allow any non-vegetarian food in our kitchen or dining premises.'
  },
  {
    id: 'q4',
    question: 'Where exactly are you located and how can we navigate?',
    answer: 'We are situated in Sahajpur, Rajasthan (Google Plus Code: FQXV+9RW). You can easily find us on the highway side with ample parking. Use the "Get Directions" button on our site to navigate directly via Google Maps.'
  },
  {
    id: 'q5',
    question: 'Do you offer takeaway and parcel services?',
    answer: 'Yes, we provide hygienic, leak-proof packaging for all our menu items. You can order hot food packed neatly to enjoy during the remainder of your journey.'
  },
  {
    id: 'q6',
    question: 'How can we contact the owner or pre-order bulk food for a bus/family group?',
    answer: 'You can directly call us at +91 78910 14424, or press the "WhatsApp" button on the website to message us instantly. We can arrange fresh hot meals in advance for larger groups.'
  }
];
