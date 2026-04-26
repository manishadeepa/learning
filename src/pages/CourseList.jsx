import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Play, Search, Filter } from 'lucide-react';

export default function CourseList() {
  const { courses } = useAppContext();
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const filteredCourses = courses.filter(c => {
    const matchesFilter = filter === 'All' || c.difficulty === filter;
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Course Library</h1>
          <p className="text-slate-400 mt-1">Explore and enroll in courses.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search courses..." 
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="bg-white/5 border border-white/10 py-2 pl-9 pr-4 rounded-lg text-sm text-white focus:outline-none focus:border-primary-500 w-full md:w-64"
            />
          </div>
          
          <select 
            value={filter}
            onChange={e => setFilter(e.target.value)}
            className="bg-white/5 border border-white/10 py-2 px-4 rounded-lg text-sm text-white focus:outline-none focus:border-primary-500 appearance-none pr-8"
          >
            <option value="All">All Levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map(course => (
          <div 
            key={course.id} 
            className="glass-panel overflow-hidden rounded-2xl group cursor-pointer hover-glass flex flex-col"
            onClick={() => navigate(`/courses/${course.id}`)}
          >
            <div className="h-48 relative overflow-hidden">
              <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                <span className={`px-2 py-1 rounded text-xs font-semibold backdrop-blur-md ${course.difficulty === 'Beginner' ? 'bg-green-500/20 text-green-300 border border-green-500/30' : 'bg-purple-500/20 text-purple-300 border border-purple-500/30'}`}>
                  {course.difficulty}
                </span>
              </div>
            </div>
            
            <div className="p-6 flex-1 flex flex-col">
              <h3 className="text-xl font-bold text-white mb-2">{course.title}</h3>
              <p className="text-slate-400 text-sm mb-6 flex-1">
                A comprehensive guide to master the concepts and practical application.
              </p>
              
              <button className="flex items-center justify-center gap-2 w-full bg-white/5 hover:bg-primary-600 border border-white/10 hover:border-primary-500 text-white py-2.5 rounded-lg transition-all text-sm font-medium">
                <Play size={16} /> Course Details
              </button>
            </div>
          </div>
        ))}
        {filteredCourses.length === 0 && (
          <div className="col-span-full py-12 text-center text-slate-400">
            No courses found matching your query.
          </div>
        )}
      </div>
    </div>
  );
}
