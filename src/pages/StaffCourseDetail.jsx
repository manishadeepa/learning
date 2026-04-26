import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { ChevronLeft, GraduationCap, CheckCircle2, Clock } from 'lucide-react';

export default function StaffCourseDetail() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { courses, attempts, registeredUsers } = useAppContext();

  const course = courses.find(c => c.id === courseId);
  if (!course) {
    return <div className="text-white">Course not found.</div>;
  }

  // Get enrolled students
  const students = registeredUsers ? registeredUsers.filter(u => u.role === 'Student' && u.name !== 'student') : [];

  // Compose student stats for this specific course
  const studentData = students.map(student => {
    const studentAttempts = attempts.filter(a => a.courseId === courseId && a.userName === student.name);
    
    // Sort attempts by date descending to get the latest
    const sortedAttempts = [...studentAttempts].sort((a, b) => new Date(b.date) - new Date(a.date));
    const highestScore = studentAttempts.length > 0 ? Math.max(...studentAttempts.map(a => a.score)) : null;
    const latestAttempt = sortedAttempts.length > 0 ? sortedAttempts[0] : null;
    
    // Determine status
    // Completed = has attempted the quiz and passed (>70%) or just attempted (based on rules? Let's say took quiz = Completed)
    let status = 'Not Started';
    if (studentAttempts.length > 0) {
      status = 'Completed'; // we could do: highestScore >= 70 ? 'Completed' : 'In Progress'
    }

    return {
      ...student,
      attemptsCount: studentAttempts.length,
      highestScore,
      latestAttempt,
      status
    };
  });

  const totalCompleted = studentData.filter(s => s.status === 'Completed').length;

  return (
    <div className="space-y-6 pb-10">
      {/* Header section */}
      <button 
        onClick={() => navigate(`/admin/courses/${course.subject_id}`)}
        className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm font-medium"
      >
        <ChevronLeft size={16} /> Back to Subject Manager
      </button>

      <div className="glass-panel p-8 rounded-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-full opacity-20 pointer-events-none">
           <img src={course.thumbnail} className="w-full h-full object-cover rounded-l-full" alt="Course Banner Info" />
        </div>
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">{course.title}</h1>
            <p className="text-slate-400">Class Progress & Analytics Tracker</p>
          </div>
          
          <div className="flex gap-4">
            <div className="bg-slate-800/80 px-4 py-3 rounded-xl border border-slate-700 w-32 content-center text-center">
              <div className="text-2xl font-bold text-white">{students.length}</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Enrolled</div>
            </div>
            <div className="bg-slate-800/80 px-4 py-3 rounded-xl border border-slate-700 w-32 content-center text-center">
              <div className="text-2xl font-bold text-green-400">{totalCompleted}</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Completed</div>
            </div>
          </div>
        </div>
      </div>

      {/* Student Table section */}
      <div className="glass-panel overflow-hidden rounded-2xl">
        <div className="p-6 border-b border-white/5">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <GraduationCap className="text-blue-400" />
            Class Roster & Results
          </h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900/50">
                <th className="p-4 text-xs tracking-wider uppercase font-semibold text-slate-400">Student Name</th>
                <th className="p-4 text-xs tracking-wider uppercase font-semibold text-slate-400">Progress (Modules)</th>
                <th className="p-4 text-xs tracking-wider uppercase font-semibold text-slate-400 text-center">Status</th>
                <th className="p-4 text-xs tracking-wider uppercase font-semibold text-slate-400 text-center">Quiz Score</th>
                <th className="p-4 text-xs tracking-wider uppercase font-semibold text-slate-400 text-right">Attempts</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {studentData.map((student, i) => {
                const isCompleted = student.status === 'Completed';

                return (
                  <tr key={i} className={`group hover:bg-slate-800/30 transition-colors ${isCompleted ? 'bg-green-900/5' : ''}`}>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${isCompleted ? 'bg-green-500/20 text-green-400' : 'bg-slate-700 text-slate-300'}`}>
                          {student.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className={`font-medium ${isCompleted ? 'text-white' : 'text-slate-300'}`}>{student.name}</p>
                          <p className="text-xs text-slate-500">{student.department}</p>
                        </div>
                      </div>
                    </td>
                    
                    <td className="p-4">
                      <div className="text-sm text-slate-300">
                        {isCompleted ? '1 / 1 Modules' : '0 / 1 Modules'}
                      </div>
                    </td>

                    <td className="p-4 text-center">
                      <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                        isCompleted 
                          ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                          : 'bg-slate-800 text-slate-400 border border-slate-700'
                      }`}>
                        {isCompleted ? <CheckCircle2 size={12} /> : <Clock size={12} />}
                        {student.status}
                      </div>
                    </td>

                    <td className="p-4 text-center">
                      {isCompleted ? (
                        <div className="flex flex-col items-center">
                          <span className={`font-bold ${student.highestScore >= 70 ? 'text-green-400' : 'text-red-400'}`}>
                            {student.highestScore}%
                          </span>
                          <span className="text-[10px] text-slate-500">
                            {student.highestScore >= 70 ? 'Pass' : 'Fail'}
                          </span>
                        </div>
                      ) : (
                        <span className="text-slate-600">-</span>
                      )}
                    </td>

                    <td className="p-4 text-right text-slate-400">
                      {student.attemptsCount > 0 ? student.attemptsCount : '-'}
                    </td>
                  </tr>
                );
              })}
              {studentData.length === 0 && (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-slate-500">
                    No students registered in the platform yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
