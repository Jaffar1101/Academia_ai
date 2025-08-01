import React, { useState, useEffect } from 'react';
import { api, PredictionResult, Student } from '../api';

const PredictionCard: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [predictions, setPredictions] = useState<PredictionResult[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<number | null>(null);
  const [selectedPrediction, setSelectedPrediction] = useState<PredictionResult | null>(null);
  const [generatingPrediction, setGeneratingPrediction] = useState<boolean>(false);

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
      if (allPredictions.length > 0 && selectedStudent) {
        setSelectedPrediction(allPredictions.find(p => p.studentId === selectedStudent) || allPredictions[0]);
      } else if (allPredictions.length > 0) {
        setSelectedPrediction(allPredictions[0]);
        setSelectedStudent(allPredictions[0].studentId);
      }
    } catch (error) {
      console.error('Error generating all predictions:', error);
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
    } else {
      setSelectedPrediction(null);
    }
  };

  const getRiskLevelColor = (riskLevel: 'low' | 'medium' | 'high') => {
    switch (riskLevel) {
      case 'low': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'high': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 h-full">
        <h2 className="text-xl font-semibold mb-4">Academic Predictions</h2>
        <div className="flex items-center justify-center h-64">
          <p className="text-gray-500">Loading students data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 h-full overflow-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Academic Predictions</h2>
        <div className="flex space-x-2">
          <button 
            onClick={handleGenerateAllPredictions}
            disabled={generatingPrediction}
            className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 disabled:bg-blue-300 transition-colors"
          >
            {generatingPrediction ? 'Processing...' : 'Generate All'}
          </button>
        </div>
      </div>

      <div className="mb-6">
        <label htmlFor="student-select" className="block text-sm font-medium text-gray-700 mb-2">
          Select Student
        </label>
        <div className="flex space-x-2">
          <select
            id="student-select"
            value={selectedStudent || ''}
            onChange={handleStudentChange}
            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
          >
            <option value="">Select a student</option>
            {students.map(student => (
              <option key={student.id} value={student.id}>
                {student.name} - Grade {student.grade}
              </option>
            ))}
          </select>
          <button
            onClick={handleGeneratePrediction}
            disabled={!selectedStudent || generatingPrediction}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-blue-300 transition-colors"
          >
            {generatingPrediction ? 'Processing...' : 'Predict'}
          </button>
        </div>
      </div>

      {selectedPrediction ? (
        <div className="space-y-6">
          <div className="border rounded-lg p-4">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-lg font-medium">{selectedPrediction.studentName}</h3>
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
            <p className="text-gray-700 mb-4">{selectedPrediction.overallPrediction}</p>
            
            <div className="mb-4">
              <h4 className="font-medium mb-2">Areas for Improvement</h4>
              <ul className="list-disc pl-5 space-y-1">
                {selectedPrediction.improvementAreas.map((area, index) => (
                  <li key={index} className="text-gray-700">{area}</li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-3">Subject Predictions</h4>
            <div className="space-y-4">
              {selectedPrediction.subjectPredictions.map((subject, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <h5 className="font-medium mb-2">{subject.subject}</h5>
                  <p className="text-gray-700 mb-2">{subject.prediction}</p>
                  <p className="text-sm text-blue-600">{subject.recommendedAction}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-64 text-center">
          <p className="text-gray-500 mb-4">
            {selectedStudent 
              ? 'No prediction generated yet for this student. Click "Predict" to generate one.'
              : 'Select a student and click "Predict" to generate an academic prediction.'}
          </p>
          {!selectedStudent && (
            <p className="text-sm text-gray-400">
              Or click "Generate All" to create predictions for all students at once.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default PredictionCard;