import React from 'react';
import { useAppContext } from '../context/AppContext';

export default function EventLogs() {
  const { eventLogs } = useAppContext();

  return (
    <div className="space-y-6 flex flex-col h-[calc(100vh-6rem)]">
      <div>
        <h1 className="text-3xl font-bold text-white">Event Log (EDA Store)</h1>
        <p className="text-slate-400 mt-1">Real-time simulation of event-driven architecture payloads.</p>
      </div>

      <div className="glass-panel flex-1 rounded-2xl overflow-hidden p-0 flex flex-col">
        <div className="p-4 border-b border-white/10 bg-white/5 flex gap-4 text-xs font-semibold text-slate-400 uppercase">
          <div className="w-48">Timestamp</div>
          <div className="w-32">Event Type</div>
          <div className="flex-1">Payload</div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {eventLogs.length === 0 ? (
            <div className="text-center py-20 text-slate-500">No events dispatched yet. Try logging in or taking a quiz.</div>
          ) : (
            eventLogs.map((log) => (
              <div key={log.id} className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/5 font-mono text-sm">
                <div className="w-48 text-slate-500 select-none text-xs">
                  {new Date(log.timestamp).toLocaleString()}
                </div>
                <div className="w-32">
                  <span className={`px-2 py-0.5 rounded text-xs px-2 py-1 bg-opacity-20 border ${log.type === 'LOGIN' ? 'text-green-400 bg-green-500/10 border-green-500/20' : 'text-blue-400 bg-blue-500/10 border-blue-500/20'}`}>
                    {log.type}
                  </span>
                </div>
                <div className="flex-1 text-slate-300 break-all">
                  {JSON.stringify(log.payload)}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
