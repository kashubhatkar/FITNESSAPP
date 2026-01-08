import React from 'react';
import { AnalyticsV2 } from '../../components/v2/AnalyticsV2';
import { useAppData } from '../../context/AppDataContext';

export default function AnalyticsAppPage() {
  const { workouts, meals, goals } = useAppData();
  return <AnalyticsV2 workouts={workouts} meals={meals} goals={goals} />;
}
