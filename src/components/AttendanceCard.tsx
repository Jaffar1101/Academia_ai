import React, { useState, useEffect } from 'react';
import api, { Class } from '../api';

const AttendanceCard: React.FC = () => {
  const [classes, setClasses] = useState<Class[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedClass, setSelectedClass] = useState<string>('');
  const [selectedDay, setSelectedDay] = useState<string>('Today');
  const [time, setTime] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  
  const days = ['Today', 'Yesterday', 'Monday', 'Tuesday', 'Wednesday'];
  
  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const data = await api.getClasses();
        setClasses(data);
      } catch (error) {
        console.error('Error fetching classes:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchClasses();
  }, []);

  const handleMarkAttendance = async () => {
    if (!selectedClass || !time) return;
    
    setSubmitting(true);
    try {
      const classId = parseInt(selectedClass);
      const today = new Date();
      const formattedDate = `${today.getMonth() + 1}/${today.getDate()}/${today.getFullYear().toString().substr(-2)}`;
      
      const result = await api.markAttendance(classId, formattedDate, 'present');
      
      if (result.success) {
        alert('Attendance marked successfully!');
        setSelectedClass('');
        setTime('');
      }
    } catch (error) {
      console.error('Error marking attendance:', error);
      alert('Failed to mark attendance. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };
  
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 h-full transition-colors duration-200">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white">Mark Attendance</h2>
        <div className="text-green-500 bg-green-100 dark:bg-green-900 dark:text-green-300 p-2 rounded-lg transition-colors duration-200">
          ✅
        </div>
      </div>
      
      {loading ? (
        <div className="flex justify-center items-center h-40">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-500 dark:border-green-400"></div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Subject Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Select Subject</label>
            <div className="relative">
              <select 
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-md appearance-none transition-colors duration-200"
              >
                <option value="">Select a subject</option>
                {classes.map((classItem) => (
                  <option key={classItem.id} value={classItem.id.toString()}>
                    {classItem.subject} - {classItem.professor}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700 dark:text-gray-300">
                ▼
              </div>
            </div>
          </div>
          
          {/* Time Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Time</label>
            <input 
              type="time" 
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
            />
          </div>
          
          {/* Day Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Day</label>
            <div className="flex flex-wrap gap-2">
              {days.map((day, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedDay(day)}
                  className={`px-3 py-1 rounded-full text-sm transition-colors duration-200 ${selectedDay === day ? 'bg-blue-500 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'}`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      
      <button 
        onClick={handleMarkAttendance}
        disabled={submitting || !selectedClass || !time}
        className={`mt-6 w-full py-3 ${submitting || !selectedClass || !time ? 'bg-gray-300 dark:bg-gray-600 cursor-not-allowed' : 'bg-green-500 hover:bg-green-600'} text-white rounded-lg font-medium transition-colors duration-200 flex items-center justify-center`}
      >
        {submitting ? (
          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
        ) : (
          <span className="mr-2">✅</span>
        )}
        {submitting ? 'Processing...' : 'Mark Present'}
      </button>
    </div>
  );
};

export default AttendanceCard;