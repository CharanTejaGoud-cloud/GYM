export const brand = {
  name: 'Charan Fitness',
  shortName: 'CF',
  tagline: 'Build Strength. Build Discipline.',
  phone: '+91 63020 17977',
  phoneDisplay: '+91 63020 17977',
  email: 'hello@charanfitness.com',
  address: '2nd Floor, Sunrise Plaza, MG Road, Bengaluru, Karnataka 560001',
  hours: [
    { days: 'Monday - Friday', time: '5:00 AM - 10:00 PM' },
    { days: 'Saturday', time: '6:00 AM - 8:00 PM' },
    { days: 'Sunday', time: '7:00 AM - 2:00 PM' },
  ],
  whatsappNumber: '916302017977',
  whatsappMessage: "Hi Charan Fitness, I'm interested in joining. Please share more details.",
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.985235584384!2d77.5945627!3d12.9715987!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sMG%20Road%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
  socials: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
    youtube: 'https://www.youtube.com/',
  },
};

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Programs', href: '/programs' },
  { label: 'Membership', href: '/membership' },
  { label: 'Trainers', href: '/trainers' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
];

export const stats = [
  { value: '500+', label: 'Active Members' },
  { value: '10+', label: 'Expert Trainers' },
  { value: '15+', label: 'Fitness Programs' },
  { value: '8+', label: 'Years of Excellence' },
];

export const programs = [
  {
    slug: 'strength-training',
    title: 'Strength Training',
    short: 'Build raw power and total-body strength with structured, progressive training.',
    description:
      'Our Strength Training program is built around compound lifts, progressive overload, and expert coaching. Whether you are picking up a barbell for the first time or chasing a new personal best, our trainers will guide you with proper form, smart programming, and the motivation to push further.',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=80',
    features: ['Compound lifts & free weights', 'Progressive overload plans', 'Form correction & coaching'],
  },
  {
    slug: 'weight-loss',
    title: 'Weight Loss',
    short: 'Burn fat, boost energy, and transform your lifestyle with sustainable routines.',
    description:
      'A results-driven program combining high-energy workouts, metabolic conditioning, and practical guidance. We focus on sustainable fat loss that builds confidence and healthy habits - not quick fixes. Expect a supportive environment that keeps you consistent.. Expect a supportive environment that keeps you consistent.',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80',
    features: ['Calorie-burning workouts', 'Metabolic conditioning', 'Habit & lifestyle coaching'],
  },
  {
    slug: 'muscle-building',
    title: 'Muscle Building',
    short: 'Sculpt a powerful physique with targeted hypertrophy and nutrition guidance.',
    description:
      'Designed for those who want to pack on lean muscle and build an impressive physique. Our Muscle Building program blends hypertrophy-focused training, structured splits, and recovery strategies so every rep moves you closer to your goals.',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1200&q=80',
    features: ['Hypertrophy-focused splits', 'Progress tracking', 'Recovery & mobility work'],
  },
  {
    slug: 'cardio-training',
    title: 'Cardio Training',
    short: 'Elevate your endurance and heart health with dynamic cardio sessions.',
    description:
      'From treadmill intervals to endurance circuits, our Cardio Training program improves stamina, heart health, and overall athletic performance. Sessions are scalable for every fitness level and designed to keep you moving with purpose.',
    image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=1200&q=80',
    features: ['HIIT & interval training', 'Endurance building', 'Heart-health focused'],
  },
  {
    slug: 'personal-training',
    title: 'Personal Training',
    short: 'One-on-one coaching tailored to your body, goals, and schedule.',
    description:
      'Get the undivided attention of a certified trainer who builds a program around you. Personal Training at Charan Fitness means custom workouts, real accountability, and faster results - with expert guidance at every step.',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&q=80',
    features: ['Customized workout plans', '1-on-1 expert coaching', 'Goal-based progress reviews'],
  },
  {
    slug: 'functional-fitness',
    title: 'Functional Fitness',
    short: 'Train for real life with movements that build agility, balance, and strength.',
    description:
      'Functional Fitness prepares your body for everyday performance. Using kettlebells, battle ropes, mobility drills, and bodyweight movements, this program builds a capable, resilient body that moves well in and out of the gym.',
    image: 'https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?auto=format&fit=crop&w=1200&q=80',
    features: ['Mobility & agility drills', 'Kettlebell & bodyweight work', 'Real-world strength'],
  },
];

