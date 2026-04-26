import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { BookOpen, Users, Folder, Plus } from 'lucide-react';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { user, subjects, courses, registeredUsers, createSubject } = useAppContext();
  const [newSubjectName, setNewSubjectName] = useState('');
  
  // Strict Subject Isolation
  const visibleSubjects = user?.role === 'Staff' 
    ? subjects.filter(s => s.staff_username === user.name)
    : subjects;

  const students = registeredUsers ? registeredUsers.filter(u => u.role === 'Student' && u.name !== 'student') : [];

  const handleCreateSubject = async () => {
    if (!newSubjectName.trim()) {
      alert("Please enter a folder name.");
      return;
    }
    await createSubject({ name: newSubjectName.trim() });
    setNewSubjectName('');
  };

  const activeStaffSubject = subjects.find(s => s.staff_username === user.name);

  return (
    <div className="space-y-8 pb-10">
      <div>
        <h1 className="text-3xl font-bold text-white">Subject Dashboard</h1>
        <p className="text-slate-400 mt-1">Manage your dedicated subject folders and track class-wide engagement.</p>
      </div>

      {user?.role === 'Staff' && (
        <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 p-6 rounded-2xl flex flex-col lg:flex-row items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-4">
             <div className="bg-blue-500/20 p-3 rounded-xl hidden sm:block"><Folder size={28} className="text-blue-400" /></div>
             <div>
               <h2 className="text-xl font-bold text-white mb-1">Create New Folder</h2>
               <p className="text-slate-400 text-sm max-w-md">
                 Generate an isolated folder to deploy courses for a secondary subject or new semester class.
               </p>
             </div>
          </div>
          <div className="flex items-center gap-3 w-full lg:w-auto bg-[#020617]/50 border border-white/10 p-2 rounded-xl focus-within:border-blue-500/50 transition-colors">
            <input 
              type="text" 
              placeholder="e.g. Advanced Math 101"
              className="w-full lg:w-64 bg-transparent border-none text-white px-3 text-sm font-medium focus:outline-none placeholder:text-slate-500"
              value={newSubjectName}
              onChange={(e) => setNewSubjectName(e.target.value)} 
            />
            <button 
              onClick={handleCreateSubject}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shadow-lg"
            >
              <Plus size={16} />
              Build Folder
            </button>
          </div>
        </div>
      )}

      {(user?.role === 'Admin' || user?.role === 'Staff') && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-panel p-6 rounded-2xl flex items-center gap-6 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="w-16 h-16 bg-blue-500/20 rounded-xl flex items-center justify-center shrink-0">
                <Folder className="text-blue-400" size={32} />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-400 mb-1">Total Subjects</p>
                <div className="text-3xl font-bold text-white">{visibleSubjects.length}</div>
              </div>
            </div>
            <div className="glass-panel p-6 rounded-2xl flex items-center gap-6 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="w-16 h-16 bg-purple-500/20 rounded-xl flex items-center justify-center shrink-0">
                <Users className="text-purple-400" size={32} />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-400 mb-1">Total Enrolled Students</p>
                <div className="text-3xl font-bold text-white">{students.length}</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {visibleSubjects.map(subject => {
              const subjectCourses = courses.filter(c => c.subject_id === subject.id);
              return (
                <div 
                  key={subject.id} 
                  onClick={() => navigate(`/admin/courses/${subject.id}`)}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-200/10 cursor-pointer hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 group relative flex flex-col"
                >
                  <div className="h-32 bg-slate-100 relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-600 opacity-90"></div>
                    <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                       <h2 className="text-xl font-semibold text-white tracking-wide truncate max-w-[80%]">
                         {subject.name}
                       </h2>
                       <div className="bg-black/30 p-2 rounded-full backdrop-blur-sm">
                         <Folder className="text-white w-5 h-5" />
                       </div>
                    </div>
                  </div>

                  <div className="px-5 pt-8 pb-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-700 mb-4 h-5">
                        Instructor: {subject.staff_username}
                      </p>
                      
                      <div className="text-sm text-slate-500 font-medium mt-2">
                        {subjectCourses.length} Active Courses Inside
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-slate-100 bg-slate-50/50 p-4 flex justify-between items-center text-slate-500">
                    <span className="text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity text-indigo-600">Open Subject Courses →</span>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {visibleSubjects.length === 0 && (user?.role === 'Admin') && (
        <div className="text-center py-20 bg-slate-800/30 rounded-2xl border border-dashed border-slate-600">
          <p className="text-slate-400">No subjects currently active. Log in as a staff member to generate one.</p>
        </div>
      )}
    </div>
  );
}
