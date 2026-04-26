import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Play, CheckCircle, AlertTriangle, Zap, Check, ExternalLink } from 'lucide-react';

export default function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { courses, courseCache, markCourseCached, recordAttempt } = useAppContext();
  
  const course = courses.find(c => c.id === id);
  const isCached = courseCache[id];

  const [loading, setLoading] = useState(!isCached);
  const [activeTab, setActiveTab] = useState('video'); // video, notes, document, quiz
  
  // Quiz State
  const [answers, setAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [score, setScore] = useState(null);

  useEffect(() => {
    if (!isCached && course) {
      const timer = setTimeout(() => {
        setLoading(false);
        markCourseCached(id);
      }, 1500); // Simulate network load
      return () => clearTimeout(timer);
    }
  }, [id, isCached, course]);

  if (!course) return <div className="text-white text-center py-20 flex flex-col items-center gap-4">
    <AlertTriangle size={48} className="text-yellow-500"/>
    <h2>Course not found.</h2>
  </div>;

  const activeQuiz = course.quiz || [];

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-32 h-full">
        <div className="w-16 h-16 border-4 border-primary-500/20 border-t-primary-500 rounded-full animate-spin mb-4" />
        <h2 className="text-xl font-bold text-white mb-2">Loading Course Data...</h2>
        <p className="text-slate-400">Simulating first-time fetch. Subsequent loads will be cached.</p>
      </div>
    );
  }

  const handleQuizSubmit = () => {
    if (activeQuiz.length === 0) return;
    let correct = 0;
    activeQuiz.forEach((q, i) => {
      if (answers[i] === q.answer) correct++;
    });
    const finalScore = (correct / activeQuiz.length) * 100;
    setScore(Math.round(finalScore));
    setQuizSubmitted(true);
    recordAttempt(id, finalScore);
  };

  const tabsArray = ['video', 'notes'];
  if (course.documentUrl) tabsArray.push('document');
  tabsArray.push('quiz');

  return (
    <div className="space-y-6">
      <div className="mb-4">
        <button onClick={() => navigate('/courses')} className="text-primary-400 hover:text-white transition-colors text-sm font-medium mb-4 flex items-center">
          ← Back to Courses
        </button>
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-white">{course.title}</h1>
          {isCached && (
            <span className="flex items-center text-xs font-bold text-yellow-400 bg-yellow-400/10 border border-yellow-400/20 px-3 py-1.5 rounded-full shadow-[0_0_15px_rgba(250,204,21,0.1)]">
              <Zap size={14} className="mr-1" /> Loaded from Cache
            </span>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/10 gap-8">
        {tabsArray.map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-3 text-sm font-medium transition-all relative ${activeTab === tab ? 'text-primary-400' : 'text-slate-400 hover:text-white'}`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
            {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />}
          </button>
        ))}
      </div>

      <div className="glass-panel rounded-2xl p-6 min-h-[400px]">
        {activeTab === 'video' && (
          <div className="flex flex-col h-full rounded-xl overflow-hidden shadow-2xl relative">
             <div className="relative w-full aspect-video bg-black flex items-center justify-center">
                 <iframe 
                   className="w-full h-full"
                   src={`${course.videoUrl}?autoplay=0`} 
                   title={course.title}
                   frameBorder="0" 
                   allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                   allowFullScreen
                 ></iframe>
             </div>
          </div>
        )}

        {activeTab === 'notes' && (
          <div className="prose prose-invert max-w-none">
            <h2 className="text-xl font-bold text-white mb-4">Course Details & Strategy</h2>
            <p className="text-slate-300 leading-relaxed mb-4">
              This module covers the core concepts in detail. Make sure you understand the foundational rules before attempting the quiz. In our adaptive framework, your performance directly dictates your next recommended learning module.
            </p>
          </div>
        )}

        {activeTab === 'document' && course.documentUrl && (
          <div className="flex flex-col h-[600px] w-full rounded-xl overflow-hidden shadow-2xl relative border border-white/10">
             <div className="bg-[#020617] p-4 flex justify-between items-center border-b border-white/10">
                <span className="text-slate-300 text-sm font-bold flex items-center gap-2">Course Document Viewer</span>
                <a href={course.documentUrl} target="_blank" rel="noreferrer" className="text-primary-400 hover:text-primary-300 text-sm font-medium flex items-center gap-1">
                  Open in new tab <ExternalLink size={14}/>
                </a>
             </div>
             <iframe 
               src={course.documentUrl} 
               className="w-full flex-1 bg-white"
               title="Course Document"
             ></iframe>
          </div>
        )}

        {activeTab === 'quiz' && (
          <div className="space-y-6">
            {activeQuiz.length === 0 ? (
               <div className="py-12 text-center text-slate-500">No quiz available for this course yet.</div>
            ) : !quizSubmitted ? (
              <div className="space-y-8">
                {activeQuiz.map((q, idx) => (
                  <div key={idx} className="bg-white/5 p-6 rounded-xl border border-white/5">
                    <h3 className="text-lg font-medium text-white mb-4">{idx + 1}. {q.question}</h3>
                    <div className="space-y-2">
                      {q.options.map((opt, oIdx) => (
                        <label key={oIdx} className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${answers[idx] === oIdx ? 'bg-primary-500/20 border-primary-500' : 'bg-transparent border-white/10 hover:border-white/30'}`}>
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${answers[idx] === oIdx ? 'border-primary-500' : 'border-slate-500'}`}>
                            {answers[idx] === oIdx && <div className="w-2 h-2 rounded-full bg-primary-500" />}
                          </div>
                          <input type="radio" className="hidden" name={`q${idx}`} onChange={() => setAnswers({...answers, [idx]: oIdx})} />
                          <span className="text-slate-300">{opt}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
                <button 
                  onClick={handleQuizSubmit}
                  disabled={Object.keys(answers).length < activeQuiz.length}
                  className="bg-primary-600 disabled:opacity-50 hover:bg-primary-500 text-white py-3 px-6 rounded-xl transition-all font-medium"
                >
                  Submit Quiz
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12">
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-green-500 to-emerald-400 flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.3)] mb-6">
                  <span className="text-3xl font-bold text-white">{score}%</span>
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Quiz Completed!</h2>
                
                <div className="mt-8 bg-white/5 border border-white/10 p-6 rounded-xl text-center max-w-md w-full">
                   <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-2">Adaptive AI Engine</h3>
                   {score < 50 ? (
                      <p className="text-yellow-400 font-medium">Recommended: Please review BEGINNER materials.</p>
                   ) : (
                      <p className="text-primary-400 font-medium">Excellent: ADVANCED Course Unlocked!</p>
                   )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
