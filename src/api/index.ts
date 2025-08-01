// Mock API service for the Teacher Dashboard

// Auth related types
export interface AuthResponse {
  user: User;
  token: string;
  success: boolean;
  message?: string;
}

// Types
export interface Class {
  id: number;
  subject: string;
  professor: string;
  time: string;
  date: string;
  description: string;
}

export interface Student {
  id: number;
  name: string;
  grade: string;
  age: number;
  subjects: {
    name: string;
    scores: number[];
    attendance: number;
  }[];
  previousPerformance: {
    year: string;
    gpa: number;
  }[];
}

export interface NewsUpdate {
  id: number;
  title: string;
  date: string;
  isNew?: boolean;
}

export interface CalendarEvent {
  id: number;
  title: string;
  date: string;
  type: string;
}

export interface User {
  id: number;
  name: string;
  role: string;
  isActive: boolean;
  profileImage: string;
  email?: string;
  username?: string;
}

// Mock data
const classes: Class[] = [
  {
    id: 1,
    subject: 'Mathematics',
    professor: 'Professor Joe',
    time: '09:00 - 10:30',
    date: '07/30/23',
    description: 'Calculus II - Derivatives and Integrals'
  },
  {
    id: 2,
    subject: 'Physics',
    professor: 'Professor Smith',
    time: '11:00 - 12:30',
    date: '07/30/23',
    description: 'Mechanics - Forces and Motion'
  },
  {
    id: 3,
    subject: 'Computer Science',
    professor: 'Professor Williams',
    time: '14:00 - 15:30',
    date: '07/30/23',
    description: 'Data Structures and Algorithms'
  },
  {
    id: 4,
    subject: 'English Literature',
    professor: 'Professor Johnson',
    time: '09:00 - 10:30',
    date: '07/31/23',
    description: 'Modern Poetry Analysis'
  },
  {
    id: 5,
    subject: 'History',
    professor: 'Professor Brown',
    time: '11:00 - 12:30',
    date: '07/31/23',
    description: 'World War II - European Theater'
  }
];

const newsUpdates: NewsUpdate[] = [
  {
    id: 1,
    title: 'New curriculum guidelines released',
    date: '07/28/23',
    isNew: true
  },
  {
    id: 2,
    title: 'Staff meeting scheduled for next week',
    date: '07/27/23',
    isNew: true
  },
  {
    id: 3,
    title: 'School maintenance during weekend',
    date: '07/25/23'
  },
  {
    id: 4,
    title: 'Parent-teacher conference dates announced',
    date: '07/22/23'
  },
  {
    id: 5,
    title: 'Annual sports day preparations begin',
    date: '07/20/23'
  }
];

const calendarEvents: CalendarEvent[] = [
  {
    id: 1,
    title: 'Faculty Meeting',
    date: '03/03/22',
    type: 'meeting'
  },
  {
    id: 2,
    title: 'Science Fair',
    date: '03/10/22',
    type: 'event'
  },
  {
    id: 3,
    title: 'Parent-Teacher Conference',
    date: '03/15/22',
    type: 'meeting'
  },
  {
    id: 4,
    title: 'Department Meeting',
    date: '03/15/22',
    type: 'meeting'
  },
  {
    id: 5,
    title: 'Workshop',
    date: '03/22/22',
    type: 'training'
  },
  {
    id: 6,
    title: 'End of Term',
    date: '03/28/22',
    type: 'deadline'
  }
];

const currentUser: User = {
  id: 1,
  name: 'John Doe',
  role: 'Teacher',
  isActive: true,
  profileImage: 'https://randomuser.me/api/portraits/men/32.jpg',
  username: 'admin',
  email: 'john.doe@school.edu'
};

