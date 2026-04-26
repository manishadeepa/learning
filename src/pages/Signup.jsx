import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { User, Lock, Shield, GraduationCap, ArrowRight, Mail, Building, Calendar, Users, Hash } from 'lucide-react';

export default function Signup() {
  // Common details
  const [role, setRole] = useState('Student');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  
  // Student-specific details
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('');
  const [year, setYear] = useState('');
  const [gender, setGender] = useState('');
  const [regno, setRegno] = useState('');

  const [error, setError] = useState('');
  const { signup } = useAppContext();
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    if (!name.trim() || !password.trim()) {
      setError('Please provide a username and password.');
      return;
    }
    
    let extraInfo = {};
    if (role === 'Student') {
       if (!email.trim() || !department.trim() || !year.trim() || !gender.trim() || !regno.trim()) {
         setError('Please fill in all the student registration fields.');
         return;
       }
       extraInfo = { email, department, year, gender, regno };
    }
    
    const result = await signup(name, password, role, extraInfo);
    if (result.success) {
      alert("Account created successfully! Please sign in.");
      navigate('/login');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="min-h-screen bg-surface flex py-12 items-center justify-center px-4 relative overflow-y-auto">
      {/* Background Decor */}
      <div className="fixed top-1/4 left-1/4 w-96 h-96 bg-primary-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />

      <div className={`max-w-md w-full glass-panel rounded-2xl p-8 relative z-10 transition-all duration-300 ${role === 'Student' ? 'mt-32' : 'mt-0'}`}>
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-tr from-primary-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-2xl mb-4">
            <GraduationCap className="text-white" size={32} />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">Create Account</h2>
          <p className="text-slate-400">Join the learning platform.</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-lg text-sm text-center mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Select Role</label>
            <div className="grid grid-cols-2 gap-4">
              <div 
                onClick={() => setRole('Student')}
                className={`flex flex-col items-center justify-center p-4 rounded-xl border cursor-pointer transition-all duration-200 ${role === 'Student' ? 'bg-primary-500/20 border-primary-500 text-primary-400' : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'}`}
              >
                <User className="mb-2" size={24} />
                <span className="font-medium">Student</span>
              </div>
              <div 
                onClick={() => setRole('Admin')}
                className={`flex flex-col items-center justify-center p-4 rounded-xl border cursor-pointer transition-all duration-200 ${role === 'Admin' ? 'bg-purple-500/20 border-purple-500 text-purple-400' : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'}`}
              >
                <Shield className="mb-2" size={24} />
                <span className="font-medium">Admin</span>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Username</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all placeholder:text-slate-500"
                placeholder="Choose a username"
                value={name}
                onChange={e => setName(e.target.value)}
              />
            </div>
          </div>

          {role === 'Student' && (
            <>
              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="email" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all placeholder:text-slate-500"
                    placeholder="student@example.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                  />
                </div>
              </div>

              {/* Reg No & Year row */}
              <div className="grid grid-cols-2 gap-4">
                 <div>
                   <label className="block text-sm font-medium text-slate-300 mb-2">Reg No.</label>
                   <div className="relative">
                     <Hash className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                     <input 
                       type="text" 
                       className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all placeholder:text-slate-500"
                       placeholder="e.g. 21BCE0001"
                       value={regno}
                       onChange={e => setRegno(e.target.value)}
                     />
                   </div>
                 </div>
                 <div>
                   <label className="block text-sm font-medium text-slate-300 mb-2">Year</label>
                   <div className="relative">
                     <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                     <select 
                       className="w-full bg-[#020617] border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all appearance-none"
                       value={year}
                       onChange={e => setYear(e.target.value)}
                     >
                       <option value="">Select Year</option>
                       <option value="1">1st Year</option>
                       <option value="2">2nd Year</option>
                       <option value="3">3rd Year</option>
                       <option value="4">4th Year</option>
                     </select>
                   </div>
                 </div>
              </div>

              {/* Department & Gender row */}
              <div className="grid grid-cols-2 gap-4">
                 <div>
                   <label className="block text-sm font-medium text-slate-300 mb-2">Department</label>
                   <div className="relative">
                     <Building className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                     <select 
                       className="w-full bg-[#020617] border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all appearance-none"
                       value={department}
                       onChange={e => setDepartment(e.target.value)}
                     >
                       <option value="">Department</option>
                       <option value="CS">Computer Science</option>
                       <option value="IT">IT</option>
                       <option value="ECE">ECE</option>
                       <option value="MECH">Mechanical</option>
                     </select>
                   </div>
                 </div>
                 <div>
                   <label className="block text-sm font-medium text-slate-300 mb-2">Gender</label>
                   <div className="relative">
                     <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                     <select 
                       className="w-full bg-[#020617] border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all appearance-none"
                       value={gender}
                       onChange={e => setGender(e.target.value)}
                     >
                       <option value="">Gender</option>
                       <option value="Male">Male</option>
                       <option value="Female">Female</option>
                       <option value="Other">Other</option>
                     </select>
                   </div>
                 </div>
              </div>
            </>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="password" 
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all placeholder:text-slate-500"
                placeholder="Choose a password"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-gradient-to-r from-primary-600 to-indigo-600 hover:from-primary-500 hover:to-indigo-500 text-white font-medium py-3 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 group mt-4"
          >
            Register Profile
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <p className="text-center text-sm text-slate-400 mt-6">
          Already have an account? <Link to="/login" className="text-primary-400 font-medium hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
