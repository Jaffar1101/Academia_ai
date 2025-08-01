import React, { useState, useEffect } from 'react';
import { api, PredictionResult, Student } from '../api';

const Prediction: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [predictions, setPredictions] = useState<PredictionResult[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<number | null>(null);
  const [selectedPrediction, setSelectedPrediction] = useState<PredictionResult | null>(null);
  const [generatingPrediction, setGeneratingPrediction] = useState<boolean>(false);
  const [showAllPredictions, setShowAllPredictions] = useState<boolean>(false);
  const [showOutcomes, setShowOutcomes] = useState<boolean>(false);
  const [batchSize, setBatchSize] = useState<number>(50);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const studentsData = await api.getStudents();
        setStudents(studentsData);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching students:', error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleGeneratePrediction = async () => {
    if (!selectedStudent) return;
    
    setGeneratingPrediction(true);
    try {
      const prediction = await api.generatePrediction(selectedStudent);
      setPredictions(prev => {
        // Remove any existing prediction for this student
        const filtered = prev.filter(p => p.studentId !== selectedStudent);
        return [...filtered, prediction];
      });
      setSelectedPrediction(prediction);
      setShowAllPredictions(false);
    } catch (error) {
      console.error('Error generating prediction:', error);
    } finally {
      setGeneratingPrediction(false);
    }
  };

  const handleGenerateAllPredictions = async () => {
    setGeneratingPrediction(true);
    try {
      const allPredictions = await api.generateBatchPredictions();
      setPredictions(allPredictions);
      setShowAllPredictions(true);
      setShowOutcomes(false);
      setSelectedPrediction(null);
    } catch (error) {
      console.error('Error generating all predictions:', error);
    } finally {
      setGeneratingPrediction(false);
    }
  };
  
  const handleGenerateOutcomePredictions = async () => {
    setGeneratingPrediction(true);
    try {
      const outcomePredictions = await api.generateBatchOutcomePredictions(batchSize);
      setPredictions(outcomePredictions);
      setShowAllPredictions(true);
      setShowOutcomes(true);
      setSelectedPrediction(null);
    } catch (error) {
      console.error('Error generating outcome predictions:', error);
    } finally {
      setGeneratingPrediction(false);
    }
  };

  const handleStudentChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const studentId = parseInt(e.target.value);
    setSelectedStudent(studentId);
    
    // Check if we already have a prediction for this student
    const existingPrediction = predictions.find(p => p.studentId === studentId);
    if (existingPrediction) {
      setSelectedPrediction(existingPrediction);
      setShowAllPredictions(false);
    } else {
      setSelectedPrediction(null);
    }
  };

  const handlePredictionClick = (prediction: PredictionResult) => {
    setSelectedPrediction(prediction);
    setSelectedStudent(prediction.studentId);
    setShowAllPredictions(false);
  };

  const getRiskLevelColor = (riskLevel: 'low' | 'medium' | 'high') => {
    switch (riskLevel) {
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100';
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100';
      case 'high': return 'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-100';
    }
  };

  if (loading) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6 dark:text-white">Academic Predictions</h1>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 transition-colors duration-200">
          <div className="flex items-center justify-center h-64">
            <p className="text-gray-500 dark:text-gray-400">Loading students data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 dark:text-white">Academic Predictions</h1>
      
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6 transition-colors duration-200">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 space-y-4 md:space-y-0">
          <div className="w-full md:w-2/3">
            <label htmlFor="student-select" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 transition-colors duration-200">
              Select Student
            </label>
            <select
              id="student-select"
              value={selectedStudent || ''}
              onChange={handleStudentChange}
              className="block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm dark:bg-gray-700 dark:text-white transition-colors duration-200"
            >
              <option value="">Select a student</option>
              {students.map(student => (
                <option key={student.id} value={student.id}>
                  {student.name} - Grade {student.grade}
                </option>
              ))}
            </select>
          </div>
          
          <div className="flex flex-wrap gap-3 mt-4">
            <button
              onClick={handleGeneratePrediction}
              disabled={!selectedStudent || generatingPrediction}
              className="px-4 py-2 bg-blue-600 text-white rounded-md shadow-sm hover:bg-blue-700 disabled:bg-blue-300 transition-colors flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
              </svg>
              {generatingPrediction ? 'Processing...' : 'Predict Selected'}
            </button>
            
            <button 
              onClick={handleGenerateAllPredictions}
              disabled={generatingPrediction}
              className="px-4 py-2 bg-green-600 text-white rounded-md shadow-sm hover:bg-green-700 disabled:bg-green-300 transition-colors flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
              {generatingPrediction ? 'Processing...' : 'Generate All'}
            </button>
            
            <div className="flex items-center gap-2">
              <button 
                onClick={handleGenerateOutcomePredictions}
                disabled={generatingPrediction}
                className="px-4 py-2 bg-purple-600 text-white rounded-md shadow-sm hover:bg-purple-700 disabled:bg-purple-300 transition-colors flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm2 10a1 1 0 10-2 0v3a1 1 0 102 0v-3zm4-1a1 1 0 011 1v3a1 1 0 11-2 0v-3a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
                {generatingPrediction ? 'Processing...' : `Predict Outcomes`}
              </button>
              <div className="flex items-center gap-2 bg-white dark:bg-gray-700 rounded-md px-3 py-2 border border-gray-300 dark:border-gray-600 shadow-sm transition-colors duration-200">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300 transition-colors duration-200">Batch:</span>
                <select 
                  value={batchSize} 
                  onChange={(e) => setBatchSize(Number(e.target.value))}
                  className="text-sm border-none focus:ring-0 py-0 bg-transparent dark:text-white transition-colors duration-200"
                  disabled={generatingPrediction}
                >
                  <option value="10">10</option>
                  <option value="25">25</option>
                  <option value="50">50</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6 mt-4 border-b border-gray-200 pb-4">
          <button
            onClick={() => setShowAllPredictions(false)}
            className={`px-4 py-2 rounded-md font-medium transition-all ${!showAllPredictions ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 border-b-2 border-blue-600' : 'bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600'}`}
          >
            <div className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
              </svg>
              Detailed View
            </div>
          </button>
          <button
            onClick={() => {
              setShowAllPredictions(true);
              setShowOutcomes(false);
            }}
            className={`px-4 py-2 rounded-md font-medium transition-all ${showAllPredictions && !showOutcomes ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 border-b-2 border-blue-600' : 'bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600'}`}
          >
            <div className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM14 11a1 1 0 011 1v1h1a1 1 0 110 2h-1v1a1 1 0 11-2 0v-1h-1a1 1 0 110-2h1v-1a1 1 0 011-1z" />
              </svg>
              Summary View
            </div>
          </button>
          <button
            onClick={() => {
              setShowAllPredictions(true);
              setShowOutcomes(true);
            }}
            className={`px-4 py-2 rounded-md font-medium transition-all ${showOutcomes ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 border-b-2 border-blue-600' : 'bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600'}`}
          >
            <div className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm2 10a1 1 0 10-2 0v3a1 1 0 102 0v-3zm4-1a1 1 0 011 1v3a1 1 0 11-2 0v-3a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              Outcomes View
            </div>
          </button>
        </div>

        {showAllPredictions ? (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50 dark:bg-gray-700 transition-colors duration-200">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider transition-colors duration-200">Student</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider transition-colors duration-200">Risk Level</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider transition-colors duration-200">Confidence</th>
                  {showOutcomes ? (
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider transition-colors duration-200">Outcome</th>
                  ) : (
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider transition-colors duration-200">Areas for Improvement</th>
                  )}
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider transition-colors duration-200">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700 transition-colors duration-200">
                {predictions.length > 0 ? (
                  predictions.map(prediction => (
                    <tr key={prediction.studentId} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900 dark:text-white transition-colors duration-200">{prediction.studentName}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getRiskLevelColor(prediction.riskLevel)}`}>
                          {prediction.riskLevel.charAt(0).toUpperCase() + prediction.riskLevel.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 dark:text-white transition-colors duration-200">{prediction.confidenceScore}%</div>
                      </td>
                      <td className="px-6 py-4">
                        {showOutcomes ? (
                          <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${prediction.outcome === 'good' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                            {prediction.outcome === 'good' ? 'Good' : 'Needs Improvement'}
                          </span>
                        ) : (
                          <ul className="text-sm text-gray-500 dark:text-gray-400 list-disc pl-5 transition-colors duration-200">
                            {prediction.improvementAreas.slice(0, 2).map((area, idx) => (
                              <li key={idx}>{area}</li>
                            ))}
                            {prediction.improvementAreas.length > 2 && (
                              <li>+{prediction.improvementAreas.length - 2} more</li>
                            )}
                          </ul>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button 
                          onClick={() => handlePredictionClick(prediction)}
                          className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 transition-colors duration-200"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-4 text-center text-sm text-gray-500 dark:text-gray-400 transition-colors duration-200">
                      No predictions generated yet. Click "Generate All" to create predictions for all students.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        ) : selectedPrediction ? (
          <div className="space-y-6">
            <div className="border dark:border-gray-700 rounded-lg p-4 transition-colors duration-200">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-medium dark:text-white transition-colors duration-200">{selectedPrediction.studentName}</h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskLevelColor(selectedPrediction.riskLevel)}`}>
                  {selectedPrediction.riskLevel.charAt(0).toUpperCase() + selectedPrediction.riskLevel.slice(1)} Risk
                </span>
              </div>
              <div className="mb-4">
                <div className="text-sm text-gray-500 mb-1">Confidence Score</div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div 
                    className="bg-blue-600 h-2.5 rounded-full" 
                    style={{ width: `${selectedPrediction.confidenceScore}%` }}
                  ></div>
                </div>
                <div className="text-right text-xs text-gray-500 mt-1">{selectedPrediction.confidenceScore}%</div>
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-4 transition-colors duration-200">{selectedPrediction.overallPrediction}</p>
              
              <div className="mb-4">
                <h4 className="font-medium mb-2 dark:text-white transition-colors duration-200">Areas for Improvement</h4>
                <ul className="list-disc pl-5 space-y-1">
                  {selectedPrediction.improvementAreas.map((area, index) => (
                    <li key={index} className="text-gray-700 dark:text-gray-300 transition-colors duration-200">{area}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3 dark:text-white transition-colors duration-200">Subject Predictions</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedPrediction.subjectPredictions.map((subject, index) => (
                  <div key={index} className="border dark:border-gray-700 rounded-lg p-4 transition-colors duration-200">
                    <h5 className="font-medium mb-2 dark:text-white transition-colors duration-200">{subject.subject}</h5>
                    <p className="text-gray-700 dark:text-gray-300 mb-2 transition-colors duration-200">{subject.prediction}</p>
                    <p className="text-sm text-blue-600 dark:text-blue-400 transition-colors duration-200">{subject.recommendedAction}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <p className="text-gray-500 dark:text-gray-400 mb-4 transition-colors duration-200">
              {selectedStudent 
                ? 'No prediction generated yet for this student. Click "Predict Selected" to generate one.'
                : 'Select a student and click "Predict Selected" to generate an academic prediction.'}
            </p>
            <p className="text-sm text-gray-400 dark:text-gray-500 transition-colors duration-200">
              Or click "Generate All" to create predictions for all students at once.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Prediction;