import React from 'react';
import { DashboardV2 } from '../../components/v2/DashboardV2';
import { useAppData } from '../../context/AppDataContext';

export default function DashboardAppPage() {
  const { workouts, meals, goals, profile } = useAppData();
  return <DashboardV2 workouts={workouts} meals={meals} goals={goals} profile={profile} />;
}
