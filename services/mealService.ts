import { supabase } from '../lib/supabase';
import { Meal } from '../types';

const DEFAULT_USER_ID = '00000000-0000-0000-0000-000000000001';

export const getMeals = async (): Promise<Meal[]> => {
    try {
        const { data, error } = await supabase
            .from('meals')
            .select('*')
            .eq('user_id', DEFAULT_USER_ID)
            .order('created_at', { ascending: false });

        if (error) throw error;

        return (data || []).map(meal => ({
            id: meal.id,
            name: meal.name,
            type: meal.type as 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack',
            time: meal.time,
            calories: meal.calories,
            imageUrl: meal.image_url || '',
            protein: meal.protein,
            carbs: meal.carbs,
            fat: meal.fat
        }));
    } catch (error) {
        console.error('Error fetching meals:', error);
        throw error;
    }
};

export const addMeal = async (meal: Omit<Meal, 'id'>): Promise<Meal> => {
    try {
        const { data, error } = await supabase
            .from('meals')
            .insert({
                user_id: DEFAULT_USER_ID,
                name: meal.name,
                type: meal.type,
                time: meal.time,
                calories: meal.calories,
                image_url: meal.imageUrl,
                protein: meal.protein,
                carbs: meal.carbs,
                fat: meal.fat
            })
            .select()
            .single();

        if (error) throw error;

        return {
            id: data.id,
            name: data.name,
            type: data.type,
            time: data.time,
            calories: data.calories,
            imageUrl: data.image_url,
            protein: data.protein,
            carbs: data.carbs,
            fat: data.fat
        };
    } catch (error) {
        console.error('Error adding meal:', error);
        throw error;
    }
};

export const deleteMeal = async (mealId: string): Promise<void> => {
    try {
        const { error } = await supabase
            .from('meals')
            .delete()
            .eq('id', mealId);

        if (error) throw error;
    } catch (error) {
        console.error('Error deleting meal:', error);
        throw error;
    }
};
