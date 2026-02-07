
export interface ClassItem {
  id: string;
  title: string;
  description: string;
  intensity: number;
  imageUrl: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
}

export interface ScheduleEntry {
  time: string;
  monday?: string;
  tuesday?: string;
  wednesday?: string;
  thursday?: string;
  friday?: string;
}

export type ClassCategory = 'GAP' | 'PILATES' | 'TOTAL BODY' | 'HIIT' | 'BODY COMBAT' | 'BOXEO' | 'BODY PUMP';
