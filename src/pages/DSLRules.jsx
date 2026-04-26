import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Save, Code } from 'lucide-react';

export default function DSLRules() {
  const { rules, setRules } = useAppContext();
  const [dslInput, setDslInput] = useState('IF score < 50 THEN assign "Beginner"');
  const [parsed, setParsed] = useState(null);
  const [error, setError] = useState('');

  const parseDSL = () => {
    // Basic regex parser for IF [metric] [operator] [value] THEN [action] "[actionValue]"
    const match = dslInput.match(/IF\s+(\w+)\s+([<>=]+)\s+(\d+)\s+THEN\s+(\w+)\s+"([^"]+)"/i);
    
    if (match) {
      const ruleObj = {
        id: Date.now(),
        condition: {
          field: match[1],
          operator: match[2],
          value: Number(match[3])
        },
        action: {
          type: match[4],
          value: match[5]
        },
        raw: dslInput
      };
      setParsed(ruleObj);
      setError('');
    } else {
      setError('Invalid Syntax. Example: IF score < 50 THEN assign "Beginner"');
      setParsed(null);
    }
  };

  const saveRule = () => {
    if (parsed) {
      setRules([...rules, parsed]);
      setParsed(null);
      setDslInput('');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Adaptive Rule Engine (DSL)</h1>
        <p className="text-slate-400 mt-1">Configure business logic using simple domain-specific language.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-2xl">
          <h3 className="text-lg font-bold text-white mb-4">Rule Builder</h3>
          
          <div className="space-y-4">
            <div>
               <label className="block text-sm font-medium text-slate-300 mb-2">Rule Definition</label>
               <input 
                 type="text" 
                 className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white font-mono focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all placeholder:text-slate-600"
                 value={dslInput}
                 onChange={e => setDslInput(e.target.value)}
                 placeholder='IF score < 50 THEN assign "Beginner"'
               />
               {error && <p className="text-red-400 text-xs mt-2">{error}</p>}
            </div>

            <button 
              onClick={parseDSL}
              className="bg-white/10 hover:bg-white/20 border border-white/10 text-white font-medium py-2 px-4 rounded-lg transition-all flex items-center justify-center gap-2"
            >
              <Code size={16} /> Parse Rule
            </button>

            {parsed && (
              <div className="mt-6 bg-[#020617] border border-white/10 p-4 rounded-xl">
                 <h4 className="text-xs text-slate-500 uppercase font-semibold mb-2">Parsed JSON Representation</h4>
                 <pre className="text-xs text-blue-300 overflow-x-auto">
                    {JSON.stringify(parsed, null, 2)}
                 </pre>
                 <button 
                    onClick={saveRule}
                    className="mt-4 bg-primary-600 hover:bg-primary-500 text-white py-2 px-4 rounded-lg flex items-center gap-2 text-sm w-full justify-center transition-colors"
                 >
                    <Save size={16} /> Save Rule to Engine
                 </button>
              </div>
            )}
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl">
           <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">Active Rules <span className="bg-primary-500/20 text-primary-400 text-xs py-0.5 px-2 rounded-full">{rules.length}</span></h3>
           <div className="space-y-3">
             {rules.length === 0 ? (
               <div className="text-slate-500 text-sm">No rules active.</div>
             ) : (
               rules.map(rule => (
                 <div key={rule.id} className="p-4 rounded-xl border border-white/10 bg-white/5 flex flex-col gap-2">
                   <div className="font-mono text-sm text-green-300">{rule.raw}</div>
                   <div className="text-xs text-slate-400 flex gap-4">
                     <span>Metric: {rule.condition.field}</span>
                     <span>Condition: {rule.condition.operator} {rule.condition.value}</span>
                     <span>Action: {rule.action.type}({rule.action.value})</span>
                   </div>
                 </div>
               ))
             )}
           </div>
        </div>
      </div>
    </div>
  );
}
