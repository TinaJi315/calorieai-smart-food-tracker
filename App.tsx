
import React, { useState, useEffect } from 'react';
import { AppView, Meal, UserStats, AnalysisResult } from './types';
import HomeView from './components/HomeView';
import ProfileView from './components/ProfileView';
import StatsView from './components/StatsView';
import CameraView from './components/CameraView';
import ResultView from './components/ResultView';
import SplashView from './components/SplashView';
import BottomNav from './components/BottomNav';
import * as userService from './services/userService';
import * as mealService from './services/mealService';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.SPLASH);
  const [activeTab, setActiveTab] = useState<AppView>(AppView.HOME);
  const [meals, setMeals] = useState<Meal[]>([]);
  const [stats, setStats] = useState<UserStats>({
    name: 'Alex Rivera',
    age: 28,
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
    isPrivate: false,
    dailyGoal: 2000,
    consumedCalories: 0,
    proteinGoal: 120,
    carbsGoal: 250,
    fatGoal: 70,
    proteinConsumed: 0,
    carbsConsumed: 0,
    fatConsumed: 0,
    dietaryPreference: 'None',
    activityLevel: 'Moderate',
    notificationsEnabled: true,
    reminderTime: '08:00'
  });
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);

  // Calculate consumed values from meals
  const calculateConsumption = (mealsList: Meal[]) => {
    const totals = mealsList.reduce(
      (acc, meal) => ({
        calories: acc.calories + meal.calories,
        protein: acc.protein + meal.protein,
        carbs: acc.carbs + meal.carbs,
        fat: acc.fat + meal.fat
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );
    return totals;
  };

  // Load initial data from Supabase
  useEffect(() => {
    const loadData = async () => {
      try {
        // Load user profile
        let userProfile = await userService.getUserProfile();

        // If no profile exists, create one
        if (!userProfile) {
          userProfile = await userService.initUserProfile();
        }

        // Load meals
        const userMeals = await mealService.getMeals();

        // Calculate consumption from meals
        const consumption = calculateConsumption(userMeals);

        setStats({
          ...userProfile,
          consumedCalories: consumption.calories,
          proteinConsumed: consumption.protein,
          carbsConsumed: consumption.carbs,
          fatConsumed: consumption.fat
        });
        setMeals(userMeals);
        setLoading(false);
      } catch (error) {
        console.error('Error loading data:', error);
        setLoading(false);
      }
    };

    loadData();
  }, []);

  useEffect(() => {
    // Show splash for 2.5 seconds
    const timer = setTimeout(() => {
      setView(AppView.HOME);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleUpdateStats = async (newStats: Partial<UserStats>) => {
    try {
      await userService.updateUserProfile(newStats);
      setStats(prev => ({ ...prev, ...newStats }));
    } catch (error) {
      console.error('Error updating stats:', error);
    }
  };

  const handleAddMeal = async (result: AnalysisResult) => {
    const newMeal: Omit<Meal, 'id'> = {
      name: result.foodName,
      type: 'Snack',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      calories: Math.round(result.calories),
      imageUrl: result.imageUrl,
      protein: Math.round(result.protein),
      carbs: Math.round(result.carbs),
      fat: Math.round(result.fat)
    };

    try {
      const addedMeal = await mealService.addMeal(newMeal);
      const updatedMeals = [addedMeal, ...meals];
      setMeals(updatedMeals);

      // Recalculate consumption
      const consumption = calculateConsumption(updatedMeals);
      setStats(prev => ({
        ...prev,
        consumedCalories: consumption.calories,
        proteinConsumed: consumption.protein,
        carbsConsumed: consumption.carbs,
        fatConsumed: consumption.fat
      }));

      setView(AppView.HOME);
    } catch (error) {
      console.error('Error adding meal:', error);
    }
  };

  const renderContent = () => {
    if (loading && view !== AppView.SPLASH) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-pulse text-2xl">🍽️</div>
            <p className="mt-4 text-gray-600">Loading...</p>
          </div>
        </div>
      );
    }

    switch (view) {
      case AppView.SPLASH:
        return <SplashView />;
      case AppView.CAMERA:
        return <CameraView onAnalysisComplete={(res) => { setAnalysis(res); setView(AppView.RESULT); }} onClose={() => setView(AppView.HOME)} />;
      case AppView.RESULT:
        return analysis ? <ResultView result={analysis} onAdd={() => handleAddMeal(analysis)} onCancel={() => setView(AppView.HOME)} /> : null;
      default:
        switch (activeTab) {
          case AppView.HOME:
            return <HomeView stats={stats} meals={meals} onScan={() => setView(AppView.CAMERA)} />;
          case AppView.STATS:
            return <StatsView stats={stats} meals={meals} />;
          case AppView.PROFILE:
            return <ProfileView stats={stats} onUpdateStats={handleUpdateStats} />;
          default:
            return <HomeView stats={stats} meals={meals} onScan={() => setView(AppView.CAMERA)} />;
        }
    }
  };

  const showNav = view !== AppView.SPLASH && view !== AppView.CAMERA && view !== AppView.RESULT;

  return (
    <div className="flex justify-center bg-gray-50 min-h-screen">
      <div className="w-full max-w-md bg-white shadow-2xl relative flex flex-col min-h-screen overflow-hidden">
        <main className="flex-1 overflow-y-auto hide-scrollbar pb-24">
          {renderContent()}
        </main>
        {showNav && <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />}
      </div>
    </div>
  );
};

export default App;
