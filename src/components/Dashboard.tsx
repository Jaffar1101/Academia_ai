import React from 'react';
import ClassesCard from './ClassesCard';
import AttendanceCard from './AttendanceCard';
import CalendarCard from './CalendarCard';
import NewsCard from './NewsCard';
// Removed PredictionCard import

const Dashboard: React.FC = () => {
  return (
    <div className="p-6 bg-gray-50 dark:bg-gray-900 h-full overflow-auto transition-colors duration-200">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ClassesCard />
        <AttendanceCard />
        <CalendarCard />
        <NewsCard />
      </div>
    </div>
  );
};

export default Dashboard;