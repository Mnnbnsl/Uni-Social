import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import FeedPage from './pages/FeedPage';
import Navbar from './components/Navbar.jsx';

export default function App() {
  const { token, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 gap-4">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600" />
        <h6 className="text-lg text-gray-600">Loading Application...</h6>
      </div>
    );
  }

  return (
    <Router>
      {token && <Navbar />}
      <Routes>
        <Route
          path="/login"
          element={!token ? <LoginPage /> : <Navigate to="/feed" />}
        />
        <Route
          path="/register"
          element={!token ? <RegisterPage /> : <Navigate to="/feed" />}
        />
        <Route
          path="/feed"
          element={token ? <FeedPage /> : <Navigate to="/login" />}
        />
        <Route
          path="/profile"
          element={token ? <ProfilePage /> : <Navigate to="/login" />}
        />

        <Route
          path="*"
          element={<Navigate to={token ? "/feed" : "/login"} />}
        />
      </Routes>
    </Router>
  );
}
