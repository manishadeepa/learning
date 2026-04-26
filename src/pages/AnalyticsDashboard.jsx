import React from 'react';
import { useAppContext } from '../context/AppContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from 'recharts';

export default function AnalyticsDashboard() {
  const { eventLogs, attempts, courses, registeredUsers } = useAppContext();

  // Users filter
  const students = registeredUsers ? registeredUsers.filter(u => u.role === 'Student' && u.name !== 'student') : [];

  // Aggregate Data
  const courseAttemptsMap = attempts.reduce((acc, curr) => {
    acc[curr.courseId] = (acc[curr.courseId] || 0) + 1;
    return acc;
  }, {});

  const barChartData = courses.map(c => ({
    name: c.title.substring(0, 10) + '...',
    Attempts: courseAttemptsMap[c.id] || 0,
  }));

  const loginCount = eventLogs.filter(e => e.type === 'LOGIN').length;
  const quizCount = eventLogs.filter(e => e.type === 'QUIZ_ATTEMPTED').length;
  
  const pieData = [
    { name: 'Logins', value: loginCount },
    { name: 'Quizzes Taken', value: quizCount },
  ];
  const COLORS = ['#3b82f6', '#8b5cf6'];

  // Student Performance Data
  const studentPerformance = students.map(student => {
    const studentAttempts = attempts.filter(a => a.userName === student.name);
    const avgScore = studentAttempts.length > 0 
      ? studentAttempts.reduce((sum, a) => sum + a.score, 0) / studentAttempts.length 
      : 0;
    return { ...student, avgScore: Math.round(avgScore), attemptCount: studentAttempts.length };
  });

  const sortedPerformance = [...studentPerformance].filter(s => s.attemptCount > 0).sort((a, b) => b.avgScore - a.avgScore);
  const top5 = sortedPerformance.slice(0, 5);
  const bottom5 = [...sortedPerformance].sort((a, b) => a.avgScore - b.avgScore).slice(0, 5);

  return (
    <div className="space-y-8 pb-10">
      <div>
        <h1 className="text-3xl font-bold text-white">Classroom Analytics</h1>
        <p className="text-slate-400 mt-1">Platform metrics and top/bottom student performance rankings.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-2xl">
          <h3 className="text-lg font-bold text-green-400 mb-4 flex items-center gap-2">
            🏆 Top 5 Students
          </h3>
          <div className="space-y-3">
            {top5.map((student, i) => (
              <div key={i} className="flex justify-between items-center p-3 bg-slate-800/50 rounded-xl">
                <div>
                  <span className="text-white font-medium">{student.name}</span>
                  <p className="text-xs text-slate-400">{student.department || 'N/A'} | {student.class || 'N/A'}</p>
                </div>
                <div className="text-right">
                  <div className="text-green-400 font-bold">{student.avgScore}%</div>
                  <div className="text-xs text-slate-500">{student.attemptCount} quizzes</div>
                </div>
              </div>
            ))}
            {top5.length === 0 && <div className="text-slate-500 p-4 bg-slate-800/30 rounded-lg text-center">Not enough data available yet</div>}
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl">
          <h3 className="text-lg font-bold text-red-400 mb-4 flex items-center gap-2">
            ⚠️ Needs Attention (Bottom 5)
          </h3>
          <div className="space-y-3">
            {bottom5.map((student, i) => (
              <div key={i} className="flex justify-between items-center p-3 bg-slate-800/50 rounded-xl">
                <div>
                  <span className="text-white font-medium">{student.name}</span>
                  <p className="text-xs text-slate-400">{student.department || 'N/A'} | {student.class || 'N/A'}</p>
                </div>
                <div className="text-right">
                  <div className="text-red-400 font-bold">{student.avgScore}%</div>
                  <div className="text-xs text-slate-500">{student.attemptCount} quizzes</div>
                </div>
              </div>
            ))}
            {bottom5.length === 0 && <div className="text-slate-500 p-4 bg-slate-800/30 rounded-lg text-center">Not enough data available yet</div>}
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Overall Platform Tracking</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-2xl h-96">
           <h3 className="text-lg font-bold text-white mb-6">Course Popularity (Attempts)</h3>
           <ResponsiveContainer width="100%" height="80%">
             <BarChart data={barChartData}>
               <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
               <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
               <YAxis stroke="#94a3b8" />
               <Tooltip cursor={{ fill: '#334155' }} contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }} />
               <Bar dataKey="Attempts" fill="#3b82f6" radius={[4, 4, 0, 0]} />
             </BarChart>
           </ResponsiveContainer>
        </div>
        
        <div className="glass-panel p-6 rounded-2xl h-96 flex flex-col">
           <h3 className="text-lg font-bold text-white mb-6">Event Distribution</h3>
           {eventLogs.length === 0 ? (
             <div className="flex-1 flex items-center justify-center text-slate-500 bg-slate-800/30 rounded-lg">No events logged yet</div>
           ) : (
             <ResponsiveContainer width="100%" height="80%">
               <PieChart>
                 <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                   {pieData.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                   ))}
                 </Pie>
                 <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }} />
               </PieChart>
             </ResponsiveContainer>
           )}
           <div className="flex justify-center gap-4 mt-2">
             <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-blue-500"></div><span className="text-sm text-slate-400">Logins</span></div>
             <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-purple-500"></div><span className="text-sm text-slate-400">Quizzes Taken</span></div>
           </div>
        </div>
      </div>
    </div>
  );
}
