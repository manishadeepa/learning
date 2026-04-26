import React from 'react';

const MODULES = [
  { id: 1, name: "Auth", status: "Complete", progress: 100 },
  { id: 2, name: "Courses", status: "Complete", progress: 100 },
  { id: 3, name: "Quiz Engine", status: "Complete", progress: 100 },
  { id: 4, name: "Analytics", status: "Complete", progress: 100 },
  { id: 5, name: "DSL Engine", status: "Complete", progress: 100 },
  { id: 6, name: "Event Logs", status: "Complete", progress: 100 },
];

export default function ProjectManagement() {
  const totalProgress = Math.round(MODULES.reduce((acc, m) => acc + m.progress, 0) / MODULES.length);
  
  // EVA Mock Data
  const plannedValue = 100;
  const earnedValue = totalProgress; 

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Project View</h1>
        <p className="text-slate-400 mt-1">WBS & EVA Overviews.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-2xl">
          <h3 className="text-lg font-bold text-white mb-6">WBS (Work Breakdown Structure)</h3>
          <div className="space-y-4">
            {MODULES.map(module => (
              <div key={module.id} className="flex flex-col gap-1">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-slate-300">{module.name}</span>
                  <span className="text-xs text-slate-500">{module.progress}%</span>
                </div>
                <div className="w-full bg-white/5 h-1.5 rounded-full">
                  <div className={`h-1.5 rounded-full ${module.progress === 100 ? 'bg-green-500' : 'bg-primary-500'}`} style={{ width: `${module.progress}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl">
          <h3 className="text-lg font-bold text-white mb-6">EVA (Earned Value Analysis)</h3>
          
          <div className="space-y-8">
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center text-sm font-medium">
                <span className="text-slate-400">Planned Feature Completion</span>
                <span className="text-white">{plannedValue}%</span>
              </div>
              <div className="w-full bg-white/5 h-3 rounded-full overflow-hidden">
                <div className="h-3 bg-slate-600 rounded-full w-full"></div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center text-sm font-medium">
                <span className="text-primary-400">Actual Delivered (Earned Value)</span>
                <span className="text-primary-400 font-bold">{earnedValue}%</span>
              </div>
              <div className="w-full bg-white/5 h-3 rounded-full overflow-hidden">
                <div className="h-3 bg-primary-500 rounded-full" style={{ width: `${earnedValue}%` }}></div>
              </div>
              <p className="text-xs text-slate-500 text-right">Schedule Performance Index (SPI): {(earnedValue / plannedValue).toFixed(2)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
