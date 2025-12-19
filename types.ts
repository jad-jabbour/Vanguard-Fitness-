
export interface Trainer {
  id: string;
  name: string;
  specialty: string;
  image: string;
  bio: string;
}

export interface GymClass {
  id: string;
  title: string;
  time: string;
  duration: string;
  trainer: string;
  intensity: 'Low' | 'Medium' | 'High';
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  features: string[];
  isPopular?: boolean;
}

export interface WorkingHours {
  day: string;
  hours: string;
}
