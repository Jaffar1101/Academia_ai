import React, { useState, useEffect } from 'react';
import { api, Class, Student } from '../api';

const Attendance: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [classes, setClasses] = useState<Class[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [attendanceData, setAttendanceData] = useState<Record<number, Record<string, 'present' | 'absent' | ''>>>({});
  const [savingAttendance, setSavingAttendance] = useState<boolean>(false);
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);
  const [selectedClass, setSelectedClass] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'classes' | 'students'>('students');

  // Format today's date as MM/DD/YY
  const today = new Date();
  const formattedToday = `${(today.getMonth() + 1).toString().padStart(2, '0')}/${today.getDate().toString().padStart(2, '0')}/${today.getFullYear().toString().slice(-2)}`;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [classesData, studentsData] = await Promise.all([
          api.getClasses(),
          api.getStudents()
        ]);
        
        setClasses(classesData);
        setStudents(studentsData);
        
        // Initialize attendance data structure
        const initialAttendance: Record<number, Record<string, 'present' | 'absent' | ''>> = {};
        
        if (viewMode === 'classes') {
          classesData.forEach(cls => {
            initialAttendance[cls.id] = {
              [formattedToday]: ''
            };
          });
        } else {
          studentsData.forEach(student => {
            initialAttendance[student.id] = {
              [formattedToday]: ''
            };
          });
        }
        
        setAttendanceData(initialAttendance);
        setSelectedDate(formattedToday);
        
        setLoading(false);
      } catch (error) {
        console.error('Error fetching data:', error);
        setLoading(false);
      }
    };

    fetchData();
  }, [formattedToday, viewMode]);

  const handleAttendanceChange = (id: number, status: 'present' | 'absent') => {
    setAttendanceData(prev => ({
      ...prev,
      [id]: {
        ...prev[id],
        [selectedDate]: status
      }
    }));
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = e.target.value;
    // Convert from YYYY-MM-DD to MM/DD/YY
    const parts = newDate.split('-');
    const formattedDate = `${parts[1]}/${parts[2]}/${parts[0].slice(-2)}`;
    setSelectedDate(formattedDate);
    
    // Initialize attendance for this date if not already present
    const updatedAttendance = { ...attendanceData };
    
    if (viewMode === 'classes') {
      classes.forEach(cls => {
        if (!updatedAttendance[cls.id]) {
          updatedAttendance[cls.id] = {};
        }
        if (!updatedAttendance[cls.id][formattedDate]) {
          updatedAttendance[cls.id][formattedDate] = '';
        }
      });
    } else {
      students.forEach(student => {
        if (!updatedAttendance[student.id]) {
          updatedAttendance[student.id] = {};
        }
        if (!updatedAttendance[student.id][formattedDate]) {
          updatedAttendance[student.id][formattedDate] = '';
        }
      });
    }
    
    setAttendanceData(updatedAttendance);
  };

  const toggleViewMode = () => {
    setViewMode(prev => prev === 'classes' ? 'students' : 'classes');
  };

  const saveAttendance = async () => {
    setSavingAttendance(true);
    setSavedSuccess(false);
    
    try {
      // Save attendance for each entity (class or student)
      const savePromises = Object.entries(attendanceData).map(([idStr, dates]) => {
        const id = parseInt(idStr);
        const status = dates[selectedDate];
        
        if (status) {
          return api.markAttendance(id, selectedDate, status);
        }
        return Promise.resolve({ success: true });
      });
      
      await Promise.all(savePromises);
      setSavedSuccess(true);
      
      // Reset success message after 3 seconds
      setTimeout(() => {
        setSavedSuccess(false);
      }, 3000);
    } catch (error) {
      console.error('Error saving attendance:', error);
    } finally {
      setSavingAttendance(false);
    }
  };
  
  const handleClassChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setSelectedClass(value ? parseInt(value) : null);
  };

  if (loading) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6 dark:text-white">Attendance</h1>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 transition-colors duration-200">
          <div className="flex items-center justify-center h-64">
            <p className="text-gray-500 dark:text-gray-400">Loading data...</p>
          </div>
        </div>
      </div>
    );
  }

  // Convert selectedDate from MM/DD/YY to YYYY-MM-DD for the date input
  const dateParts = selectedDate.split('/');
  const inputDateValue = dateParts.length === 3 
    ? `20${dateParts[2]}-${dateParts[0].padStart(2, '0')}-${dateParts[1].padStart(2, '0')}` 
    : '';

  // Filter students if a class is selected
  const filteredStudents = selectedClass 
    ? students.filter(student => student.subjects.some(subject => 
        classes.find(cls => cls.id === selectedClass)?.subject === subject.name
      ))
    : students;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 dark:text-white">Attendance</h1>
      
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 transition-colors duration-200">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 space-y-4 md:space-y-0">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-end">
            <div>
              <label htmlFor="attendance-date" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Select Date
              </label>
              <input
                type="date"
                id="attendance-date"
                value={inputDateValue}
                onChange={handleDateChange}
                className="rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm dark:bg-gray-700 dark:text-white"
              />
            </div>
            
            <div>
              <label htmlFor="view-mode" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                View Mode
              </label>
              <div className="flex rounded-md shadow-sm">
                <button
                  onClick={() => setViewMode('students')}
                  className={`px-4 py-2 text-sm font-medium ${viewMode === 'students' ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'} rounded-l-md border border-gray-300 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-600 focus:outline-none transition-colors duration-200`}
                >
                  Students
                </button>
                <button
                  onClick={() => setViewMode('classes')}
                  className={`px-4 py-2 text-sm font-medium ${viewMode === 'classes' ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'} rounded-r-md border border-gray-300 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-600 focus:outline-none transition-colors duration-200`}
                >
                  Classes
                </button>
              </div>
            </div>
            
            {viewMode === 'students' && (
              <div>
                <label htmlFor="class-filter" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Filter by Class
                </label>
                <select
                  id="class-filter"
                  value={selectedClass || ''}
                  onChange={handleClassChange}
                  className="rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm dark:bg-gray-700 dark:text-white"
                >
                  <option value="">All Classes</option>
                  {classes.map(cls => (
                    <option key={cls.id} value={cls.id}>
                      {cls.subject}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
          
          <button
            onClick={saveAttendance}
            disabled={savingAttendance}
            className="px-4 py-2 bg-blue-600 text-white rounded-md shadow-sm hover:bg-blue-700 disabled:bg-blue-300 dark:disabled:bg-blue-800 transition-colors duration-200"
          >
            {savingAttendance ? 'Saving...' : 'Save Attendance'}
          </button>
        </div>
        
        {savedSuccess && (
          <div className="mb-4 p-2 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100 rounded transition-colors duration-200">
            Attendance saved successfully!
          </div>
        )}
        
        <div className="overflow-x-auto">
          {viewMode === 'classes' ? (
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Subject</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Professor</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Time</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Attendance</th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {classes.length > 0 ? (
                  classes.map(cls => (
                    <tr key={cls.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">{cls.subject}</div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">{cls.description}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 dark:text-white">{cls.professor}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 dark:text-white">{cls.time}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex space-x-4">
                          <label className="inline-flex items-center">
                            <input
                              type="radio"
                              name={`attendance-${cls.id}`}
                              value="present"
                              checked={attendanceData[cls.id]?.[selectedDate] === 'present'}
                              onChange={() => handleAttendanceChange(cls.id, 'present')}
                              className="form-radio h-4 w-4 text-blue-600 transition duration-150 ease-in-out"
                            />
                            <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">Present</span>
                          </label>
                          <label className="inline-flex items-center">
                            <input
                              type="radio"
                              name={`attendance-${cls.id}`}
                              value="absent"
                              checked={attendanceData[cls.id]?.[selectedDate] === 'absent'}
                              onChange={() => handleAttendanceChange(cls.id, 'absent')}
                              className="form-radio h-4 w-4 text-red-600 transition duration-150 ease-in-out"
                            />
                            <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">Absent</span>
                          </label>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-6 py-4 text-center text-sm text-gray-500 dark:text-gray-400">
                      No classes found for this date.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          ) : (
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Student</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Grade</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Subjects</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Attendance</th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {filteredStudents.length > 0 ? (
                  filteredStudents.map(student => (
                    <tr key={student.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">{student.name}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 dark:text-white">{student.grade}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900 dark:text-white">
                          {student.subjects.map(subject => subject.name).join(', ')}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex space-x-4">
                          <label className="inline-flex items-center">
                            <input
                              type="radio"
                              name={`attendance-${student.id}`}
                              value="present"
                              checked={attendanceData[student.id]?.[selectedDate] === 'present'}
                              onChange={() => handleAttendanceChange(student.id, 'present')}
                              className="form-radio h-4 w-4 text-blue-600 transition duration-150 ease-in-out"
                            />
                            <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">Present</span>
                          </label>
                          <label className="inline-flex items-center">
                            <input
                              type="radio"
                              name={`attendance-${student.id}`}
                              value="absent"
                              checked={attendanceData[student.id]?.[selectedDate] === 'absent'}
                              onChange={() => handleAttendanceChange(student.id, 'absent')}
                              className="form-radio h-4 w-4 text-red-600 transition duration-150 ease-in-out"
                            />
                            <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">Absent</span>
                          </label>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-6 py-4 text-center text-sm text-gray-500 dark:text-gray-400">
                      No students found for this date or class filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default Attendance;