import React, { useState } from 'react';
import axios from 'axios';
import './output.css';

function App() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('skills');

  const parseResponse = (text) => {
    if (!text) return { cv: '', intelligence: '' };
    const intelligenceMarker = '[STRATEGIC CAREER INTELLIGENCE]';
    const parts = text.split(intelligenceMarker);

    return {
      cv: parts[0]?.replace('[PROFESSIONAL CV CONTENT]', '').trim(),
      intelligence: parts[1]?.trim() || ''
    };
  };

  const { cv, intelligence } = parseResponse(output);

  const handleProcess = async () => {
    if (!input.trim()) return alert("Please enter your details first!");
    setLoading(true);
    try {
      const res = await axios.post(`http://localhost:5000/generate/${activeTab}`, { input });
      setOutput(res.data.result);
    } catch (err) {
      setOutput("Error: Backend connection failed. Ensure Flask (app.py) is running on port 5000.");
    }
    setLoading(false);
  };

  const tabs = [
    { id: 'skills', label: 'Skills', icon: '⚡' },
    { id: 'objective', label: 'Objective', icon: '🎯' },
    { id: 'projects', label: 'Projects', icon: '💻' },
    { id: 'education', label: 'Education', icon: '🎓' },
    { id: 'awards', label: 'Awards', icon: '🏆' },
    { id: 'competencies', label: 'Soft Skills', icon: '🤝' },
    { id: 'languages', label: 'Languages', icon: '🌐' }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 font-sans selection:bg-violet-500/30">
      {/* Background Ambient Glow */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-violet-600/10 blur-[120px] -z-10"></div>
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-cyan-600/10 blur-[120px] -z-10"></div>

      {/* Navigation Header */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-black/60 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-tr from-violet-600 to-indigo-500 rounded-xl flex items-center justify-center text-white font-black shadow-lg shadow-violet-500/20">CV</div>
            <span className="text-xl font-bold tracking-tighter uppercase italic">CvArch<span className="text-violet-500">.ai</span></span>
          </div>

          <nav className="hidden lg:flex items-center gap-1 bg-white/5 p-1 rounded-2xl border border-white/5">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setOutput(''); }}
                className={`px-5 py-2.5 rounded-xl text-[11px] font-bold uppercase tracking-widest transition-all ${
                  activeTab === tab.id
                  ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/20'
                  : 'text-slate-500 hover:text-slate-200 hover:bg-white/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <div className="hidden sm:block">
            <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-[10px] font-mono text-emerald-500 uppercase font-bold">System Online</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10 space-y-8">

        {/* Input Node with Compact Corner Arrow */}
        <section className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-500/20 to-cyan-500/20 rounded-[2rem] blur opacity-30 group-hover:opacity-100 transition duration-1000"></div>
          <div className="relative bg-[#0d0d0d] border border-white/10 rounded-[2rem] overflow-hidden">
            <div className="px-8 py-4 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
              <span className="text-[10px] font-black tracking-[0.3em] text-violet-400 uppercase">Input Terminal // {activeTab}</span>
              <span className="text-[10px] text-slate-600 font-mono">CORE_V.2.0.4</span>
            </div>

            <div className="relative p-2">
              <textarea
                className="w-full bg-transparent p-6 h-48 text-lg outline-none resize-none placeholder:text-slate-800 pr-24 text-slate-300 leading-relaxed"
                placeholder={`Analyze and format your raw ${activeTab} data...`}
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />

              {/* Compact Arrow Button */}
              <button
                onClick={handleProcess}
                disabled={loading}
                className="absolute bottom-8 right-8 w-14 h-14 bg-violet-600 hover:bg-violet-500 disabled:bg-slate-800 text-white rounded-2xl flex items-center justify-center transition-all active:scale-90 shadow-2xl shadow-violet-600/40 group/btn"
              >
                {loading ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <svg
                    className="w-6 h-6 transform group-hover/btn:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Output Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Refined Content Panel */}
          <div className="bg-[#0f0f0f] border border-white/5 rounded-[2.5rem] p-8 flex flex-col shadow-2xl min-h-[450px]">
            <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-4">
              <h3 className="text-xs font-black uppercase tracking-widest text-violet-400">Professional Output</h3>
              {cv && (
                <button
                  onClick={() => {navigator.clipboard.writeText(cv); alert("Copied!")}}
                  className="px-4 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-[10px] font-bold text-slate-400 transition-all uppercase tracking-tighter"
                >
                  Copy to Clipboard
                </button>
              )}
            </div>

            <div className="flex-grow overflow-y-auto custom-scrollbar">
              {loading ? (
                <div className="space-y-4 animate-pulse pt-4">
                  <div className="h-3 bg-white/5 rounded w-3/4"></div>
                  <div className="h-3 bg-white/5 rounded w-full"></div>
                  <div className="h-3 bg-white/5 rounded w-5/6"></div>
                </div>
              ) : (
                <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed text-indigo-100/80">
                  {cv || "// System ready for data input..."}
                </pre>
              )}
            </div>
          </div>

          {/* Strategic Intelligence Panel */}
          <div className="bg-[#0f0f0f] border border-white/5 rounded-[2.5rem] p-8 flex flex-col shadow-2xl min-h-[450px]">
             <div className="flex items-center gap-3 mb-6 border-b border-white/5 pb-4">
               <div className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]"></div>
               <h3 className="text-xs font-black uppercase tracking-widest text-cyan-500">Market Intelligence</h3>
            </div>

            <div className="flex-grow overflow-y-auto custom-scrollbar">
              {loading ? (
                <div className="flex flex-col items-center justify-center h-full gap-4">
                   <div className="w-10 h-10 border-t-2 border-cyan-500 rounded-full animate-spin"></div>
                   <span className="text-[10px] font-mono text-cyan-500/50 uppercase tracking-[0.2em]">Analyzing Market Trends...</span>
                </div>
              ) : (
                <div className="text-sm leading-relaxed text-slate-500 italic">
                   {intelligence || "Career persona analysis and eligibility audits will be generated here."}
                </div>
              )}
            </div>
          </div>

        </div>
      </main>

      <footer className="py-12 text-center">
        <p className="text-[10px] font-bold text-slate-700 uppercase tracking-[0.5em]">
          Architect AI // 2026 // Distributed Career Intelligence
        </p>
      </footer>
    </div>
  );
}

export default App;