// API methods
export const api = {
  // Authentication
  login: (username: string, password: string): Promise<AuthResponse> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // In a real app, this would validate credentials against a backend
        if (username === 'admin' && password === 'password') {
          resolve({
            success: true,
            user: currentUser,
            token: 'mock-jwt-token-' + Math.random().toString(36).substring(2)
          });
        } else {
          resolve({
            success: false,
            user: {} as User,
            token: '',
            message: 'Invalid username or password'
          });
        }
      }, 800);
    });
  },
  
  logout: (): Promise<{success: boolean}> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // In a real app, this would invalidate the token on the server
        resolve({ success: true });
      }, 300);
    });
  },
  
  checkAuthStatus: (): Promise<{isAuthenticated: boolean, user?: User}> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // In a real app, this would validate the token with the server
        const token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
        if (token) {
          resolve({ isAuthenticated: true, user: currentUser });
        } else {
          resolve({ isAuthenticated: false });
        }
      }, 300);
    });
  },
  // Classes
  getClasses: (): Promise<Class[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(classes), 500);
    });
  },
  
  getClassesForToday: (): Promise<Class[]> => {
    const today = new Date();
    const formattedDate = `${today.getMonth() + 1}/${today.getDate()}/${today.getFullYear().toString().substr(-2)}`;
    
    return new Promise((resolve) => {
      setTimeout(() => {
        const todayClasses = classes.filter(c => c.date === formattedDate);
        resolve(todayClasses.length > 0 ? todayClasses : classes.slice(0, 3)); // Fallback to first 3 classes if none today
      }, 500);
    });
  },
  
  // Attendance
  markAttendance: (classId: number, date: string, status: 'present' | 'absent'): Promise<{ success: boolean }> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve({ success: true }), 700);
    });
  },
  
  // Calendar
  getCalendarEvents: (month: number, year: number): Promise<CalendarEvent[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(calendarEvents), 600);
    });
  },
  
  // News & Updates
  getNewsUpdates: (): Promise<NewsUpdate[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(newsUpdates), 800);
    });
  },
  
  // User
  getCurrentUser: (): Promise<User> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(currentUser), 300);
    });
  },
  
  updateUserStatus: (isActive: boolean): Promise<User> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        currentUser.isActive = isActive;
        resolve(currentUser);
      }, 400);
    });
  },

  // Students
  getStudents: (): Promise<Student[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(allStudents), 600);
    });
  },

  getStudentById: (id: number): Promise<Student | undefined> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const student = allStudents.find(s => s.id === id);
        resolve(student);
      }, 500);
    });
  },

  // AI Predictions
  generatePrediction: (studentId: number): Promise<PredictionResult> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const student = allStudents.find(s => s.id === studentId);
        
        if (!student) {
          reject(new Error(`Student not found with ID: ${studentId}`));
          return;
        }

        // Calculate average scores for each subject
        const subjectAverages = student.subjects.map(subject => {
          const avgScore = subject.scores.reduce((sum, score) => sum + score, 0) / subject.scores.length;
          return { subject: subject.name, average: avgScore, attendance: subject.attendance };
        });

        // Calculate overall average
        const overallAverage = subjectAverages.reduce((sum, subject) => sum + subject.average, 0) / subjectAverages.length;
        
        // Calculate GPA trend
        const gpaTrend = student.previousPerformance.length > 1 ? 
          student.previousPerformance[student.previousPerformance.length - 1].gpa - 
          student.previousPerformance[student.previousPerformance.length - 2].gpa : 0;

        // Determine risk level based on scores and attendance
        let riskLevel: 'low' | 'medium' | 'high' = 'low';
        if (overallAverage < 70 || subjectAverages.some(s => s.average < 65)) {
          riskLevel = 'high';
        } else if (overallAverage < 80 || subjectAverages.some(s => s.average < 75)) {
          riskLevel = 'medium';
        }

        // Generate subject predictions
        const subjectPredictions = subjectAverages.map(subject => {
          let prediction = '';
          let recommendedAction = '';
          
          if (subject.average >= 90) {
            prediction = 'Excellent performance expected to continue';
            recommendedAction = 'Consider advanced placement or enrichment activities';
          } else if (subject.average >= 80) {
            prediction = 'Good performance with potential for improvement';
            recommendedAction = 'Regular practice and engagement will help maintain progress';
          } else if (subject.average >= 70) {
            prediction = 'Average performance with some challenges';
            recommendedAction = 'Additional practice and focused study sessions recommended';
          } else {
            prediction = 'Below average performance, needs immediate attention';
            recommendedAction = 'One-on-one tutoring and structured study plan required';
          }

          // Adjust based on attendance
          if (subject.attendance < 85) {
            prediction += '. Attendance issues affecting performance';
            recommendedAction += '. Improve attendance to see better results';
          }

          return {
            subject: subject.subject,
            prediction,
            recommendedAction
          };
        });

        // Generate improvement areas
        const improvementAreas = [];
        subjectAverages.forEach(subject => {
          if (subject.average < 75) {
            improvementAreas.push(`${subject.subject} knowledge and skills`);
          }
        });

        if (subjectAverages.some(s => s.attendance < 90)) {
          improvementAreas.push('Attendance and participation');
        }

        // Generate overall prediction
        let overallPrediction = '';
        if (riskLevel === 'low' && gpaTrend >= 0) {
          overallPrediction = 'Student is on track for academic success. Current performance indicates potential for continued growth.';
        } else if (riskLevel === 'low' && gpaTrend < 0) {
          overallPrediction = 'Student has strong academic foundation but showing slight decline. Early intervention can prevent further issues.';
        } else if (riskLevel === 'medium') {
          overallPrediction = 'Student shows mixed performance. Targeted support in specific subjects can help improve overall outcomes.';
        } else {
          overallPrediction = 'Student requires immediate academic intervention. Comprehensive support plan needed to address multiple areas.';
        }

        // Calculate confidence score (70-95% range)
        const confidenceBase = 70;
        const attendanceBonus = Math.min(10, (student.subjects.reduce((sum, s) => sum + s.attendance, 0) / student.subjects.length - 80) / 2);
        const consistencyBonus = Math.min(10, 10 - Math.sqrt(student.subjects.reduce((sum, s) => {
          const avg = s.scores.reduce((a, b) => a + b, 0) / s.scores.length;
          return sum + s.scores.reduce((a, b) => a + Math.pow(b - avg, 2), 0);
        }, 0) / student.subjects.length) / 3);
        const historyBonus = Math.min(5, gpaTrend > 0 ? 5 : gpaTrend === 0 ? 2.5 : 0);
        
        const confidenceScore = Math.min(95, confidenceBase + attendanceBonus + consistencyBonus + historyBonus);

        resolve({
          studentId: student.id,
          studentName: student.name,
          overallPrediction,
          confidenceScore: parseFloat(confidenceScore.toFixed(1)),
          subjectPredictions,
          riskLevel,
          improvementAreas: improvementAreas.length > 0 ? improvementAreas : ['No specific areas identified for improvement']
        });
      }, 1200); // Simulate AI processing time
    });
  },

  generateBatchPredictions: (): Promise<PredictionResult[]> => {
    return new Promise((resolve) => {
      setTimeout(async () => {
        const predictions = [];
        // Use the first 50 students or all if less than 50
        const targetStudents = allStudents.slice(0, 50);
        for (const student of targetStudents) {
          try {
            const prediction = await api.generatePrediction(student.id);
            predictions.push(prediction);
          } catch (error) {
            console.error(`Failed to generate prediction for student ${student.id}:`, error);
          }
        }
        resolve(predictions);
      }, 2000); // Simulate batch processing time
    });
  },
  
  // New function for batch prediction of good/bad outcomes
  generateBatchOutcomePredictions: (count: number = 50): Promise<PredictionResult[]> => {
    return new Promise((resolve) => {
      setTimeout(async () => {
        // Use the first 'count' students or all if less than count
        const targetStudents = allStudents.slice(0, count);
        const predictions = [];
        
        for (const student of targetStudents) {
          try {
            // Generate a prediction first
            const prediction = await api.generatePrediction(student.id);
            
            // Add a good/bad outcome based on risk level and other factors
            if (prediction.riskLevel === 'low' || 
                (prediction.riskLevel === 'medium' && prediction.confidenceScore > 85)) {
              prediction.outcome = 'good';
            } else {
              prediction.outcome = 'bad';
            }
            
            predictions.push(prediction);
          } catch (error) {
            console.error(`Failed to generate outcome prediction for student ${student.id}:`, error);
          }
        }
        
        resolve(predictions);
      }, 2500); // Simulate batch processing time
    });
  }
};

