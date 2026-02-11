import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/auth/ProtectedRoute';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import CourseDetail from './pages/CourseDetail';
import Login from './pages/Login';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/course/:id" element={<CourseDetail />} />
            <Route
              path="/my-learning"
              element={
                <ProtectedRoute>
                  <div className="container fade-in" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
                    <h1 style={{ marginBottom: '1rem' }}>My Learning</h1>
                    <p style={{ color: 'var(--text-muted)' }}>
                      Welcome back! You are tracking 2 active courses.
                    </p>
                  </div>
                </ProtectedRoute>
              }
            />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  );
}

export default App;