export const pricingPlans = [
  {
    name: 'Basic',
    price: '999',
    period: '/month',
    description: 'Perfect for beginners ready to start their fitness journey.',
    features: [
      'Full gym floor access',
      'Cardio & strength equipment',
      'Locker & shower access',
      '2 group classes per week',
      'Basic fitness assessment',
    ],
    highlight: false,
    cta: 'Get Started',
  },
  {
    name: 'Pro',
    price: '1,499',
    period: '/month',
    description: 'Our most popular plan for serious fitness enthusiasts.',
    features: [
      'Everything in Basic',
      'Unlimited group classes',
      'Personalized workout plan',
      'Monthly progress tracking',
      'Nutrition guidance',
      '1 personal training session/month',
    ],
    highlight: true,
    cta: 'Join Pro',
    badge: 'Most Popular',
  },
  {
    name: 'Premium',
    price: '2,499',
    period: '/month',
    description: 'The ultimate package for maximum results and personal attention.',
    features: [
      'Everything in Pro',
      '4 personal training sessions/month',
      'Custom nutrition plan',
      'Body composition analysis',
      'Priority class booking',
      'Guest passes (2/month)',
    ],
    highlight: false,
    cta: 'Go Premium',
  },
];

export const trainers = [
  {
    name: 'Arjun Mehta',
    role: 'Head Strength Coach',
    specialization: 'Strength & Conditioning',
    experience: '10+ Years',
    bio: 'Arjun is a certified strength coach who has helped hundreds of members break plateaus and build serious power. His focus on form and progressive training delivers lasting results.',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Priya Sharma',
    role: 'Fitness & Wellness Coach',
    specialization: 'Weight Loss & Functional Fitness',
    experience: '7+ Years',
    bio: 'Priya combines high-energy training with practical lifestyle coaching. She specialises in helping members lose fat, move better, and build confidence that lasts beyond the gym.',
    image: 'https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Vikram Reddy',
    role: 'Bodybuilding Specialist',
    specialization: 'Muscle Building & Hypertrophy',
    experience: '8+ Years',
    bio: 'Vikram brings competition-level knowledge to everyday training. His structured hypertrophy programs and attention to detail help members sculpt a strong, balanced physique.',
    image: 'https://images.unsplash.com/photo-1597452485669-2c7bb5fef90d?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Neha Kapoor',
    role: 'Personal Training Lead',
    specialization: 'Personal Training & Mobility',
    experience: '6+ Years',
    bio: 'Neha believes great coaching starts with listening. She creates personalised programs that fit each member’s goals, schedule, and lifestyle - with a strong focus on mobility and longevity.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80',
  },
];

export const testimonials = [
  {
    name: 'Rahul Verma',
    role: 'Member since 2023',
    quote:
      "Charan Fitness completely changed my routine. The trainers genuinely care about your progress and the atmosphere pushes you to show up every single day. I've never felt stronger.",
    rating: 5,
  },
  {
    name: 'Sneha Iyer',
    role: 'Weight Loss Program',
    quote:
      "I lost 12 kilos in 5 months with the weight loss program. The guidance was practical, the workouts were challenging but fun, and the community kept me motivated throughout.",
    rating: 5,
  },
  {
    name: 'Karthik Nair',
    role: 'Pro Member',
    quote:
      "The equipment is top-notch and the gym is always clean. The Pro plan is incredible value - the personalised plan and progress tracking made a real difference for me.",
    rating: 5,
  },
];

export const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80',
    alt: 'Charan Fitness gym floor with premium equipment',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=80',
    alt: 'Athlete performing a heavy barbell lift',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1200&q=80',
    alt: 'Modern gym interior with weights area',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=1200&q=80',
    alt: 'Dumbbells rack in a premium gym',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=1200&q=80',
    alt: 'Functional training equipment and kettlebells',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80',
    alt: 'High intensity training session',
    span: 'md:col-span-2',
  },
];