// AI Prediction Types
export interface PredictionResult {
  studentId: number;
  studentName: string;
  overallPrediction: string;
  confidenceScore: number;
  subjectPredictions: {
    subject: string;
    prediction: string;
    recommendedAction: string;
  }[];
  riskLevel: 'low' | 'medium' | 'high';
  improvementAreas: string[];
  outcome?: 'good' | 'bad'; // For batch prediction of good/bad outcomes
}

// Student mock data - Original 5 students
const students: Student[] = [
  {
    id: 1,
    name: 'Emma Johnson',
    grade: '10th',
    age: 16,
    subjects: [
      { name: 'Mathematics', scores: [85, 78, 92, 88], attendance: 95 },
      { name: 'Physics', scores: [76, 82, 79, 85], attendance: 92 },
      { name: 'English', scores: [90, 88, 92, 95], attendance: 98 },
      { name: 'History', scores: [88, 85, 90, 87], attendance: 96 }
    ],
    previousPerformance: [
      { year: '2021', gpa: 3.7 },
      { year: '2022', gpa: 3.8 }
    ]
  },
  {
    id: 2,
    name: 'James Smith',
    grade: '10th',
    age: 15,
    subjects: [
      { name: 'Mathematics', scores: [65, 70, 68, 72], attendance: 85 },
      { name: 'Physics', scores: [62, 68, 70, 65], attendance: 80 },
      { name: 'English', scores: [75, 78, 72, 76], attendance: 88 },
      { name: 'History', scores: [70, 75, 72, 68], attendance: 82 }
    ],
    previousPerformance: [
      { year: '2021', gpa: 2.8 },
      { year: '2022', gpa: 2.9 }
    ]
  },
  {
    id: 3,
    name: 'Sophia Williams',
    grade: '10th',
    age: 16,
    subjects: [
      { name: 'Mathematics', scores: [92, 95, 90, 94], attendance: 98 },
      { name: 'Physics', scores: [88, 92, 90, 95], attendance: 96 },
      { name: 'English', scores: [85, 88, 90, 92], attendance: 95 },
      { name: 'History', scores: [90, 92, 88, 94], attendance: 97 }
    ],
    previousPerformance: [
      { year: '2021', gpa: 3.9 },
      { year: '2022', gpa: 4.0 }
    ]
  },
  {
    id: 4,
    name: 'Liam Brown',
    grade: '10th',
    age: 16,
    subjects: [
      { name: 'Mathematics', scores: [75, 72, 78, 76], attendance: 88 },
      { name: 'Physics', scores: [70, 75, 72, 78], attendance: 85 },
      { name: 'English', scores: [82, 85, 80, 84], attendance: 90 },
      { name: 'History', scores: [78, 80, 75, 82], attendance: 87 }
    ],
    previousPerformance: [
      { year: '2021', gpa: 3.2 },
      { year: '2022', gpa: 3.1 }
    ]
  },
  {
    id: 5,
    name: 'Olivia Davis',
    grade: '10th',
    age: 15,
    subjects: [
      { name: 'Mathematics', scores: [82, 85, 80, 88], attendance: 92 },
      { name: 'Physics', scores: [78, 82, 85, 80], attendance: 90 },
      { name: 'English', scores: [88, 90, 85, 92], attendance: 94 },
      { name: 'History', scores: [85, 88, 82, 90], attendance: 93 }
    ],
    previousPerformance: [
      { year: '2021', gpa: 3.5 },
      { year: '2022', gpa: 3.6 }
    ]
  }
];

