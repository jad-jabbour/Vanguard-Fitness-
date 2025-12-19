
import { Trainer, GymClass, PricingPlan, WorkingHours } from './types';

export const TRAINERS: Trainer[] = [
  {
    id: '1',
    name: 'Marcus "Iron" Chen',
    specialty: 'Powerlifting & Strength',
    image: 'https://picsum.photos/seed/trainer1/600/800',
    bio: '15 years of competitive powerlifting experience.'
  },
  {
    id: '2',
    name: 'Sarah Jenkins',
    specialty: 'HIIT & Athletics',
    image: 'https://picsum.photos/seed/trainer2/600/800',
    bio: 'Former collegiate sprinter focused on explosive performance.'
  },
  {
    id: '3',
    name: 'Elena Rodriguez',
    specialty: 'Yoga & Mobility',
    image: 'https://picsum.photos/seed/trainer3/600/800',
    bio: 'Specialist in functional movement and recovery.'
  }
];

export const CLASSES: GymClass[] = [
  { id: '1', title: 'Heavy Hitters', time: '06:00 AM', duration: '60 min', trainer: 'Marcus Chen', intensity: 'High' },
  { id: '2', title: 'Flow & Focus', time: '08:30 AM', duration: '45 min', trainer: 'Elena Rodriguez', intensity: 'Low' },
  { id: '3', title: 'Meta-Burn', time: '05:30 PM', duration: '45 min', trainer: 'Sarah Jenkins', intensity: 'High' },
  { id: '4', title: 'Strength Foundations', time: '07:00 PM', duration: '60 min', trainer: 'Marcus Chen', intensity: 'Medium' }
];

export const PRICING: PricingPlan[] = [
  {
    id: 'basic',
    name: 'Base',
    price: '29',
    features: ['Access to Gym Floor', 'Locker Room Access', '1 Free Trainer Session']
  },
  {
    id: 'pro',
    name: 'Vanguard Pro',
    price: '59',
    features: ['Unlimited Classes', 'Sauna & Recovery Zone', 'Nutrition Planning', 'Guest Passes'],
    isPopular: true
  },
  {
    id: 'elite',
    name: 'Elite',
    price: '99',
    features: ['All Pro Features', 'Personal Training (4x/mo)', 'Exclusive Member Lounge', 'Free Apparel']
  }
];

export const HOURS: WorkingHours[] = [
  { day: 'Mon - Fri', hours: '05:00 AM - 11:00 PM' },
  { day: 'Saturday', hours: '07:00 AM - 09:00 PM' },
  { day: 'Sunday', hours: '08:00 AM - 06:00 PM' }
];
