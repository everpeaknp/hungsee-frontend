export const TRAINERS = [
  { id: 'marcus-thorne', name: 'Marcus Thorne', role: 'Head Strength Coach', bio: 'With over a decade of experience, Marcus specializes in strength and conditioning.' },
  { id: 'elena-rodriguez', name: 'Elena Rodriguez', role: 'Yoga & Pilates', bio: 'Elena brings mindfulness and elite flexibility training to every single session.' },
  { id: 'david-chen', name: 'David Chen', role: 'HIIT Specialist', bio: 'David pushes limits with high-intensity interval training designed to burn fat.' }
];
export const PROGRAMS = [
  { id: 'powerlifting', category: 'Strength', label: 'Strength', title: 'Powerlifting' },
  { id: 'hiit-blast', category: 'Cardio', label: 'Cardio', title: 'HIIT Blast' },
  { id: 'vinyasa-yoga', category: 'Flexibility', label: 'Flexibility', title: 'Vinyasa Yoga' },
  { id: 'muay-thai', category: 'Combat', label: 'Combat', title: 'Muay Thai' }
];
export const CLASSES = [
  { id: 'class-1', time: '06:00 AM', duration: '60 MIN', name: 'CrossFit', programId: 'powerlifting', trainerId: 'marcus-thorne', slots: 3, capacity: 20, intensity: 'High', date: 'Mon, Sep 21', status: 'ACTIVE' },
  { id: 'class-2', time: '08:00 AM', duration: '60 MIN', name: 'Vinyasa Yoga', programId: 'vinyasa-yoga', trainerId: 'elena-rodriguez', slots: 12, capacity: 15, intensity: 'Low', date: 'Mon, Sep 21', status: 'ACTIVE' },
  { id: 'class-3', time: '05:30 PM', duration: '45 MIN', name: 'Powerlifting', programId: 'powerlifting', trainerId: 'marcus-thorne', slots: 0, capacity: 20, intensity: 'High', date: 'Mon, Sep 21', status: 'ACTIVE' },
  { id: 'class-4', time: '06:45 PM', duration: '45 MIN', name: 'HIIT Blast', programId: 'hiit-blast', trainerId: 'david-chen', slots: 5, capacity: 20, intensity: 'High', date: 'Mon, Sep 21', status: 'ACTIVE' },
  
  { id: 'class-5', time: '07:00 AM', duration: '60 MIN', name: 'Muay Thai', programId: 'muay-thai', trainerId: 'marcus-thorne', slots: 8, capacity: 15, intensity: 'High', date: 'Tue, Sep 22', status: 'ACTIVE' },
  { id: 'class-6', time: '06:00 PM', duration: '60 MIN', name: 'Vinyasa Yoga', programId: 'vinyasa-yoga', trainerId: 'elena-rodriguez', slots: 2, capacity: 15, intensity: 'Low', date: 'Tue, Sep 22', status: 'ACTIVE' },
  
  { id: 'class-7', time: '06:00 AM', duration: '60 MIN', name: 'HIIT Blast', programId: 'hiit-blast', trainerId: 'david-chen', slots: 1, capacity: 20, intensity: 'High', date: 'Wed, Sep 23', status: 'ACTIVE' },
  { id: 'class-8', time: '08:00 AM', duration: '45 MIN', name: 'Powerlifting', programId: 'powerlifting', trainerId: 'marcus-thorne', slots: 10, capacity: 20, intensity: 'High', date: 'Wed, Sep 23', status: 'ACTIVE' },
  { id: 'class-9', time: '06:30 PM', duration: '60 MIN', name: 'Muay Thai', programId: 'muay-thai', trainerId: 'marcus-thorne', slots: 0, capacity: 15, intensity: 'High', date: 'Wed, Sep 23', status: 'ACTIVE' },
  
  { id: 'vinyasa-1', time: '08:00 AM', duration: '60 MIN', name: 'Vinyasa Yoga', programId: 'vinyasa-yoga', trainerId: 'elena-rodriguez', slots: 12, capacity: 15, intensity: 'Low', date: 'Thu, Sep 24', status: 'ACTIVE' },
  { id: 'class-10', time: '05:30 PM', duration: '45 MIN', name: 'HIIT Blast', programId: 'hiit-blast', trainerId: 'david-chen', slots: 5, capacity: 20, intensity: 'High', date: 'Thu, Sep 24', status: 'ACTIVE' },
  
  { id: 'class-11', time: '06:00 AM', duration: '60 MIN', name: 'CrossFit', programId: 'powerlifting', trainerId: 'marcus-thorne', slots: 15, capacity: 20, intensity: 'High', date: 'Fri, Sep 25', status: 'ACTIVE' },
  { id: 'class-12', time: '05:00 PM', duration: '60 MIN', name: 'Muay Thai', programId: 'muay-thai', trainerId: 'marcus-thorne', slots: 6, capacity: 15, intensity: 'High', date: 'Fri, Sep 25', status: 'ACTIVE' }
];

export type ClassSession = (typeof CLASSES)[number]
