import { supabase } from '../lib/supabase';
import { UserStats } from '../types';

const DEFAULT_USER_ID = '00000000-0000-0000-0000-000000000001';

export const getUserProfile = async (): Promise<UserStats | null> => {
    try {
        const { data, error } = await supabase
            .from('users')
            .select('*')
            .eq('id', DEFAULT_USER_ID)
            .single();

        if (error) {
            if (error.code === 'PGRST116') {
                // No user found, return null
                return null;
            }
            throw error;
        }

        return {
            name: data.name,
            age: data.age,
            avatarUrl: data.avatar_url || '',
            isPrivate: data.is_private,
            dailyGoal: data.daily_goal,
            consumedCalories: 0, // Calculated from meals
            proteinGoal: data.protein_goal,
            carbsGoal: data.carbs_goal,
            fatGoal: data.fat_goal,
            proteinConsumed: 0, // Calculated from meals
            carbsConsumed: 0, // Calculated from meals
            fatConsumed: 0, // Calculated from meals
            dietaryPreference: data.dietary_preference,
            activityLevel: data.activity_level as 'Sedentary' | 'Moderate' | 'Active',
            notificationsEnabled: data.notifications_enabled,
            reminderTime: data.reminder_time
        };
    } catch (error) {
        console.error('Error fetching user profile:', error);
        throw error;
    }
};

export const updateUserProfile = async (updates: Partial<UserStats>): Promise<void> => {
    try {
        const dbUpdates: any = {};

        if (updates.name !== undefined) dbUpdates.name = updates.name;
        if (updates.age !== undefined) dbUpdates.age = updates.age;
        if (updates.avatarUrl !== undefined) dbUpdates.avatar_url = updates.avatarUrl;
        if (updates.isPrivate !== undefined) dbUpdates.is_private = updates.isPrivate;
        if (updates.dailyGoal !== undefined) dbUpdates.daily_goal = updates.dailyGoal;
        if (updates.proteinGoal !== undefined) dbUpdates.protein_goal = updates.proteinGoal;
        if (updates.carbsGoal !== undefined) dbUpdates.carbs_goal = updates.carbsGoal;
        if (updates.fatGoal !== undefined) dbUpdates.fat_goal = updates.fatGoal;
        if (updates.dietaryPreference !== undefined) dbUpdates.dietary_preference = updates.dietaryPreference;
        if (updates.activityLevel !== undefined) dbUpdates.activity_level = updates.activityLevel;
        if (updates.notificationsEnabled !== undefined) dbUpdates.notifications_enabled = updates.notificationsEnabled;
        if (updates.reminderTime !== undefined) dbUpdates.reminder_time = updates.reminderTime;

        const { error } = await supabase
            .from('users')
            .update(dbUpdates)
            .eq('id', DEFAULT_USER_ID);

        if (error) throw error;
    } catch (error) {
        console.error('Error updating user profile:', error);
        throw error;
    }
};

export const initUserProfile = async (): Promise<UserStats> => {
    try {
        const defaultProfile = {
            id: DEFAULT_USER_ID,
            name: 'Alex Rivera',
            age: 28,
            avatar_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
            is_private: false,
            daily_goal: 2000,
            protein_goal: 120,
            carbs_goal: 250,
            fat_goal: 70,
            dietary_preference: 'None',
            activity_level: 'Moderate',
            notifications_enabled: true,
            reminder_time: '08:00'
        };

        const { data, error } = await supabase
            .from('users')
            .insert(defaultProfile)
            .select()
            .single();

        if (error) throw error;

        return {
            name: data.name,
            age: data.age,
            avatarUrl: data.avatar_url,
            isPrivate: data.is_private,
            dailyGoal: data.daily_goal,
            consumedCalories: 0,
            proteinGoal: data.protein_goal,
            carbsGoal: data.carbs_goal,
            fatGoal: data.fat_goal,
            proteinConsumed: 0,
            carbsConsumed: 0,
            fatConsumed: 0,
            dietaryPreference: data.dietary_preference,
            activityLevel: data.activity_level,
            notificationsEnabled: data.notifications_enabled,
            reminderTime: data.reminder_time
        };
    } catch (error) {
        console.error('Error initializing user profile:', error);
        throw error;
    }
};
