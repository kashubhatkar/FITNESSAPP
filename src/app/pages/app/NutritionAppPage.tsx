import React from 'react';
import { NutritionV2 } from '../../components/v2/NutritionV2';
import { useAppData } from '../../context/AppDataContext';

export default function NutritionAppPage() {
  const { meals, setMeals, profile } = useAppData();
  return <NutritionV2 meals={meals} setMeals={setMeals} profile={profile} />;
}
