import React from 'react';

interface SidebarItemProps {
  label: string;
  active?: boolean;
  onClick: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ label, active = false, onClick }) => {
  return (
    <div
      className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-all ${active ? 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`}
      onClick={onClick}
    >
      <span className="font-medium">{label}</span>
    </div>
  );
};

interface SidebarProps {
  activePage: string;
  onPageChange: (page: string) => void;
  onLogout: () => void;
  isAuthenticated: boolean;
  onLoginClick: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activePage, onPageChange, onLogout, isAuthenticated, onLoginClick }) => {
  const handleSignOut = () => {
    // Call the logout function passed from App.tsx
    onLogout();
  };

  const handleLoginClick = () => {
    onLoginClick();
  };

  return (
    <div className="h-screen w-64 bg-white dark:bg-gray-800 dark:text-white border-r border-gray-200 dark:border-gray-700 p-4 flex flex-col transition-colors duration-200">
      <div className="mb-8 flex items-center space-x-3">
        <img
          src="/logo.jpeg" // <-- Replace with your actual image path
          alt=""
          className="w-12 h-12 rounded-full object-cover"
        />
        <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400">Academia AI</h2>
      </div>

      <div className="flex-1 space-y-2">
        <SidebarItem
          label="Overview"
          active={activePage === 'Overview'}
          onClick={() => onPageChange('Overview')}
        />
        <SidebarItem
          label="Attendance"
          active={activePage === 'Attendance'}
          onClick={() => onPageChange('Attendance')}
        />
        <SidebarItem
          label="Prediction"
          active={activePage === 'Prediction'}
          onClick={() => onPageChange('Prediction')}
        />
        <SidebarItem
          label="Classes"
          active={activePage === 'Classes'}
          onClick={() => onPageChange('Classes')}
        />
        <SidebarItem
          label="Calendar"
          active={activePage === 'Calendar'}
          onClick={() => onPageChange('Calendar')}
        />
        <SidebarItem
          label="Profile"
          active={activePage === 'Profile'}
          onClick={() => onPageChange('Profile')}
        />
      </div>

      <div className="mt-auto pt-4 border-t border-gray-200 dark:border-gray-700">
        {isAuthenticated ? (
          <SidebarItem
            label="Sign Out"
            onClick={handleSignOut}
          />
        ) : (
          <SidebarItem
            label="Sign In"
            onClick={handleLoginClick}
          />
        )}
      </div>
    </div>
  );
};

export default Sidebar;