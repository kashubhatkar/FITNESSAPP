import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'sonner';

import { AuthProvider } from './auth/AuthContext';
import { AppDataProvider } from './context/AppDataContext';

import PublicLayout from './layouts/PublicLayout';
import AppLayout from './layouts/AppLayout';
import ProtectedRoute from './routes/ProtectedRoute';

import HomePage from './pages/HomePage';
import FeaturesPage from './pages/FeaturesPage';
import PricingPage from './pages/PricingPage';
import AboutPage from './pages/AboutPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import TrainersPublicPage from './pages/TrainersPublicPage';

// App (logged-in) pages
import DashboardAppPage from './pages/app/DashboardAppPage';
import WorkoutsAppPage from './pages/app/WorkoutsAppPage';
import NutritionAppPage from './pages/app/NutritionAppPage';
import AnalyticsAppPage from './pages/app/AnalyticsAppPage';
import GoalsAppPage from './pages/app/GoalsAppPage';
import ProfileAppPage from './pages/app/ProfileAppPage';
import TrainersAppPage from './pages/app/TrainersAppPage';
import PaymentAppPage from './pages/app/PaymentAppPage';
import UsersAppPage from './pages/app/UsersAppPage';

export default function App() {
  return (
    <AuthProvider>
      <AppDataProvider>
        <Toaster position="top-center" theme="dark" richColors />

        <Routes>
          {/* Public website */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/trainers" element={<TrainersPublicPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>

          {/* Protected app */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route path="/app" element={<Navigate to="/app/dashboard" replace />} />
              <Route path="/app/dashboard" element={<DashboardAppPage />} />
              <Route path="/app/workouts" element={<WorkoutsAppPage />} />
              <Route path="/app/nutrition" element={<NutritionAppPage />} />
              <Route path="/app/analytics" element={<AnalyticsAppPage />} />
              <Route path="/app/goals" element={<GoalsAppPage />} />
              <Route path="/app/profile" element={<ProfileAppPage />} />
              <Route path="/app/trainers" element={<TrainersAppPage />} />
              <Route path="/app/payment" element={<PaymentAppPage />} />
              <Route path="/app/users" element={<UsersAppPage />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppDataProvider>
    </AuthProvider>
  );
}
