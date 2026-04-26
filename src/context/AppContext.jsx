import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [registeredUsers, setRegisteredUsers] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [courses, setCourses] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [eventLogs, setEventLogs] = useState([]);
  const [courseCache, setCourseCache] = useState({});
  const [rules, setRules] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_URL = 'http://localhost:3000/api';

  useEffect(() => {
    const initializeData = async () => {
      try {
        const [usersRes, subjectsRes, coursesRes, attemptsRes] = await Promise.all([
          fetch(`${API_URL}/users`),
          fetch(`${API_URL}/subjects`),
          fetch(`${API_URL}/courses`),
          fetch(`${API_URL}/attempts`)
        ]);

        if (usersRes.ok) setRegisteredUsers(await usersRes.json());
        if (subjectsRes.ok) setSubjects(await subjectsRes.json());
        if (coursesRes.ok) setCourses(await coursesRes.json());
        if (attemptsRes.ok) setAttempts(await attemptsRes.json());
      } catch (err) {
        console.error("Failed to fetch from backend:", err);
      } finally {
        setLoading(false);
      }
    };
    initializeData();
  }, [user]); // Re-fetch on login state change helps refresh newly logged in staff scope

  const signup = async (name, password, role, extraInfo = {}) => {
    try {
      const res = await fetch(`${API_URL}/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, password, role, ...extraInfo })
      });
      const data = await res.json();
      if (data.success) {
        setRegisteredUsers(prev => [...prev, { name, role, ...extraInfo }]);
        logEvent('SIGNUP', { role, name });
      }
      return data;
    } catch (err) {
      return { success: false, message: 'Server error during signup' };
    }
  };

  const login = async (name, password) => {
    try {
      const res = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, password })
      });
      const data = await res.json();
      if (data.success) {
        setUser({ role: data.user.role, name: data.user.name });
        logEvent('LOGIN', { role: data.user.role, name: data.user.name });
        return { success: true, role: data.user.role };
      }
      return data;
    } catch (err) {
      return { success: false, message: 'Server error during login' };
    }
  };

  const logout = () => {
    setUser(null);
    setCourseCache({});
  };

  const logEvent = (type, payload) => {
    setEventLogs(prev => [{ id: Date.now(), type, timestamp: new Date().toISOString(), payload }, ...prev]);
  };

  const recordAttempt = async (courseId, score) => {
    const userName = user ? user.name : 'Unknown';
    try {
      const res = await fetch(`${API_URL}/attempts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId, userName, score })
      });
      if (res.ok) {
        setAttempts(prev => [...prev, { courseId, score, date: new Date().toISOString(), userName }]);
        logEvent('QUIZ_ATTEMPTED', { courseId, score, userName });
      }
    } catch (err) {
      console.error("Attempt logging failed", err);
    }
  };

  const createSubject = async (subjectData) => {
    try {
      const id = Date.now().toString();
      const res = await fetch(`${API_URL}/subjects`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, name: subjectData.name, staff_username: user.name })
      });
      if (res.ok) {
        setSubjects(prev => [...prev, { id, name: subjectData.name, staff_username: user.name }]);
        logEvent('SUBJECT_CREATED', { title: subjectData.name });
      }
    } catch (err) {
      console.error("Failed to create subject", err);
    }
  }

  const addCourse = async (newCourse, subjectId) => {
    try {
      const id = Date.now().toString();
      const res = await fetch(`${API_URL}/courses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...newCourse, subject_id: subjectId })
      });
      if (res.ok) {
        setCourses(prev => [...prev, { id, ...newCourse, subject_id: subjectId }]);
        logEvent('COURSE_CREATED', { title: newCourse.title });
      }
    } catch (err) {
      console.error("Failed to default course creation", err);
    }
  };

  const deleteCourse = async (id) => {
    try {
      const res = await fetch(`${API_URL}/courses/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setCourses(prev => prev.filter(c => c.id !== id));
        logEvent('COURSE_DELETED', { id });
      }
    } catch (err) {
      console.error("Failed to delete", err);
    }
  };

  const markCourseCached = (courseId) => {
    setCourseCache(prev => ({ ...prev, [courseId]: true }));
  };

  if (loading) return <div className="h-screen bg-[#0f172a] flex items-center justify-center text-white">Loading App DB...</div>;

  return (
    <AppContext.Provider value={{
      user, 
      registeredUsers,
      login, 
      logout,
      signup,
      subjects,     // Newly exported Subjects table
      createSubject, // Create Subject dispatcher
      courses,
      addCourse,
      deleteCourse,
      eventLogs,
      logEvent,
      courseCache,
      markCourseCached,
      attempts,
      recordAttempt,
      rules,
      setRules
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
