import React from 'react';
import { useAppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Play, Trophy, Code2, ArrowRight, Zap } from 'lucide-react';

export default function StudentDashboard() {
  const { user, courses, attempts } = useAppContext();
  const navigate = useNavigate();

  // Compute stats
  const completedCourseIds = new Set(attempts.map(a => a.courseId));
  const completedCoursesCount = completedCourseIds.size;
  const averageScore = attempts.length 
    ? Math.round(attempts.reduce((acc, curr) => acc + curr.score, 0) / attempts.length) 
    : 0;

  // Adaptive Engine Logic
  const recentAttempt = attempts[attempts.length - 1];
  // If the score was < 50, reinforce beginner topics. If >= 50, unlock advanced!
  const recommendedLevel = (!recentAttempt || recentAttempt.score < 50) ? 'Beginner' : 'Advanced';
  
  // Pick the best next course (matches recommended level AND hasn't been completed yet)
  let nextRecommendedCourse = courses.find(c => c.difficulty === recommendedLevel && !completedCourseIds.has(c.id));
  
  // Fallback: If they've finished all courses of that level, just suggest any course from that level
  if (!nextRecommendedCourse) {
    nextRecommendedCourse = courses.find(c => c.difficulty === recommendedLevel) || courses[0];
  }

  // Still show a couple of cards at the bottom
  const recommendedCoursesList = courses.filter(c => c.difficulty === recommendedLevel).slice(0, 2);

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Hello, {user?.name} 👋</h1>
          <p className="text-slate-400 mt-1">Here is your learning progress so far.</p>
        </div>
      </header>

      {/* Grid Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-2xl">
          <div className="w-12 h-12 bg-blue-500/20 text-blue-400 rounded-xl flex items-center justify-center mb-4">
            <Trophy size={24} />
          </div>
          <h3 className="text-2xl font-bold text-white">{completedCoursesCount} / {courses.length}</h3>
          <p className="text-slate-400 text-sm mt-1">Courses Attempted</p>
          <div className="w-full bg-white/5 h-2 rounded-full mt-4 flex overflow-hidden border border-white/5">
            <div 
              className="bg-blue-500 rounded-full transition-all duration-1000 ease-in-out" 
              style={{ width: `${(completedCoursesCount / courses.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl">
          <div className="w-12 h-12 bg-green-500/20 text-green-400 rounded-xl flex items-center justify-center mb-4">
            <Code2 size={24} />
          </div>
          <h3 className="text-2xl font-bold text-white">{averageScore}%</h3>
          <p className="text-slate-400 text-sm mt-1">Average Quiz Score</p>
        </div>
        
        {/* Adaptive AI Engine Widget */}
        <div className="glass-panel p-6 rounded-2xl bg-gradient-to-br from-primary-900/50 to-indigo-900/50 border-primary-500/20 shadow-[0_0_30px_rgba(59,130,246,0.1)] relative overflow-hidden">
          <div className="absolute -right-4 -top-4 text-primary-500/20">
             <Zap size={100} />
          </div>
          <div className="relative z-10">
            <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <Zap size={18} className="text-yellow-400" /> AI Recommendation
            </h3>
            {recentAttempt ? (
               <p className="text-sm text-slate-300 mb-2">
                 Your last quiz score was <strong className={recentAttempt.score >= 50 ? 'text-green-400' : 'text-yellow-400'}>{recentAttempt.score}%</strong>. 
                 The AI engine suggests focusing on <strong className="text-primary-400">{recommendedLevel}</strong> materials.
               </p>
            ) : (
               <p className="text-sm text-slate-300 mb-2">
                 Take a course and complete its quiz. The AI engine will analyze your score and adapt!
               </p>
            )}
            
            {nextRecommendedCourse && (
              <div className="mt-4">
                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-2">Suggested Next Course:</p>
                <div 
                  className="bg-[#020617]/50 border border-white/10 rounded-lg p-3 hover:bg-white/10 transition-colors cursor-pointer mb-3 flex items-center justify-between group"
                  onClick={() => navigate(`/courses/${nextRecommendedCourse.id}`)}
                >
                  <div className="truncate">
                    <p className="text-white font-medium text-sm truncate">{nextRecommendedCourse.title}</p>
                    <p className="text-xs text-primary-400">{nextRecommendedCourse.difficulty}</p>
                  </div>
                  <ArrowRight size={16} className="text-slate-500 group-hover:text-white transition-colors" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-xl font-bold text-white mb-4">Explore {recommendedLevel} Library</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {recommendedCoursesList.map(course => (
            <div key={course.id} className="glass-panel rounded-2xl overflow-hidden flex flex-col md:flex-row group cursor-pointer hover-glass" onClick={() => navigate(`/courses/${course.id}`)}>
              <div className="md:w-1/3 h-48 md:h-auto overflow-hidden relative">
                <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-white border border-white/10">
                  {course.difficulty}
                </div>
              </div>
              <div className="p-6 md:w-2/3 flex flex-col justify-center">
                <h3 className="text-lg font-bold text-white mb-2">{course.title}</h3>
                <p className="text-slate-400 text-sm mb-4 line-clamp-2">Learn the essentials and practical implementations for this topic.</p>
                <div className="flex items-center text-primary-400 text-sm font-medium">
                  Start Course <ArrowRight size={16} className="ml-2" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
