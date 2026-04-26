import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Plus, Trash2, Save, Image, Video, FileText, ArrowLeft } from 'lucide-react';

export default function CourseManager() {
  const { subjectId } = useParams();
  const navigate = useNavigate();
  const { courses, addCourse, deleteCourse, subjects } = useAppContext();
  
  const currentSubject = subjects.find(s => s.id === subjectId);
  const subjectCourses = courses.filter(c => c.subject_id === subjectId);

  // Basic Course State
  const [title, setTitle] = useState('');
  const [difficulty, setDifficulty] = useState('Beginner');
  const [thumbnail, setThumbnail] = useState('https://images.unsplash.com/photo-1516116216624-53e697fedbea?q=80&w=400&auto=format&fit=crop');
  const [videoUrl, setVideoUrl] = useState('https://www.youtube.com/embed/w7ejDZ8SWv8');
  const [documentUrl, setDocumentUrl] = useState('');
  
  // Quiz Builder State
  const [quiz, setQuiz] = useState([]);
  const [qText, setQText] = useState('');
  const [options, setOptions] = useState(['', '', '']);
  const [correctIndex, setCorrectIndex] = useState(0);

  const handleAddQuestion = () => {
    if (!qText.trim() || options.some(o => !o.trim())) {
      alert('Please fill out the question and all options.');
      return;
    }
    setQuiz([...quiz, {
      question: qText,
      options: [...options],
      answer: correctIndex
    }]);
    
    // Reset Q form
    setQText('');
    setOptions(['', '', '']);
    setCorrectIndex(0);
  };

  const handleSaveCourse = () => {
    if (!title.trim() || quiz.length === 0) {
      alert('You must provide a course title and at least 1 quiz question.');
      return;
    }

    // Attach subjectId to the course creation
    addCourse({ title, difficulty, thumbnail, videoUrl, documentUrl, quiz }, subjectId);
    
    // Reset whole form
    setTitle('');
    setDocumentUrl('');
    setQuiz([]);
  };

  const updateOption = (idx, val) => {
    const newOptions = [...options];
    newOptions[idx] = val;
    setOptions(newOptions);
  };

  if (!currentSubject) {
    return <div className="text-white">Subject not found or access denied.</div>;
  }

  return (
    <div className="space-y-6">
      <button onClick={() => navigate('/admin')} className="text-slate-400 hover:text-white flex items-center gap-2 mb-2 transition-colors">
        <ArrowLeft size={16} /> Back to Dashboard
      </button>

      <div>
        <h1 className="text-3xl font-bold text-white">Managing "{currentSubject.name}"</h1>
        <p className="text-slate-400 mt-1">Add courses exclusively into this subject folder.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Column: Form Builder */}
        <div className="space-y-6">
           <div className="glass-panel p-6 rounded-2xl">
             <h3 className="text-lg font-bold text-white mb-4">1. Basic Details & Materials</h3>
             <div className="space-y-4">
               <div>
                  <label className="block text-sm text-slate-300 mb-1">Course Title</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-white text-sm focus:border-primary-500 outline-none" value={title} onChange={e => setTitle(e.target.value)} />
               </div>
               <div>
                  <label className="block text-sm text-slate-300 mb-1">Level Strategy</label>
                  <select className="w-full bg-[#020617] border border-white/10 rounded-lg p-2.5 text-white text-sm focus:border-primary-500 outline-none" value={difficulty} onChange={e => setDifficulty(e.target.value)}>
                    <option value="Beginner">Beginner</option>
                    <option value="Advanced">Advanced</option>
                  </select>
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-slate-300 mb-1 flex items-center gap-1"><Image size={14}/> Thumbnail URL</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-white text-sm focus:border-primary-500 outline-none" value={thumbnail} onChange={e => setThumbnail(e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-300 mb-1 flex items-center gap-1"><Video size={14}/> YouTube Embed URL</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-white text-sm focus:border-primary-500 outline-none" value={videoUrl} onChange={e => setVideoUrl(e.target.value)} />
                  </div>
               </div>
               <div>
                 <label className="block text-sm text-slate-300 mb-1 flex items-center gap-1"><FileText size={14}/> PDF / PPT Presentation URL (Optional)</label>
                 <input placeholder="e.g. https://www.example.com/slides.pdf" type="text" className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-white text-sm focus:border-primary-500 outline-none" value={documentUrl} onChange={e => setDocumentUrl(e.target.value)} />
               </div>
             </div>
           </div>

           <div className="glass-panel p-6 rounded-2xl">
             <h3 className="text-lg font-bold text-white mb-4">2. Quiz Builder</h3>
             
             {quiz.length > 0 && (
               <div className="mb-6 space-y-3">
                 <p className="text-sm text-slate-400">Attached Questions ({quiz.length})</p>
                 {quiz.map((q, i) => (
                   <div key={i} className="bg-white/5 border border-white/10 rounded p-3 text-sm text-slate-300 flex justify-between">
                     <span>{i+1}. {q.question}</span>
                     <button onClick={() => setQuiz(quiz.filter((_, idx) => idx !== i))} className="text-red-400 hover:text-red-300"><Trash2 size={16}/></button>
                   </div>
                 ))}
               </div>
             )}

             <div className="border border-white/10 p-4 rounded-xl space-y-4">
               <div>
                  <label className="block text-sm text-slate-300 mb-1 text-xs uppercase tracking-wider font-semibold">New Question</label>
                  <input type="text" placeholder="e.g. What is JSX?" className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-white text-sm focus:border-primary-500 outline-none mb-3" value={qText} onChange={e => setQText(e.target.value)} />
                  
                  <div className="space-y-2">
                    {options.map((opt, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <input type="radio" className="accent-primary-500" name="correct" checked={correctIndex === i} onChange={() => setCorrectIndex(i)} />
                        <input type="text" placeholder={`Option ${i+1}`} className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-white text-sm outline-none focus:border-primary-500" value={opt} onChange={e => updateOption(i, e.target.value)} />
                      </div>
                    ))}
                  </div>
               </div>
               
               <button onClick={handleAddQuestion} className="bg-white/10 hover:bg-white/20 text-white text-sm font-medium py-2 px-4 rounded-lg w-full transition-colors flex justify-center items-center gap-1">
                 <Plus size={16} /> Add Question to Course Array
               </button>
             </div>
           </div>
           
           <button onClick={handleSaveCourse} className="w-full bg-gradient-to-r from-primary-600 to-indigo-600 hover:from-primary-500 hover:to-indigo-500 text-white font-bold py-3 px-4 rounded-xl shadow-lg transition-transform hover:scale-[1.02] flex justify-center items-center gap-2">
              <Save size={20} /> Publish Full Course
           </button>
        </div>

        {/* Right Column: Existing Courses */}
        <div className="glass-panel p-6 rounded-2xl h-fit">
           <h3 className="text-lg font-bold text-white mb-4">Courses in {currentSubject.name}</h3>
           <div className="space-y-4">
             {subjectCourses.map(c => (
               <div key={c.id} className="flex gap-4 border border-white/10 rounded-xl p-3 bg-[#020617]/50 group">
                  <div className="w-20 h-14 bg-white/5 rounded-lg overflow-hidden shrink-0">
                    <img src={c.thumbnail} className="w-full h-full object-cover" alt="thumb" />
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <h4 className="text-sm font-bold text-white truncate">{c.title}</h4>
                    <div className="text-xs text-slate-400 flex gap-4 mt-1 list-none p-0 m-0">
                      <span>{c.difficulty}</span>
                      <span>•</span>
                      <span>{c.quiz?.length || 0} Questions</span>
                      {c.documentUrl && <span>• Has Document</span>}
                    </div>
                  </div>
                  <div className="flex flex-col items-center gap-2 self-center shrink-0">
                    <button 
                      onClick={() => navigate(`/admin/course-details/${c.id}`)} 
                      className="bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/40 hover:text-white text-xs px-3 py-1.5 rounded-lg transition-colors border border-indigo-500/30 font-medium"
                    >
                      View Students
                    </button>
                    <button onClick={() => deleteCourse(c.id)} className="text-slate-500 hover:text-red-400 transition-colors p-1">
                      <Trash2 size={16} />
                    </button>
                  </div>
               </div>
             ))}
             {subjectCourses.length === 0 && <p className="text-slate-500 text-sm text-center py-4">No content exists in this subject yet.</p>}
           </div>
        </div>

      </div>
    </div>
  );
}