// Generate additional student data for batch prediction
const generateStudentData = (count: number): Student[] => {
  const firstNames = ['Noah', 'Oliver', 'Elijah', 'William', 'James', 'Benjamin', 'Lucas', 'Henry', 'Alexander', 'Mason',
                     'Amelia', 'Charlotte', 'Ava', 'Sophia', 'Isabella', 'Mia', 'Evelyn', 'Harper', 'Luna', 'Camila'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez',
                    'Anderson', 'Taylor', 'Thomas', 'Hernandez', 'Moore', 'Martin', 'Jackson', 'Thompson', 'White', 'Lopez'];
  const grades = ['9th', '10th', '11th', '12th'];
  const subjects = ['Mathematics', 'Physics', 'English', 'History', 'Chemistry', 'Biology', 'Computer Science'];
  
  const generatedStudents: Student[] = [];
  
  for (let i = 0; i < count; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const grade = grades[Math.floor(Math.random() * grades.length)];
    const age = 14 + Math.floor(Math.random() * 4); // 14-17
    
    // Generate 4-5 subjects
    const subjectCount = 4 + Math.floor(Math.random() * 2);
    const shuffledSubjects = [...subjects].sort(() => 0.5 - Math.random());
    const studentSubjects = shuffledSubjects.slice(0, subjectCount).map(subjectName => {
      // Determine if this student is good or struggling in this subject
      const isGoodStudent = Math.random() > 0.4; // 60% chance of being a good student
      
      // Generate scores based on student type
      const baseScore = isGoodStudent ? 80 : 60;
      const variance = isGoodStudent ? 15 : 20;
      const scores = Array(4).fill(0).map(() => 
        Math.min(100, Math.max(40, Math.floor(baseScore + (Math.random() * variance - variance/2)))));
      
      // Generate attendance
      const baseAttendance = isGoodStudent ? 90 : 75;
      const attendanceVariance = 10;
      const attendance = Math.min(100, Math.max(60, 
        Math.floor(baseAttendance + (Math.random() * attendanceVariance - attendanceVariance/2))));
      
      return {
        name: subjectName,
        scores,
        attendance
      };
    });
    
    // Generate previous performance
    const isImprovingStudent = Math.random() > 0.3; // 70% chance of improving
    const baseGpa = Math.random() * 2 + 2; // 2.0-4.0 base GPA
    const previousPerformance = [
      { year: '2021', gpa: parseFloat(baseGpa.toFixed(1)) },
      { year: '2022', gpa: parseFloat((baseGpa + (isImprovingStudent ? 0.3 : -0.2)).toFixed(1)) }
    ];
    
    generatedStudents.push({
      id: 6 + i, // Start IDs after the original 5 students
      name: `${firstName} ${lastName}`,
      grade,
      age,
      subjects: studentSubjects,
      previousPerformance
    });
  }
  
  return generatedStudents;
};

// Generate 45 additional students (for a total of 50)
const additionalStudents = generateStudentData(45);

// Combine original and additional students
const allStudents: Student[] = [...students, ...additionalStudents];

export default api;