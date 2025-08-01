import React, { useState, useEffect } from 'react';
import api, { Class } from '../api';

const ClassesCard: React.FC = () => {
  const [classes, setClasses] = useState<Class[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const data = await api.getClassesForToday();
        setClasses(data);
      } catch (error) {
        console.error('Error fetching classes:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchClasses();
  }, []);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 h-full transition-colors duration-200">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white">Classes for Today</h2>
        <div className="text-blue-500 bg-blue-100 dark:bg-blue-900 dark:text-blue-300 p-2 rounded-lg transition-colors duration-200">
          📚
        </div>
      </div>
      
      {loading ? (
        <div className="flex justify-center items-center h-40">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 dark:border-blue-400"></div>
        </div>
      ) : (
        <div className="space-y-4">
          {classes.map((classItem) => (
            <div key={classItem.id} className="border-l-4 border-blue-500 pl-4 py-2">
              <div className="flex justify-between items-start">
                <h3 className="font-semibold text-gray-800 dark:text-white">{classItem.subject}</h3>
                <span className="text-sm text-gray-500 dark:text-gray-400">{classItem.date}</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300">{classItem.professor}</p>
              <div className="flex items-center mt-1 text-sm text-gray-500 dark:text-gray-400">
                <span className="mr-1">🕒</span>
                <span>{classItem.time}</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{classItem.description}</p>
            </div>
          ))}
        </div>
      )}
      
      <button className="mt-4 w-full py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors duration-200">
        View All Classes
      </button>
    </div>
  );
};

export default ClassesCard;