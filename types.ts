
export interface Meal {
  id: string;
  name: string;
  type: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
  time: string;
  calories: number;
  imageUrl: string;
  protein: number;
  carbs: number;
  fat: number;
}

export interface UserStats {
  name: string;
  age: number;
  avatarUrl: string;
  isPrivate: boolean;
  dailyGoal: number;
  consumedCalories: number;
  proteinGoal: number;
  carbsGoal: number;
  fatGoal: number;
  proteinConsumed: number;
  carbsConsumed: number;
  fatConsumed: number;
  dietaryPreference: string;
  activityLevel: 'Sedentary' | 'Moderate' | 'Active';
  notificationsEnabled: boolean;
  reminderTime: string;
}

export enum AppView {
  HOME = 'home',
  STATS = 'stats',
  PROFILE = 'profile',
  CAMERA = 'camera',
  RESULT = 'result',
  SPLASH = 'splash'
}

export interface AnalysisResult {
  foodName: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  confidence: number;
  imageUrl: string;
}
