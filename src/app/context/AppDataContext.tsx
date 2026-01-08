import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type UserProfile = {
  name: string;
  age: number;
  gender: string;
  height: number;
  weight: number;
  targetWeight: number;
  activityLevel: string;
  weeklyGoal: number;
};

export type Exercise = { name: string; sets: number; reps: number; weight?: number };
export type Workout = {
  id: number;
  name: string;
  category: string;
  exercises: Exercise[];
  duration: number;
  caloriesBurned: number;
  date: string;
  completed: boolean;
};

export type Meal = {
  id: number;
  name: string;
  type: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  time: string;
  date: string;
};

export type Goal = {
  id: number;
  title: string;
  type: string;
  target: number;
  current: number;
  unit: string;
  deadline: string;
  completed: boolean;
};

type AppDataState = {
  workouts: Workout[];
  setWorkouts: React.Dispatch<React.SetStateAction<Workout[]>>;
  meals: Meal[];
  setMeals: React.Dispatch<React.SetStateAction<Meal[]>>;
  goals: Goal[];
  setGoals: React.Dispatch<React.SetStateAction<Goal[]>>;
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  isDarkMode: boolean;
  setIsDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
  exportData: () => void;
};

const Ctx = createContext<AppDataState | null>(null);

const LS = {
  workouts: 'fitforge_workouts_v1',
  meals: 'fitforge_meals_v1',
  goals: 'fitforge_goals_v1',
  profile: 'fitforge_profile_v1',
  theme: 'fitforge_theme_v1',
};

export function AppDataProvider({ children }: { children: React.ReactNode }) {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [meals, setMeals] = useState<Meal[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [profile, setProfile] = useState<UserProfile>({
    name: 'Fitness Enthusiast',
    age: 25,
    gender: 'Other',
    height: 170,
    weight: 70,
    targetWeight: 65,
    activityLevel: 'moderate',
    weeklyGoal: 4,
  });

  // Load
  useEffect(() => {
    const sw = localStorage.getItem(LS.workouts);
    const sm = localStorage.getItem(LS.meals);
    const sg = localStorage.getItem(LS.goals);
    const sp = localStorage.getItem(LS.profile);
    const st = localStorage.getItem(LS.theme);

    if (sw) setWorkouts(JSON.parse(sw));
    if (sm) setMeals(JSON.parse(sm));
    if (sg) setGoals(JSON.parse(sg));
    if (sp) setProfile(JSON.parse(sp));
    if (st) setIsDarkMode(st === 'dark');
  }, []);

  // Save
  useEffect(() => {
    localStorage.setItem(LS.workouts, JSON.stringify(workouts));
  }, [workouts]);

  useEffect(() => {
    localStorage.setItem(LS.meals, JSON.stringify(meals));
  }, [meals]);

  useEffect(() => {
    localStorage.setItem(LS.goals, JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    localStorage.setItem(LS.profile, JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem(LS.theme, isDarkMode ? 'dark' : 'light');
    if (isDarkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [isDarkMode]);

  const exportData = () => {
    const data = { workouts, meals, goals, profile, version: 1 };
    const dataStr = JSON.stringify(data, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fitforge-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const value = useMemo<AppDataState>(
    () => ({
      workouts,
      setWorkouts,
      meals,
      setMeals,
      goals,
      setGoals,
      profile,
      setProfile,
      isDarkMode,
      setIsDarkMode,
      exportData,
    }),
    [workouts, meals, goals, profile, isDarkMode]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAppData() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useAppData must be used within AppDataProvider');
  return ctx;
}
