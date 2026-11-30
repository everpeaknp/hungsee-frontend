export const arenaHeaderPhoto = 'https://images.unsplash.com/photo-1623874106686-5be2b325c8f1?w=2000&h=1200&fit=crop'

export const facilities = [
  {
    id: 'aesthetic-environment',
    title: 'Aesthetic Environment',
    description: 'Architecturally designed spaces that inspire focus and intensity.',
    layout: 'panorama',
    photo: {
      src: 'https://images.unsplash.com/photo-1540496905036-5937c10647cc?w=2000&h=920&fit=crop',
      alt: 'A bright gym with an open training floor, stationary bikes and weight racks.',
    },
  },
  {
    id: 'standard-equipments',
    title: 'Standard Equipments',
    description: 'Fully equipped with premium, industry-leading machinery.',
    layout: 'image-left',
    photo: {
      src: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1200&h=850&fit=crop',
      alt: 'Weight benches and cardio machines in a gym with tall windows.',
    },
  },
  {
    id: 'recovery-zones',
    title: 'Recovery Zones',
    description: 'Saunas, ice baths, and dedicated stretching floors.',
    layout: 'image-right',
    photo: {
      src: 'https://images.unsplash.com/photo-1759302354553-cf87ceb9135c?w=1200&h=850&fit=crop',
      alt: 'Tiered wooden benches surround a stone heater in a sauna.',
    },
  },
] as const
