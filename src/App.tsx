import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAppStore } from '@/infrastructure/store/useAppStore';
import {
  HomePage,
  LoginPage,
  CreateRequestPage,
  RequestsListPage,
  OffersPage,
  TechnicianDashboardPage,
  ProfilePage,
  TechniciansPage,
  AdminDashboardPage,
} from '@/presentation/pages';
import { Layout } from '@/presentation/components';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAppStore();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return <Layout>{children}</Layout>;
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAppStore();
  
  if (isAuthenticated) {
    return <Navigate to="/home" replace />;
  }
  
  return <>{children}</>;
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        } />
        
        <Route path="/" element={<Navigate to="/home" replace />} />
        
        <Route path="/home" element={
          <ProtectedRoute>
            <HomePage />
          </ProtectedRoute>
        } />
        
        <Route path="/requests" element={
          <ProtectedRoute>
            <RequestsListPage />
          </ProtectedRoute>
        } />
        
        <Route path="/requests/create" element={
          <ProtectedRoute>
            <CreateRequestPage />
          </ProtectedRoute>
        } />
        
        <Route path="/requests/:id" element={
          <ProtectedRoute>
            <OffersPage />
          </ProtectedRoute>
        } />
        
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <TechnicianDashboardPage />
          </ProtectedRoute>
        } />
        
        <Route path="/technicians" element={
          <ProtectedRoute>
            <TechniciansPage />
          </ProtectedRoute>
        } />
        
        <Route path="/profile" element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        } />
        
        <Route path="/admin" element={
          <ProtectedRoute>
            <AdminDashboardPage />
          </ProtectedRoute>
        } />
        
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}