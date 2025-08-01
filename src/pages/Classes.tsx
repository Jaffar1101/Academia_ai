import React, { useState, useEffect } from 'react';
import { api, Class } from '../api';

const Classes: React.FC = () => {
  const [classes, setClasses] = useState<Class[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedClass, setSelectedClass] = useState<Class | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const classesData = await api.getClasses();
        setClasses(classesData);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching classes:', error);
        setLoading(false);
      }
    };

    fetchClasses();
  }, []);

  const handleClassClick = (cls: Class) => {
    setSelectedClass(cls);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  if (loading) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6 dark:text-white">Classes</h1>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 transition-colors duration-200">
          <div className="flex items-center justify-center h-64">
            <p className="text-gray-500 dark:text-gray-400">Loading classes...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 dark:text-white">Classes</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {classes.map(cls => (
          <div 
            key={cls.id} 
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 cursor-pointer hover:shadow-lg transition-all duration-200"
            onClick={() => handleClassClick(cls)}
          >
            <h2 className="text-xl font-semibold mb-2 dark:text-white">{cls.subject}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">{cls.description}</p>
            <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400">
              <span>{cls.professor}</span>
              <span>{cls.time}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Class Details Modal */}
      {showModal && selectedClass && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto transition-colors duration-200">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl font-bold dark:text-white">{selectedClass.subject}</h2>
                <button 
                  onClick={closeModal}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors duration-200"
                >
                  ✕
                </button>
              </div>
              
              <div className="mb-6">
                <p className="text-gray-700 dark:text-gray-300 mb-4">{selectedClass.description}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Professor</h3>
                    <p className="mt-1 dark:text-white">{selectedClass.professor}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Time</h3>
                    <p className="mt-1 dark:text-white">{selectedClass.time}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Date</h3>
                    <p className="mt-1 dark:text-white">{selectedClass.date}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Class ID</h3>
                    <p className="mt-1 dark:text-white">{selectedClass.id}</p>
                  </div>
                </div>
                
                <div className="border-t dark:border-gray-600 pt-4">
                  <h3 className="font-medium mb-2 dark:text-white">Class Materials</h3>
                  <ul className="list-disc pl-5 space-y-1 text-blue-600 dark:text-blue-400">
                    <li><a href="#" className="hover:underline">Lecture Slides</a></li>
                    <li><a href="#" className="hover:underline">Assignment Guidelines</a></li>
                    <li><a href="#" className="hover:underline">Reading Materials</a></li>
                  </ul>
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <button 
                  onClick={closeModal}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
                >
                  Close
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200">
                  Take Attendance
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Classes;