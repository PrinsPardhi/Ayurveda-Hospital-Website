export const SITE_CONFIG = {
  name: "Dhanvantari Ayurvedic Hospital",
  shortName: "Dhanvantari",
  tagline: "Ancient Wisdom, Modern Healing",
  description:
    "Experience authentic Ayurvedic healing at Dhanvantari Hospital, Mumbai — classical treatments personalised to your body constitution by an expert AYUSH physician.",
  phone: "+91 98765 43210",
  altPhone: "+91 22 4567 8901",
  email: "info@dhanvantarihospital.com",
  address: "42, Wellness Avenue, Bandra West, Mumbai, Maharashtra 400050",
  city: "Mumbai",
  state: "Maharashtra",
  country: "India",
  pincode: "400050",
  whatsapp: "919876543210",
  instagram: "https://instagram.com/dhanvantarihospital",
  facebook: "https://facebook.com/dhanvantarihospital",
  youtube: "https://www.youtube.com/embed/gSmpPjuFX6A",
  googleMapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.0!2d72.8296!3d19.0595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sDhanvantari+Ayurvedic+Hospital!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin",
  hours: {
    weekdays: "Mon – Sat: 8:00 AM – 8:00 PM",
    sunday: "Sun: 9:00 AM – 2:00 PM",
    emergency: "24/7 Emergency Consultation Available",
  },
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Treatments", href: "/treatments" },
  { label: "Doctors", href: "/doctors" },
  { label: "Facilities", href: "/facilities" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const TREATMENTS = [
  {
    id: "panchakarma",
    name: "Panchakarma",
    description:
      "A comprehensive 5-step detox that removes deep-seated toxins, balances doshas, and rejuvenates every cell.",
    icon: "Sparkles",
    duration: "7–21 days",
    color: "#4A7043",
    tag: "Most Popular",
  },
  {
    id: "abhyanga",
    name: "Abhyanga",
    description:
      "Full-body warm herbal oil massage that improves circulation, relieves stress, and nourishes the skin deeply.",
    icon: "Droplets",
    duration: "60–90 min",
    color: "#6B8F6B",
    tag: "",
  },
  {
    id: "shirodhara",
    name: "Shirodhara",
    description:
      "A continuous stream of warm medicated oil poured on the forehead, inducing profound mental calm and clarity.",
    icon: "Wind",
    duration: "45–60 min",
    color: "#C17A3F",
    tag: "Signature",
  },
  {
    id: "nasyam",
    name: "Nasyam",
    description:
      "Therapeutic nasal administration of herbal oils that clears the head channels and treats ENT disorders.",
    icon: "Activity",
    duration: "30–45 min",
    color: "#4A7043",
    tag: "",
  },
  {
    id: "kativasti",
    name: "Kati Vasti",
    description:
      "A specialized treatment for lower back pain using a dough dam filled with warm medicated oil on the spine.",
    icon: "Shield",
    duration: "45 min",
    color: "#6B8F6B",
    tag: "",
  },
  {
    id: "pizhichil",
    name: "Pizhichil",
    description:
      "Royal Ayurvedic oil bath treatment that combines warmth and medicated oils for total musculoskeletal relief.",
    icon: "Crown",
    duration: "60–90 min",
    color: "#8C2F2F",
    tag: "Royal Therapy",
  },
  {
    id: "njavara",
    name: "Njavarakizhi",
    description:
      "Bolus massage using rice cooked in milk and herbal decoctions, rejuvenating muscles and improving skin tone.",
    icon: "Leaf",
    duration: "60–75 min",
    color: "#C17A3F",
    tag: "",
  },
  {
    id: "udwarthanam",
    name: "Udwarthanam",
    description:
      "Invigorating herbal powder massage that reduces excess fat tissue, improves skin texture and body lightness.",
    icon: "Zap",
    duration: "45–60 min",
    color: "#4A7043",
    tag: "",
  },
];

export const DOCTORS = [
  {
    id: "rajesh-sharma",
    name: "Dr. Rajesh Sharma",
    designation: "Chief Ayurvedic Physician & Founder",
    specialization: "Panchakarma & Internal Medicine",
    experience: "30+ years",
    qualification: "BAMS, MD (Ayu), Ph.D",
    initials: "RS",
    gradient: "from-[#4A7043] to-[#2d4a2a]",
    photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&h=700&fit=crop&q=85",
    bio: "Dr. Rajesh Sharma founded Dhanvantari Ayurvedic Hospital in 2022 after 28 years of practice at leading Ayurvedic institutions across Maharashtra and Kerala. Since opening, he has treated over 400 patients for chronic, lifestyle and stress-related disorders — combining classical Nadi Pariksha (pulse diagnosis) with modern clinical assessment.",
    specializations: ["Panchakarma Detox", "Chronic Disease Management", "Digestive Disorders", "Stress & Anxiety", "Joint & Musculoskeletal"],
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Ananya Krishnamurthy",
    location: "Pune",
    treatment: "Panchakarma",
    rating: 5,
    text: "After years of chronic back pain and fatigue, I finally found lasting relief through Panchakarma. The doctors here are incredibly knowledgeable and the entire team makes you feel truly cared for. Life-changing experience.",
    initials: "AK",
  },
  {
    id: 2,
    name: "Rajan Mehta",
    location: "Delhi",
    treatment: "Shirodhara",
    rating: 5,
    text: "The Shirodhara treatment transformed my stress levels completely. I came with severe anxiety and insomnia — after two weeks I was sleeping like a baby. The peaceful environment adds so much to the healing.",
    initials: "RM",
  },
  {
    id: 3,
    name: "Sunita Patel",
    location: "Ahmedabad",
    treatment: "Abhyanga + Kativasti",
    rating: 5,
    text: "Dr. Sharma diagnosed my condition with incredible precision through pulse reading alone. The combination of Abhyanga and Kativasti treatments healed my sciatica in just 10 days. Truly ancient wisdom at work.",
    initials: "SP",
  },
  {
    id: 4,
    name: "James & Maria Oliveira",
    location: "Goa",
    treatment: "Rejuvenation Package",
    rating: 5,
    text: "We traveled from Lisbon specifically for the 21-day rejuvenation program. Worth every mile. The customized diet, treatments, and lifestyle guidance have completely reset our health. We'll be back every year.",
    initials: "JO",
  },
  {
    id: 5,
    name: "Kavitha Sundaram",
    location: "Chennai",
    treatment: "Women's Wellness",
    rating: 5,
    text: "Dr. Meenakshi's expertise in women's health is unmatched. She addressed my hormonal imbalance holistically, without side effects. My cycles are regular for the first time in years. I'm deeply grateful.",
    initials: "KS",
  },
  {
    id: 6,
    name: "Vikram Singh",
    location: "Jaipur",
    treatment: "Njavarakizhi",
    rating: 5,
    text: "As a professional athlete, I was skeptical about Ayurveda. But Njavarakizhi for my knee injury showed results faster than conventional therapy. My performance has improved and I now include regular Ayurvedic care in my routine.",
    initials: "VS",
  },
];

export const FACILITIES = [
  {
    id: "consultation",
    name: "Private Consultation Suites",
    description: "4 private consultation rooms for confidential one-on-one consultations with our physician.",
    icon: "Stethoscope",
  },
  {
    id: "therapy",
    name: "Therapy Treatment Rooms",
    description: "3 dedicated Panchakarma therapy rooms with premium herbal oils and traditional Kerala-style treatment tables.",
    icon: "Heart",
  },
  {
    id: "pharmacy",
    name: "Classical Ayurvedic Pharmacy",
    description: "In-house pharmacy with 80+ authentic classical formulations sourced and prepared using traditional methods.",
    icon: "FlaskConical",
  },
  {
    id: "yoga",
    name: "Yoga & Meditation Hall",
    description: "A serene 3,000 sq ft hall for daily yoga, pranayama, and guided meditation sessions with expert instructors.",
    icon: "Sun",
  },
  {
    id: "diet",
    name: "Ayurvedic Dining Kitchen",
    description: "Chef-curated Sattvic meals using organic, seasonal ingredients tailored to your specific dosha constitution.",
    icon: "Utensils",
  },
  {
    id: "lab",
    name: "Diagnostic Laboratory",
    description: "Modern diagnostic facilities with Ayurvedic pulse diagnosis (Nadi Pariksha) alongside conventional pathology.",
    icon: "Microscope",
  },
];

export const STATS = [
  { value: "Est. 2022", label: "Founded in Mumbai" },
  { value: "400+", label: "Patients Treated" },
  { value: "20+", label: "Classical Treatments" },
  { value: "4.9 ★", label: "Patient Rating" },
];

export const BLOG_POSTS = [
  {
    id: "understanding-your-dosha",
    title: "Understanding Your Dosha: A Beginner's Guide to Ayurvedic Body Types",
    excerpt: "Discover whether you're Vata, Pitta, or Kapha — and how knowing your prakriti can transform your health, diet, and daily routine.",
    category: "Ayurvedic Wisdom",
    readTime: "8 min read",
    date: "April 28, 2026",
    image: "blog-dosha",
  },
  {
    id: "panchakarma-benefits",
    title: "The Remarkable Science Behind Panchakarma Detoxification",
    excerpt: "Modern research is catching up with what Ayurvedic physicians have known for millennia about the body's capacity for deep cellular cleansing.",
    category: "Treatments",
    readTime: "12 min read",
    date: "April 15, 2026",
    image: "blog-panchakarma",
  },
  {
    id: "dinacharya-daily-routine",
    title: "Dinacharya: How an Ayurvedic Daily Routine Can Change Everything",
    excerpt: "From oil pulling at sunrise to early sleep rituals, the ancient art of dinacharya offers a blueprint for vibrant, disease-free living.",
    category: "Lifestyle",
    readTime: "10 min read",
    date: "April 5, 2026",
    image: "blog-dinacharya",
  },
];

export const GALLERY_ITEMS = [
  { id: 1, label: "Panchakarma Suite", color: "from-[#4A7043] to-[#2d4a2a]" },
  { id: 2, label: "Herb Garden", color: "from-[#6B8F6B] to-[#4A7043]" },
  { id: 3, label: "Shirodhara Room", color: "from-[#C17A3F] to-[#8C2F2F]" },
  { id: 4, label: "Meditation Hall", color: "from-[#2d4a2a] to-[#4A7043]" },
  { id: 5, label: "Pharmacy", color: "from-[#8C2F2F] to-[#C17A3F]" },
  { id: 6, label: "Yoga Studio", color: "from-[#4A7043] to-[#6B8F6B]" },
];

export const DOSHA_DATA = [
  {
    name: "Vata",
    element: "Air & Space",
    qualities: ["Creative", "Energetic", "Quick-thinking"],
    imbalance: "Anxiety, dryness, insomnia",
    color: "#6B8F6B",
    symbol: "🌬️",
  },
  {
    name: "Pitta",
    element: "Fire & Water",
    qualities: ["Intelligent", "Ambitious", "Courageous"],
    imbalance: "Inflammation, anger, skin issues",
    color: "#C17A3F",
    symbol: "🔥",
  },
  {
    name: "Kapha",
    element: "Earth & Water",
    qualities: ["Calm", "Loving", "Strong"],
    imbalance: "Weight gain, sluggishness, congestion",
    color: "#4A7043",
    symbol: "🌊",
  },
];
