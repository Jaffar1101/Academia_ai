import React, { useState } from 'react';
import { api } from '../api';

interface LoginProps {
  onLoginSuccess: (token: string) => void;
  onClose?: () => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess, onClose }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!username || !password) {
      setError('Please enter both username and password');
      return;
    }
    
    setIsLoading(true);
    setError('');
    
    try {
      // Call the login API function
      const response = await api.login(username, password);
      
      if (response.success) {
        // Store token based on remember me preference
        const storage = rememberMe ? localStorage : sessionStorage;
        storage.setItem('authToken', response.token);
        storage.setItem('user', JSON.stringify(response.user));
        
        // Notify parent component about successful login
        onLoginSuccess(response.token);
      } else {
        setError(response.message || 'Invalid username or password');
      }
    } catch (err) {
      setError('An error occurred during login. Please try again.');
      console.error('Login error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-800 to-indigo-900 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4 sm:px-6 lg:px-8 overflow-hidden relative transition-colors duration-200">
      {/* Background circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <div 
            key={i}
            className="absolute bg-white bg-opacity-10 dark:bg-gray-300 dark:bg-opacity-5 rounded-full transition-colors duration-200"
            style={{
              width: `${Math.random() * 150 + 20}px`,
              height: `${Math.random() * 150 + 20}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDuration: `${Math.random() * 30 + 10}s`,
              animationDelay: `${Math.random() * 5}s`,
              transform: 'translateY(0) rotate(0deg)',
              animation: 'animate 25s linear infinite',
              opacity: Math.random() * 0.5 + 0.1,
            }}
          />
        ))}
      </div>

      <div className="w-full max-w-md relative">
        <div className="absolute w-full h-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 dark:from-indigo-600 dark:via-purple-600 dark:to-blue-600 rounded-2xl filter blur-3xl opacity-30 animate-pulse transition-colors duration-200" 
             style={{ animation: 'glowRotate 8s linear infinite' }}></div>
        
        <div className="bg-white bg-opacity-5 dark:bg-gray-800 dark:bg-opacity-30 backdrop-filter backdrop-blur-lg rounded-2xl shadow-xl overflow-hidden border border-white border-opacity-10 dark:border-gray-700 p-8 relative z-10 transition-colors duration-200">
          {onClose && (
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-white hover:text-gray-200 z-20"
              aria-label="Close"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold text-white">Academia AI</h2>
            <p className="mt-2 text-sm text-indigo-200 dark:text-indigo-300 transition-colors duration-200">Sign in to your account</p>
          </div>
          
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-500 bg-opacity-20 text-white text-sm p-3 rounded-lg">
                {error}
              </div>
            )}
            
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="bx bxs-user text-indigo-300"></i>
              </div>
              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="appearance-none relative block w-full px-3 py-3 pl-10 bg-white bg-opacity-10 border border-white border-opacity-10 placeholder-indigo-300 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="Username"
              />
            </div>
            
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="bx bxs-lock-alt text-indigo-300"></i>
              </div>
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="appearance-none relative block w-full px-3 py-3 pl-10 bg-white bg-opacity-10 border border-white border-opacity-10 placeholder-indigo-300 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="Password"
              />
              <div 
                className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer"
                onClick={togglePasswordVisibility}
              >
                <i className={`bx ${showPassword ? 'bx-show' : 'bx-hide'} text-indigo-300 hover:text-white transition-colors`}></i>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-indigo-200">
                  Remember me
                </label>
              </div>
              
              <div className="text-sm">
                <a href="#" className="font-medium text-indigo-300 hover:text-white transition-colors">
                  Forgot your password?
                </a>
              </div>
            </div>
            
            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="group relative w-full flex justify-center py-3 px-4 border border-transparent rounded-lg text-white bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 dark:from-indigo-600 dark:via-purple-600 dark:to-blue-600 hover:from-pink-600 hover:via-purple-600 hover:to-indigo-600 dark:hover:from-indigo-700 dark:hover:via-purple-700 dark:hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  </span>
                ) : (
                  <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                    <i className="bx bx-lock-alt text-indigo-300 group-hover:text-indigo-200 transition-colors"></i>
                  </span>
                )}
                {isLoading ? 'Signing in...' : 'Sign in'}
              </button>
            </div>
            
            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white border-opacity-10"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-opacity-10 backdrop-filter backdrop-blur-lg text-indigo-200">
                    Or continue with
                  </span>
                </div>
              </div>
              
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div>
                  <a
                    href="#"
                    className="w-full inline-flex justify-center py-2 px-4 border border-white border-opacity-10 rounded-lg bg-white bg-opacity-10 hover:bg-opacity-20 text-sm font-medium text-white transition-all duration-300"
                  >
                    <i className="bx bxl-google text-xl mr-2"></i>
                    Google
                  </a>
                </div>
                
                <div>
                  <a
                    href="#"
                    className="w-full inline-flex justify-center py-2 px-4 border border-white border-opacity-10 rounded-lg bg-white bg-opacity-10 hover:bg-opacity-20 text-sm font-medium text-white transition-all duration-300"
                  >
                    <i className="bx bxl-github text-xl mr-2"></i>
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </form>
          
          <div className="mt-6 text-center">
            <p className="text-sm text-indigo-200">
              Don't have an account?{' '}
              <a href="#" className="font-medium text-indigo-300 hover:text-white transition-colors">
                Sign up
              </a>
            </p>
          </div>
        </div>
      </div>
      
      {/* Add keyframes for animations */}
      <style>{`
        @keyframes animate {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(-1000px) rotate(720deg);
            opacity: 0;
          }
        }
        
        @keyframes glowRotate {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
};

export default Login;