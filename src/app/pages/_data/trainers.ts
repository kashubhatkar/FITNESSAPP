export type Trainer = {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  rating: number;
  clients: number;
  photoUrl: string;
  bio: string;
  price: number;
  certifications: string[];
  availability: string;
};

export const TRAINERS: Trainer[] = [
  {
    id: 't1',
    name: 'Aanya Verma',
    specialty: 'Strength & Conditioning',
    experience: '6+ yrs',
    rating: 4.9,
    clients: 180,
    photoUrl: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=400&fit=crop',
    bio: 'Focused on progressive overload, smart programming, and injury-free strength gains. Certified strength coach with expertise in powerlifting and functional training.',
    price: 2999,
    certifications: ['NSCA-CPT', 'CSCS', 'Precision Nutrition'],
    availability: 'Mon-Sat: 6AM-8PM',
  },
  {
    id: 't2',
    name: 'Rohit Kulkarni',
    specialty: 'Fat Loss & Nutrition',
    experience: '5+ yrs',
    rating: 4.8,
    clients: 240,
    photoUrl: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&h=400&fit=crop',
    bio: 'Sustainable fat loss plans with high-protein meals and realistic training schedules. Helped 240+ clients achieve their dream physique through scientific approach.',
    price: 2499,
    certifications: ['ACE-CPT', 'Sports Nutrition', 'Weight Loss Specialist'],
    availability: 'Mon-Fri: 7AM-9PM',
  },
  {
    id: 't3',
    name: 'Meera Iyer',
    specialty: 'Yoga & Mobility',
    experience: '7+ yrs',
    rating: 4.9,
    clients: 300,
    photoUrl: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=400&fit=crop',
    bio: 'Mobility-first routines to improve posture, flexibility, and pain-free movement. RYT-500 certified with deep knowledge of Hatha and Vinyasa yoga.',
    price: 1999,
    certifications: ['RYT-500', 'Meditation Coach', 'Flexibility Specialist'],
    availability: 'Mon-Sun: 5AM-10AM, 5PM-8PM',
  },
  {
    id: 't4',
    name: 'Kabir Shaikh',
    specialty: 'Hypertrophy (Muscle Gain)',
    experience: '4+ yrs',
    rating: 4.7,
    clients: 150,
    photoUrl: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=400&fit=crop',
    bio: 'Muscle-building programs with form coaching, volume progression, and recovery optimization. Specializes in natural bodybuilding techniques.',
    price: 2799,
    certifications: ['ISSA-CPT', 'Bodybuilding Coach', 'Sports Science'],
    availability: 'Mon-Sat: 6AM-10PM',
  },
  {
    id: 't5',
    name: 'Priya Sharma',
    specialty: 'HIIT & Cardio',
    experience: '5+ yrs',
    rating: 4.8,
    clients: 200,
    photoUrl: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&h=400&fit=crop',
    bio: 'High-intensity interval training specialist who transforms bodies through dynamic, challenging workouts. Expert in fat loss and cardiovascular conditioning.',
    price: 2299,
    certifications: ['ACE-CPT', 'HIIT Specialist', 'TRX Certified'],
    availability: 'Mon-Fri: 6AM-9PM',
  },
  {
    id: 't6',
    name: 'Arjun Patel',
    specialty: 'CrossFit & Functional',
    experience: '6+ yrs',
    rating: 4.9,
    clients: 175,
    photoUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=400&fit=crop',
    bio: 'CrossFit Level 2 trainer specializing in functional fitness and athletic performance. Former competitive athlete with extensive coaching experience.',
    price: 3499,
    certifications: ['CrossFit L2', 'Olympic Lifting', 'Functional Training'],
    availability: 'Mon-Sat: 5AM-9PM',
  },
  {
    id: 't7',
    name: 'Neha Reddy',
    specialty: 'Pilates & Core',
    experience: '8+ yrs',
    rating: 4.8,
    clients: 220,
    photoUrl: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=400&h=400&fit=crop',
    bio: 'Certified Pilates instructor focusing on core strength, posture correction, and rehabilitation. Perfect for those recovering from injuries or seeking low-impact training.',
    price: 2199,
    certifications: ['PMA-CPT', 'Reformer Certified', 'Injury Rehab Specialist'],
    availability: 'Tue-Sun: 8AM-6PM',
  },
  {
    id: 't8',
    name: 'Vikram Singh',
    specialty: 'Sports Performance',
    experience: '10+ yrs',
    rating: 5.0,
    clients: 120,
    photoUrl: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=400&h=400&fit=crop',
    bio: 'Elite sports performance coach who has trained professional athletes. Specializes in speed, agility, and sport-specific conditioning programs.',
    price: 4999,
    certifications: ['CSCS', 'Sports Performance', 'Athletic Training'],
    availability: 'By Appointment',
  },
];
