export const SLIDES = [
  {
    type: 'video',
    src: '/videos/2.mp4',
    eyebrow: 'Push Your Limits',
    headline: 'TRANSFORM YOUR BODY',
    sub: 'State-of-the-art facilities & expert training',
    cta: 'JOIN NOW',
      href: '/login',
  },
  {
    type: 'video',
    src: '/videos/3.mp4',
    eyebrow: 'Train Hard',
    headline: 'STRENGTH & CONDITIONING',
    sub: 'Achieve your peak performance',
    cta: 'BOOK A CLASS',
      href: '/classes',
  },
  {
    type: 'video',
    src: '/videos/5.mp4',
    eyebrow: 'Join The Community',
    headline: 'GROUP CLASSES',
    sub: 'High energy, motivating environment to push your limits',
    cta: 'VIEW SCHEDULE',
      href: '/classes',
  },
  {
    type: 'video',
    src: '/videos/1.mp4',
    eyebrow: 'Reach Your Peak',
    headline: 'ADVANCED TRAINING',
    sub: 'Personalized programs tailored for you',
    cta: 'MEET THE EXPERTS',
      href: '/login',
  },
  {
    type: 'video',
    src: '/videos/4.mp4',
    eyebrow: 'Find Your Balance',
    headline: 'YOGA & FLEXIBILITY',
    sub: 'Holistic wellness and recovery',
    cta: 'EXPLORE PROGRAMS',
      href: '/classes',
  },
]

export const FACILITIES = [
  {
    title: 'Aesthetic Environment',
    desc: 'Architecturally designed spaces that inspire focus and intensity.',
    image: 'https://images.unsplash.com/photo-1540496905036-5937c10647cc?w=1200&h=1200&fit=crop',
    span: 'md:col-span-2 md:row-span-2'
  },
  {
    title: 'Standard Equipments',
    desc: 'Fully equipped with premium, industry-leading machinery.',
    image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1200&h=600&fit=crop',
    span: 'md:col-span-2 md:row-span-1'
  },
  {
    title: 'Recovery Zones',
    desc: 'Saunas, ice baths, and dedicated stretching floors.',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&h=600&fit=crop',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    title: 'Fuel Bar',
    desc: 'Pre-workout shots and post-workout protein blends.',
    image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=600&h=600&fit=crop',
    span: 'md:col-span-1 md:row-span-1'
  }
]

export const TRAINERS = [
  {
    name: 'Marcus Thorne',
    role: 'Head Strength Coach',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=800&h=1000&fit=crop&auto=format',
    bio: 'With over a decade of experience, Marcus specializes in strength and conditioning.',
  },
  {
    name: 'Elena Rodriguez',
    role: 'Yoga & Pilates',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&h=1000&fit=crop&auto=format',
    bio: 'Elena brings a holistic approach to fitness, focusing on core strength and flexibility.',
  },
  {
    name: 'David Chen',
    role: 'HIIT Specialist',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=1000&fit=crop&auto=format',
    bio: 'David pushes limits with high-intensity interval training designed to burn fat.',
  },
]

export const PROGRAM_CATEGORIES = ['All', 'Strength', 'Cardio', 'Flexibility', 'Combat']

export const PROGRAMS = [
  { category: 'Strength', label: 'Strength', title: 'Powerlifting', image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=1200&fit=crop&auto=format' },
  { category: 'Cardio', label: 'Cardio', title: 'HIIT Blast', image: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=800&h=1200&fit=crop&auto=format' },
  { category: 'Flexibility', label: 'Flexibility', title: 'Vinyasa Yoga', image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&h=1200&fit=crop&auto=format' },
  { category: 'Combat', label: 'Combat', title: 'Muay Thai', image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=800&h=1200&fit=crop&auto=format' },
]

export const MEMBERSHIPS = [
  {
    title: 'Basic',
    price: 'NPR 3,000',
    period: '/ mo',
    features: ['Access to gym floor', 'Locker access', 'Free WiFi'],
  },
  {
    title: 'Pro',
    price: 'NPR 5,000',
    period: '/ mo',
    features: ['Access to gym floor', 'All group classes', '1 PT session/mo', 'Sauna access'],
  },
  {
    title: 'Elite',
    price: 'NPR 8,000',
    period: '/ mo',
    features: ['Unlimited access', 'Unlimited classes', '4 PT sessions/mo', 'Nutrition plan', 'Priority booking'],
  }
]

export const SCHEDULE = [
  { time: '06:00 AM', name: 'CrossFit', trainer: 'Marcus Thorne', slots: 3, intensity: 'High' },
  { time: '08:00 AM', name: 'Vinyasa Yoga', trainer: 'Elena Rodriguez', slots: 12, intensity: 'Low' },
  { time: '05:30 PM', name: 'Powerlifting', trainer: 'Marcus Thorne', slots: 0, intensity: 'High' },
  { time: '07:00 PM', name: 'HIIT Blast', trainer: 'David Chen', slots: 5, intensity: 'High' },
]

export const COMMUNITY_REVIEWS = [
  { name: 'Alex Thompson', rating: 5, date: '2 weeks ago', text: 'Best equipment in the city. The atmosphere completely changes your mindset the second you walk in.' },
  { name: 'Priya Sharma', rating: 5, date: '1 month ago', text: 'Incredible coaches. They don’t just watch you workout, they actually correct your form and push you.' },
  { name: 'James Carter', rating: 5, date: '2 months ago', text: 'Worth every penny. The facilities are spotless and the community is extremely supportive of beginners.' }
]

export const TESTIMONIALS = [
  { text: "The energy in this arena is unmatched. The aesthetic environment and the standard of equipment pushed me further than I ever thought possible.", author: "SARAH JENKINS", role: "ELITE MEMBER" },
  { text: "I've trained in facilities all over the world. Monster Gym brings a standard to fitness that you simply cannot find anywhere else.", author: "MICHAEL T.", role: "PRO ATHLETE" },
  { text: "More than a gym. It's a community pushing each other. The coaches actually care about your progression and longevity.", author: "DAVID CHEN", role: "POWERLIFTER" }
]
