import React, { useState } from 'react';
import './App.css';
import LoginPage from './pages/LoginPage';
import MenuPage from './pages/MenuPage';
import SoalPage from './pages/SoalPage';
import AdminPage from './pages/AdminPage';
import RankingPage from './pages/RankingPage';

export default function App() {
  const [page, setPage] = useState('login');
  const [user, setUser] = useState(null);
  const [selectedLevel, setSelectedLevel] = useState(1);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setPage(userData.role === 'teacher' ? 'admin' : 'menu');
  };

  const handleSelectLevel = (level) => {
    setSelectedLevel(level);
    setPage('soal');
  };

  const handleLogout = () => {
    setUser(null);
    setPage('login');
  };

  return (
    <>
      {page === 'login' && <LoginPage onLoginSuccess={handleLoginSuccess} />}
      {page === 'menu' && (
        <MenuPage
          onSelectLevel={handleSelectLevel}
          onOpenRanking={() => setPage('ranking')}
        />
      )}
      {page === 'soal' && (
        <SoalPage
          level={selectedLevel}
          user={user}
          onBackMenu={() => setPage('menu')}
          onOpenRanking={() => setPage('ranking')}
        />
      )}
      {page === 'admin' && (
        <AdminPage
          user={user}
          onOpenRanking={() => setPage('ranking')}
          onLogout={handleLogout}
        />
      )}
      {page === 'ranking' && (
        <RankingPage
          onBack={() => setPage(user?.role === 'teacher' ? 'admin' : 'menu')}
        />
      )}
    </>
  );
}