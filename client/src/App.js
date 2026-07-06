// src/App.js — Root Component with React Router
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar       from './components/Navbar';
import Footer       from './components/Footer';
import PrivateRoute from './components/PrivateRoute';
import Home         from './pages/Home';
import Register     from './pages/Register';
import Login        from './pages/Login';
import Dashboard    from './pages/Dashboard';
import MoodTracker  from './pages/MoodTracker';
import Community    from './pages/Community';
import Resources    from './pages/Resources';
import Counselors   from './pages/Counselors';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          {/* Public Routes */}
          <Route path="/"           element={<Home />} />
          <Route path="/register"   element={<Register />} />
          <Route path="/login"      element={<Login />} />
          <Route path="/resources"  element={<Resources />} />
          <Route path="/counselors" element={<Counselors />} />

          {/* Protected Routes — require login */}
          <Route path="/dashboard" element={
            <PrivateRoute><Dashboard /></PrivateRoute>
          } />
          <Route path="/mood" element={
            <PrivateRoute><MoodTracker /></PrivateRoute>
          } />
          <Route path="/community" element={
            <PrivateRoute><Community /></PrivateRoute>
          } />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />
      </Router>
    </AuthProvider>
  );
}

export default App;
