import React, { useState, useEffect } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Overview from './pages/Overview';
import Attendance from './pages/Attendance';
import Prediction from './pages/Prediction';
import Classes from './pages/Classes';
import Calendar from './pages/Calendar';
import Profile from './pages/Profile';
import Login from './pages/Login';
import { api } from './api';

function App() {
  const [activePage, setActivePage] = useState<string>('Overview');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState<boolean>(false);
  
  // Check if user is already authenticated on component mount
  useEffect(() => {
    const token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);
  
  // Set a timer to show login prompt after 2-3 minutes
  useEffect(() => {
    if (!isAuthenticated) {
      const timer = setTimeout(() => {
        setShowLoginPrompt(true);
      }, 2 * 60 * 1000); // 2 minutes in milliseconds
      
      return () => clearTimeout(timer);
    }
  }, [isAuthenticated]);

  const handleLoginSuccess = (token: string) => {
    setIsAuthenticated(true);
  };

  const handleLogout = async () => {
    try {
      // Call the API logout function
      await api.logout();
      
      // Clear auth tokens
      localStorage.removeItem('authToken');
      sessionStorage.removeItem('authToken');
      localStorage.removeItem('user');
      
      // Set auth state to false
      setIsAuthenticated(false);
    } catch (error) {
      console.error('Logout error:', error);
      // Even if the API call fails, we should still clear local storage and update state
      localStorage.removeItem('authToken');
      sessionStorage.removeItem('authToken');
      localStorage.removeItem('user');
      setIsAuthenticated(false);
    }
  };

  const renderPage = () => {
    switch (activePage) {
      case 'Overview':
        return <Overview />;
      case 'Attendance':
        return <Attendance />;
      case 'Prediction':
        return <Prediction />;
      case 'Classes':
        return <Classes />;
      case 'Calendar':
        return <Calendar />;
      case 'Profile':
        return <Profile />;
      default:
        return <Overview />;
    }
  };

  // If login prompt is shown and user is not authenticated, show login modal
  const renderLoginPrompt = () => {
    if (showLoginPrompt && !isAuthenticated) {
      return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl overflow-hidden max-w-md w-full transition-colors duration-200">
            <div className="bg-indigo-600 dark:bg-indigo-800 px-4 py-2 text-white flex justify-between items-center transition-colors duration-200">
              <h3 className="font-medium">Login Required</h3>
              <button 
                onClick={() => setShowLoginPrompt(false)}
                className="text-white hover:text-gray-200"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-4 dark:text-white transition-colors duration-200">
              <p className="mb-4">Please log in to continue using all features of TeacherDash.</p>
              <Login 
                onLoginSuccess={handleLoginSuccess} 
                onClose={() => setShowLoginPrompt(false)} 
              />
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <>
      {renderLoginPrompt()}
      <div className="flex h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
        <Sidebar 
          activePage={activePage} 
          onPageChange={setActivePage} 
          onLogout={handleLogout} 
          isAuthenticated={isAuthenticated}
          onLoginClick={() => setShowLoginPrompt(true)}
        />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <main className="flex-1 overflow-x-hidden overflow-y-auto dark:bg-gray-900 dark:text-white transition-colors duration-200">
            {renderPage()}
          </main>
        </div>
      </div>
    </>
  );
}

export default App;
