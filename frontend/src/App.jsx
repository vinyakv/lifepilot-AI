import { useState, useEffect, useMemo } from 'react';
import { LayoutDashboard, FileText, Upload, Brain, X, Sparkles, FileSearch, Send, IndianRupee, CalendarDays, Flame, Mic, Plus, Trash2, Wallet, HeartPulse, Target, FolderLock, ShieldCheck, BookOpen, TrendingUp, Search, Download, Wand2, Timer, Command } from 'lucide-react';
import './App.css';
const API = "http://127.0.0.1:8000";
function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [activeTab, setActiveTab] = useState('Overview');
  const [selectedFile, setSelectedFile] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [totalSaved, setTotalSaved] = useState(1240);
  const [totalDocs, setTotalDocs] = useState(3);
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Review rent agreement', done: false, time: '10:00 AM', tag: 'Legal', priority: 'High' },
    { id: 2, text: 'Submit invoice to client', done: false, time: '12:00 PM', tag: 'Finance', priority: 'High' },
    { id: 3, text: 'Study 1 chapter - DBMS', done: true, time: '4:00 PM', tag: 'Study', priority: 'Medium' },
  ]);
  const [newTask, setNewTask] = useState('');
  const [water, setWater] = useState(3);
  const [mood, setMood] = useState('😊');
  const [streak, setStreak] = useState(5);
  const [focusMin, setFocusMin] = useState(25);
  const [focusSec, setFocusSec] = useState(0);
  const [focusRunning, setFocusRunning] = useState(false);
  const [focusMode, setFocusMode] = useState('Deep Work');
  const [question, setQuestion] = useState('');
  const [chat, setChat] = useState([]);
  const [draftType, setDraftType] = useState('leave_letter');
  const [draftDetails, setDraftDetails] = useState('');
  const [draftResult, setDraftResult] = useState('');
  const [listening, setListening] = useState(false);
  const [income, setIncome] = useState(45000);
  const [expenses, setExpenses] = useState([
    { id: 1, label: 'Rent', amt: 12000, cat: 'Housing' },
    { id: 2, label: 'Food', amt: 4500, cat: 'Food' },
    { id: 3, label: 'Internet', amt: 999, cat: 'Bills' },
  ]);
  const [newExp, setNewExp] = useState({ label: '', amt: '' });
  const [habits, setHabits] = useState([
    { id: 1, name: 'Gym / Walk', done: true, streak: 5 },
    { id: 2, name: 'Read 20 min', done: false, streak: 3 },
    { id: 3, name: 'No Sugar', done: false, streak: 2 },
    { id: 4, name: 'Meditation', done: true, streak: 7 },
  ]);
  const [goals, setGoals] = useState([
    { id: 1, title: 'Save Rs 50,000 for Laptop', progress: 62 },
    { id: 2, title: 'Learn Python - Complete Course', progress: 38 },
    { id: 3, title: 'Lose 5kg', progress: 25 },
  ]);
  const [notes, setNotes] = useState('Call landlord about deposit\nRenew bike insurance on 28th\nMom birthday - 5th Dec');
  const [sleep, setSleep] = useState(7);
  const [budgetAlert, setBudgetAlert] = useState('');
  const [showCmd, setShowCmd] = useState(false);
  const [cmdQuery, setCmdQuery] = useState('');
  const [showNotif, setShowNotif] = useState(false);
  const [aiPlan, setAiPlan] = useState('');
  const [events, setEvents] = useState([
    { id: 1, day: 'Mon', title: 'Team Meeting', time: '10 AM' },
    { id: 2, day: 'Wed', title: 'Pay Rent', time: '12 PM' },
    { id: 3, day: 'Fri', title: 'Gym + Review', time: '6 PM' },
    { id: 4, day: 'Sun', title: 'Weekly Review', time: '8 PM' },
  ]);
  const [newEvent, setNewEvent] = useState({ day: 'Mon', title: '' });
  const [searchText, setSearchText] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const loadDemoData = () => {
    setTasks([
      { id: 1, text: 'Review rent agreement - DONE', done: true, time: '10:00 AM', tag: 'Legal', priority: 'High' },
      { id: 2, text: 'Submit invoice to client', done: true, time: '12:00 PM', tag: 'Finance', priority: 'High' },
      { id: 3, text: 'Study 1 chapter - DBMS', done: true, time: '4:00 PM', tag: 'Study', priority: 'Medium' },
    ]);
    setHabits([
      { id: 1, name: 'Gym / Walk', done: true, streak: 5 },
      { id: 2, name: 'Read 20 min', done: true, streak: 3 },
      { id: 3, name: 'No Sugar', done: true, streak: 2 },
      { id: 4, name: 'Meditation', done: true, streak: 7 },
    ]);
    setTotalSaved(12480); setTotalDocs(12); setStreak(12);
    alert('Demo Data Loaded!');
  };
  const speakText = (text) => {
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-IN'; utter.rate = 1;
      utter.onend = () => setIsSpeaking(false);
      setIsSpeaking(true); window.speechSynthesis.speak(utter);
    } catch {}
  };
  const exportReportPrint = () => { window.print(); };
  const menu = [
    { name: 'Overview', icon: LayoutDashboard },
    { name: 'Daily Life', icon: CalendarDays },
    { name: 'Finance', icon: Wallet },
    { name: 'Habits & Health', icon: HeartPulse },
    { name: 'Planner & Goals', icon: Target },
    { name: 'Invoices', icon: FileText },
    { name: 'Documents', icon: FileSearch },
    { name: 'Vault', icon: FolderLock },
    { name: 'AI Assistant', icon: Brain },
  ];
  const weekData = [
    { day: 'Mon', tasks: 5, spend: 800 },
    { day: 'Tue', tasks: 7, spend: 1200 },
    { day: 'Wed', tasks: 4, spend: 400 },
    { day: 'Thu', tasks: 8, spend: 900 },
    { day: 'Fri', tasks: 6, spend: 1500 },
    { day: 'Sat', tasks: 3, spend: 600 },
    { day: 'Sun', tasks: 9, spend: 300 },
  ];
  const notifications = [
    { id: 1, icon: '⚠️', text: 'Rent agreement review pending', time: '2h ago' },
    { id: 2, icon: '💰', text: 'You saved Rs 1,240 with AI', time: '5h ago' },
    { id: 3, icon: '🔥', text: '5 day streak! Keep it up', time: '1d ago' },
    { id: 4, icon: '📅', text: 'Bike insurance expires in 5 days', time: '1d ago' },
  ];
  useEffect(() => {
    const move = (e) => {
      const x = e.clientX || (e.touches && e.touches[0]?.clientX) || window.innerWidth / 2;
      const y = e.clientY || (e.touches && e.touches[0]?.clientY) || window.innerHeight / 2;
      document.documentElement.style.setProperty('--mx', `${(x / window.innerWidth - 0.5) * 30}px`);
      document.documentElement.style.setProperty('--my', `${(y / window.innerHeight - 0.5) * 30}px`);
      document.documentElement.style.setProperty('--mxp', `${(x / window.innerWidth) * 100}%`);
      document.documentElement.style.setProperty('--myp', `${(y / window.innerHeight) * 100}%`);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('touchmove', move, { passive: true });
    return () => { window.removeEventListener('mousemove', move); window.removeEventListener('touchmove', move); };
  }, []);
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setShowCmd(true); }
      if (e.key === 'Escape') { setShowCmd(false); setShowNotif(false); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  useEffect(() => {
    let t;
    if (focusRunning) {
      t = setInterval(() => {
        if (focusSec === 0) {
          if (focusMin === 0) { setFocusRunning(false); alert('Focus done!'); return; }
          setFocusMin(m => m - 1); setFocusSec(59);
        } else setFocusSec(s => s - 1);
      }, 1000);
    }
    return () => clearInterval(t);
  }, [focusRunning, focusMin, focusSec]);
  const doneTasks = tasks.filter(t => t.done).length;
  const totalExp = expenses.reduce((a, b) => a + Number(b.amt), 0);
  const balance = income - totalExp;
  const doneHabits = habits.filter(h => h.done).length;
  const lifeScore = Math.min(100, Math.round((doneTasks / Math.max(1, tasks.length)) * 35 + (doneHabits / 4) * 25 + water * 3 + streak * 2 + (balance > 0 ? 10 : 0)));
  const filteredMenu = useMemo(() => menu.filter(m => m.name.toLowerCase().includes(cmdQuery.toLowerCase())), [cmdQuery]);
  function addTask() {
    if (!newTask.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: newTask, done: false, time: 'Today', tag: 'Life', priority: 'Medium' }]);
    setNewTask('');
  }
  function toggleTask(id) { setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t)); }
  function addExpense() {
    if (!newExp.label || !newExp.amt) return;
    const amt = Number(newExp.amt);
    if (totalExp + amt > income * 0.8) setBudgetAlert('You crossed 80% of monthly income!');
    setExpenses([...expenses, { id: Date.now(), label: newExp.label, amt, cat: 'Other' }]);
    setNewExp({ label: '', amt: '' });
  }
  function generateAiPlan() {
    setAiPlan('Generating your perfect day...');
    setTimeout(() => {
      setAiPlan(`AI DAILY PLAN (Score ${lifeScore}/100):\n\n07:00 - Wake + Water + Meditation\n08:00 - Deep Work: ${tasks.find(t => !t.done)?.text || 'Top priority'}\n10:00 - Review Rent / Finance\n12:00 - Lunch + Walk\n14:00 - Study DBMS 1 Chapter\n16:00 - Gym / Walk\n18:00 - Upload pending document\n20:00 - Plan tomorrow + Sleep by 11 PM`);
    }, 800);
  }
  function exportData() {
    const data = { lifeScore, tasks, expenses, habits, goals, balance, totalSaved, exportedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'lifepilot-report.json'; a.click(); URL.revokeObjectURL(url);
  }
  function handleFile(e) {
    const file = e.target.files?.[0]; if (!file) return;
    if (file.type !== 'application/pdf') { setMessage('PDF only'); return; }
    setSelectedFile(file); setResult(null); setMessage('Ready to analyze!');
  }
  async function analyzeDocument() {
    if (!selectedFile) return; setLoading(true); setMessage('AI analyzing...');
    const form = new FormData(); form.append('file', selectedFile);
    try {
      const res = await fetch(`${API}/analyze-document`, { method: 'POST', body: form });
      const data = await res.json(); if (!res.ok) throw new Error(data.detail || 'Failed');
      setResult(data); setTotalSaved(s => s + (data.cost_saved?.you_saved || 0)); setTotalDocs(d => d + 1); setMessage(`Analyzed by ${data.expert_name}!`);
    } catch (e) { setMessage('Error: ' + e.message); } setLoading(false);
  }
  async function askExpert(overrideQ) {
    const q = overrideQ || question;
    if (!q.trim()) return; setQuestion('');
    setChat(c => [...c, { role: 'user', text: q }]);
    try {
      const res = await fetch(`${API}/ask-expert`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question: q, expert: 'auto' }) });
      const data = await res.json();
      const ans = data.answer || 'No answer';
      setChat(c => [...c, { role: 'ai', text: ans, expert: data.expert_name }]); setTotalSaved(s => s + (data.cost_saved || 0));
      speakText(ans);
    } catch { setChat(c => [...c, { role: 'ai', text: 'Backend not running.' }]); }
  }
  async function makeDraft() {
    if (!draftDetails.trim()) return; setDraftResult('Generating...');
    try {
      const res = await fetch(`${API}/draft`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: draftType, details: draftDetails }) });
      const data = await res.json(); setDraftResult(data.draft);
    } catch { setDraftResult('Backend error'); }
  }
  function startVoice() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert('Use Chrome'); return; }
    const rec = new SR(); rec.lang = 'en-IN'; setListening(true);
    rec.onresult = (e) => { const text = e.results[0][0].transcript; setQuestion(text); setListening(false); askExpert(text); };
    rec.onerror = () => setListening(false); rec.onend = () => setListening(false); rec.start();
  }
  function startVoiceNav() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert('Use Chrome'); return; }
    const rec = new SR(); rec.lang = 'en-IN';
    rec.onresult = (e) => {
      const t = e.results[0][0].transcript.toLowerCase();
      if (t.includes('finance')) setActiveTab('Finance');
      else if (t.includes('document')) setActiveTab('Documents');
      else if (t.includes('habit') || t.includes('health')) setActiveTab('Habits & Health');
      else if (t.includes('vault')) setActiveTab('Vault');
      else if (t.includes('planner') || t.includes('goal')) setActiveTab('Planner & Goals');
      else if (t.includes('assistant') || t.includes('ai')) setActiveTab('AI Assistant');
      else if (t.includes('overview') || t.includes('home')) setActiveTab('Overview');
      else if (t.includes('daily')) setActiveTab('Daily Life');
      else { setQuestion(t); setActiveTab('AI Assistant'); askExpert(t); }
    };
    rec.start();
    alert('Voice Nav ON - Say: Open Finance / Open Vault / Open Documents');
  }
  function setFocusPreset(min, mode) { setFocusMin(min); setFocusSec(0); setFocusMode(mode); setFocusRunning(false); }
  if (showLanding) {
    return (
      <div className="landing">
        <div className="cube-bg"><div className="cube-grid">{[...Array(48)].map((_, i) => (<div key={i} className={`cube cube-${(i % 5) + 1}`} style={{ ['--d']: `${(i % 7) * 0.12}s`, ['--s']: `${0.7 + (i % 4) * 0.25}` }}><div className="cube-top"></div><div className="cube-front"></div><div className="cube-side"></div></div>))}</div><div className="cube-glow"></div><div className="cube-shine"></div></div>
        <nav className="landing-nav"><h2>LifePilot <span>AI</span></h2><div><button className="nav-link" onClick={() => setShowLanding(false)}>Features</button><button className="nav-link" onClick={() => setShowLanding(false)}>Demo</button><button className="landing-cta-small" onClick={() => setShowLanding(false)}>Launch App</button></div></nav>
        <div className="landing-hero"><span className="pill">AI POWERED - MADE FOR INDIA - FREE</span><h1>Your Life,<br />On <span>Autopilot.</span></h1><p>One AI that replaces <b>5 expensive experts</b> - Lawyer, CA, Finance Advisor, Tutor & Life Coach.</p>
          <div className="landing-btns"><button className="landing-cta" onClick={() => setShowLanding(false)}>Launch LifePilot</button><button className="landing-secondary" onClick={() => { setShowLanding(false); setActiveTab('Documents'); }}>Try Document AI</button></div>
          <div className="landing-stats"><div><b>Rs 12,480</b><span>Saved by Users</span></div><div><b>5 Experts</b><span>Replaced by 1 AI</span></div><div><b>10 Sec</b><span>To Analyze Any Doc</span></div><div><b>9 Modules</b><span>In One App</span></div></div>
        </div>
        <div className="landing-features"><div className="l-card"><span>Legal</span><h3>Legal AI</h3><p>Rent, Agreements, Notices - Risks in simple language.</p></div><div className="l-card"><span>Finance</span><h3>Finance AI</h3><p>Budget, Expenses, Savings Goals, 80% Alert.</p></div><div className="l-card"><span>Life</span><h3>Life AI</h3><p>Habits, Health, Focus, AI Daily Plan, Life Score.</p></div><div className="l-card"><span>Vault</span><h3>Vault</h3><p>Aadhaar, PAN, Certificates - Secure & Private.</p></div></div>
        <p className="landing-footer">Built with React + FastAPI + Groq AI - Team LifePilot - Demo Ready</p>
      </div>
    );
  }
  return (
    <div className="app">
      <div className="cube-bg"><div className="cube-grid">{[...Array(48)].map((_, i) => (<div key={i} className={`cube cube-${(i % 5) + 1}`} style={{ ['--d']: `${(i % 7) * 0.12}s`, ['--s']: `${0.7 + (i % 4) * 0.25}` }}><div className="cube-top"></div><div className="cube-front"></div><div className="cube-side"></div></div>))}</div><div className="cube-glow"></div><div className="cube-shine"></div></div>
      {showCmd && (<div className="cmd-overlay" onClick={() => setShowCmd(false)}><div className="cmd-box" onClick={e => e.stopPropagation()}><div className="cmd-input-row"><Command size={20} /><input autoFocus placeholder="Type to jump..." value={cmdQuery} onChange={e => setCmdQuery(e.target.value)} onKeyDown={e => e.key === 'Enter' && filteredMenu[0] && (setActiveTab(filteredMenu[0].name), setShowCmd(false))} /></div>{filteredMenu.map(m => (<button key={m.name} className="cmd-item" onClick={() => { setActiveTab(m.name); setShowCmd(false); }}><m.icon size={18} /> {m.name} <span>Enter</span></button>))}<button className="cmd-item" onClick={() => { generateAiPlan(); setShowCmd(false); setActiveTab('Overview'); }}><Wand2 size={18} /> Generate AI Daily Plan</button><button className="cmd-item" onClick={() => { exportData(); setShowCmd(false); }}><Download size={18} /> Export Report</button><p className="cmd-hint">Ctrl+K to open - Esc to close</p></div></div>)}
      <aside className="sidebar"><h2>LifePilot <span>AI</span></h2><button className="cmd-trigger" onClick={() => setShowCmd(true)}><Search size={16} /> Quick Jump <kbd>Ctrl K</kbd></button><p className="menu-title">WORKSPACE</p>{menu.map(({ name, icon: Icon }) => (<button key={name} className={activeTab === name ? 'active' : ''} onClick={() => setActiveTab(name)}><Icon size={18} /> {name}</button>))}<div className="sidebar-bottom"><div><Flame size={17} /> {streak} Day Streak</div><small>Life Score: {lifeScore}/100</small><div className="score-bar"><div style={{ width: `${lifeScore}%` }}></div></div><small style={{ display: 'block', marginTop: 8 }}>Balance: Rs {balance.toLocaleString('en-IN')}</small><button className="export-btn" onClick={exportData}><Download size={14} /> Export Report</button></div></aside>
      <main className="main">
        <header className="topbar"><div><h1 className="page-title">{activeTab}</h1><p className="page-subtitle">Your intelligent life + business workspace - {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</p></div><div className="topbar-right"><div className="search-box">Search <input value={searchText} onChange={e => setSearchText(e.target.value)} placeholder="Search... (Ctrl+K)" onFocus={() => setShowCmd(true)} /></div><button className="icon-btn" onClick={() => setShowNotif(!showNotif)}>Bell<span className="dot">4</span></button><div className="profile">LP</div></div></header>
        {showNotif && (<div className="notif-panel glass"><div className="notif-head"><b>Notifications</b><button onClick={() => setShowNotif(false)}><X size={16} /></button></div>{notifications.map(n => (<div key={n.id} className="notif-item"><span>{n.icon}</span><div><p>{n.text}</p><small>{n.time}</small></div></div>))}</div>)}
        {activeTab === 'Overview' && (<>
          <div className="ai-insight-banner"><span><b>AI Insight:</b> Save Rs 200/day - Goa Goal 12 days early.</span><button onClick={loadDemoData}>Load Demo Data</button><button onClick={exportReportPrint}>Export Report</button></div>
          <section className="welcome glass"><div className="welcome-left"><span className="pill">AI POWERED - TODAY - BOOSTED</span><h2>Good Evening, LifePilot User</h2><p><b>{doneTasks}/{tasks.length} tasks</b> - <b>{doneHabits}/4 habits</b> - <b>Rs {balance.toLocaleString('en-IN')} balance</b> - Mood {mood} - Life Score <b>{lifeScore}/100</b></p><div className="welcome-btns"><button className="analyze-button" onClick={generateAiPlan}><Wand2 size={16} /> Generate AI Daily Plan</button><button className="secondary-btn" onClick={() => setActiveTab('Finance')}>Finance</button><button className="secondary-btn" onClick={() => setActiveTab('AI Assistant')}>Ask AI</button><button className="secondary-btn" onClick={exportData}>Export</button></div>{aiPlan && <div className="ai-plan-box">{aiPlan}</div>}</div><div className="welcome-right"><div className="score-circle">{lifeScore}<span>/100</span></div><p>Life Score</p><div className="focus-badge">{focusMode}</div></div></section>
          <section className="stats"><div className="stat-card glass"><FileText /><p>Documents</p><h2>{totalDocs}</h2><small>Processed</small></div><div className="stat-card glass"><IndianRupee /><p>Money Saved</p><h2>Rs {totalSaved}</h2><small>vs Experts</small></div><div className="stat-card glass"><Wallet /><p>Balance</p><h2>Rs {balance.toLocaleString('en-IN')}</h2><small>Income Rs {income} - Exp Rs {totalExp}</small></div><div className="stat-card glass"><Flame /><p>Streak + Habits</p><h2>{streak} Days - {doneHabits}/4</h2><small>Keep going!</small></div></section>
          <section className="overview-split"><div className="workspace glass"><div style={{ display: 'flex', justifyContent: 'space-between' }}><h3>Quick Actions - Advanced</h3><span className="pill">PRO</span></div><div className="feature-grid"><div className="feature"><Wallet /><h3>Finance Tracker</h3><p>Budget, Expenses, Savings</p><button onClick={() => setActiveTab('Finance')}>Open</button></div><div className="feature"><HeartPulse /><h3>Health & Habits</h3><p>Water, Sleep, Habits</p><button onClick={() => setActiveTab('Habits & Health')}>Open</button></div><div className="feature"><Target /><h3>Goals & Planner</h3><p>Goals, Notes, Deadlines</p><button onClick={() => setActiveTab('Planner & Goals')}>Open</button></div><div className="feature"><FileText /><h3>Invoice AI</h3><p>Scan & understand</p><button onClick={() => setActiveTab('Invoices')}>Open</button></div><div className="feature"><FolderLock /><h3>Vault</h3><p>Secure Docs & Passwords</p><button onClick={() => setActiveTab('Vault')}>Open</button></div><div className="feature"><Brain /><h3>AI Expert</h3><p>Legal / Tax / Finance</p><button onClick={() => setActiveTab('AI Assistant')}>Open</button></div></div><h3 style={{ marginTop: 16 }}>Weekly Analytics</h3><div className="chart">{weekData.map(w => (<div key={w.day} className="bar-col"><div className="bar" style={{ height: `${w.tasks * 10}px` }}><span>{w.tasks}</span></div><small>{w.day}</small><small>Rs {w.spend}</small></div>))}</div><p style={{ fontSize: 12, color: '#64748b', marginTop: 6 }}>Bars = Tasks done - Below = Money spent</p></div><div className="mini-tasks glass"><h3>AI Insight Today</h3><div className="insight-box"><b>Smart Tip:</b> You spent Rs {totalExp} this month. Save Rs 2,000 more to hit Laptop goal!</div><div className="insight-box pink"><b>Risk Alert:</b> Rent agreement review pending.</div><div className="insight-box green"><b>Health:</b> {doneHabits}/4 habits done. Drink {8 - water} more glasses.</div><h3 style={{ marginTop: 14 }}>This Week</h3>{events.slice(0, 4).map(ev => (<div key={ev.id} className="task-row"><span className="tag">{ev.day}</span><span style={{ flex: 1 }}>{ev.title}</span><b>{ev.time}</b></div>))}<button className="secondary-btn" style={{ marginTop: 8 }} onClick={() => setActiveTab('Planner & Goals')}>Open Calendar</button><h3 style={{ marginTop: 14 }}>Today Focus</h3>{tasks.slice(0, 3).map(t => (<div key={t.id} className="task-row"><input type="checkbox" checked={t.done} onChange={() => toggleTask(t.id)} /><span style={{ textDecoration: t.done ? 'line-through' : 'none' }}>{t.text}</span><span className="tag">{t.tag}</span></div>))}</div></section>
        </>)}
        {activeTab === 'Daily Life' && (<section className="daily-grid"><div className="daily-card glass"><h3>Today Tasks - {doneTasks}/{tasks.length} done</h3><div className="task-input-row"><input value={newTask} onChange={e => setNewTask(e.target.value)} onKeyDown={e => e.key === 'Enter' && addTask()} placeholder="Add task" /><button className="analyze-button" onClick={addTask}><Plus size={18} /></button></div>{tasks.filter(t => !searchText || t.text.toLowerCase().includes(searchText.toLowerCase())).map(t => (<div key={t.id} className="task-row"><input type="checkbox" checked={t.done} onChange={() => toggleTask(t.id)} /><span style={{ textDecoration: t.done ? 'line-through' : 'none', flex: 1 }}>{t.text}</span><span className={`prio ${t.priority.toLowerCase()}`}>{t.priority}</span><span className="tag">{t.tag}</span><span>{t.time}</span><button className="icon-small" onClick={() => setTasks(tasks.filter(x => x.id !== t.id))}><Trash2 size={14} /></button></div>))}<div className="tip-box"><b>Priority Rule:</b> Do High priority first.</div></div><div className="daily-card glass"><h3>Focus Timer - {focusMode}</h3><div className="preset-row"><button className={focusMode === 'Deep Work' ? 'preset active' : 'preset'} onClick={() => setFocusPreset(50, 'Deep Work')}>Deep 50m</button><button className={focusMode === 'Study' ? 'preset active' : 'preset'} onClick={() => setFocusPreset(25, 'Study')}>Study 25m</button><button className={focusMode === 'Chill' ? 'preset active' : 'preset'} onClick={() => setFocusPreset(15, 'Chill')}>Chill 15m</button></div><h1 className="timer">{String(focusMin).padStart(2, '0')}:{String(focusSec).padStart(2, '0')}</h1><div className="btn-row"><button className="analyze-button" onClick={() => setFocusRunning(!focusRunning)}><Timer size={16} /> {focusRunning ? 'Pause' : 'Start Focus'}</button><button className="secondary-btn" onClick={() => { setFocusMin(25); setFocusSec(0); setFocusRunning(false); }}>Reset</button></div><hr /><h3>Water - {water}/8</h3><div className="water-row">{Array.from({ length: 8 }).map((_, i) => (<button key={i} onClick={() => setWater(i + 1)} className="water-btn" style={{ opacity: i < water ? 1 : 0.3 }}>Water</button>))}</div><hr /><h3>How are you feeling?</h3><div className="mood-row">{['😡', '😐', '😊', '😍', '🔥'].map(m => <span key={m} onClick={() => setMood(m)} style={{ opacity: mood === m ? 1 : 0.4 }}>{m}</span>)}</div><p>Mood: <b>{mood}</b> - Streak: <b>{streak} days</b></p></div></section>)}
        {activeTab === 'Finance' && (<section className="daily-grid"><div className="daily-card glass"><h3>Monthly Finance</h3><div className="finance-inputs"><label>Monthly Income Rs <input type="number" value={income} onChange={e => setIncome(Number(e.target.value))} /></label></div><div className="finance-summary"><div><span>Income</span><b style={{ color: 'green' }}>Rs {income}</b></div><div><span>Spent</span><b style={{ color: 'red' }}>Rs {totalExp}</b></div><div><span>Balance</span><b>Rs {balance}</b></div></div><div className="progress-bar"><div style={{ width: `${Math.min(100, (totalExp / income) * 100)}%` }}></div></div><small>Spent {Math.round((totalExp / income) * 100)}% of income</small>{budgetAlert && <div className="alert-red">{budgetAlert}</div>}<h4 style={{ marginTop: 14 }}>Add Expense</h4><div className="task-input-row"><input placeholder="e.g. Groceries" value={newExp.label} onChange={e => setNewExp({ ...newExp, label: e.target.value })} /><input placeholder="Rs Amount" type="number" value={newExp.amt} onChange={e => setNewExp({ ...newExp, amt: e.target.value })} style={{ maxWidth: 120 }} /><button className="analyze-button" onClick={addExpense}>Add</button></div>{expenses.map(e => (<div key={e.id} className="task-row"><span style={{ flex: 1 }}>{e.label}</span><span className="tag">{e.cat}</span><b>Rs {e.amt}</b><button className="icon-small" onClick={() => setExpenses(expenses.filter(x => x.id !== e.id))}><Trash2 size={14} /></button></div>))}</div><div className="daily-card glass"><h3>AI Budget Insight</h3><div className="insight-box">Rent is {Math.round((12000 / income) * 100)}% of income - ideal under 30%</div><div className="insight-box pink">Food + Bills growing. Meal planning saves Rs 1,500/mo.</div><div className="insight-box green">Save Rs 5,000/mo - Rs 50,000 goal in 4 months.</div><h3 style={{ marginTop: 12 }}>Savings Goal</h3><p>{goals[0].title} - {goals[0].progress}%</p><div className="progress-bar green"><div style={{ width: `${goals[0].progress}%` }}></div></div><button className="secondary-btn" style={{ marginTop: 12 }} onClick={() => setActiveTab('Planner & Goals')}>Manage Goals</button><button className="analyze-button" style={{ marginTop: 12, marginLeft: 8 }} onClick={exportData}><Download size={16} /> Export Finance</button></div></section>)}
        {activeTab === 'Habits & Health' && (<section className="daily-grid"><div className="daily-card glass"><h3>Habits - {doneHabits}/4 done today</h3>{habits.map(h => (<div key={h.id} className="task-row"><input type="checkbox" checked={h.done} onChange={() => setHabits(habits.map(x => x.id === h.id ? { ...x, done: !x.done } : x))} /><span style={{ flex: 1 }}>{h.name}</span><span className="tag">{h.streak} day streak</span></div>))}<h3 style={{ marginTop: 14 }}>Sleep Last Night: {sleep} hrs</h3><input type="range" min="4" max="10" value={sleep} onChange={e => setSleep(Number(e.target.value))} style={{ width: '100%' }} /><p>{sleep >= 7 ? 'Great sleep!' : 'Try 7-8 hrs for better focus'}</p></div><div className="daily-card glass"><h3>Water & Mood</h3><div className="water-row">{Array.from({ length: 8 }).map((_, i) => (<button key={i} onClick={() => setWater(i + 1)} className="water-btn" style={{ opacity: i < water ? 1 : 0.3 }}>Water</button>))}</div><p>{water}/8 glasses</p><hr /><h3>Mood Tracker</h3><div className="mood-row">{['😡', '😐', '😊', '😍', '🔥'].map(m => <span key={m} onClick={() => setMood(m)} style={{ opacity: mood === m ? 1 : 0.4 }}>{m}</span>)}</div><p>Today: {mood}</p><div className="insight-box green">AI Health Tip: Walk 10 min after lunch = + focus.</div></div></section>)}
        {activeTab === 'Planner & Goals' && (<section className="daily-grid"><div className="daily-card glass"><h3>My Goals</h3>{goals.map(g => (<div key={g.id} style={{ margin: '12px 0' }}><div style={{ display: 'flex', justifyContent: 'space-between' }}><b>{g.title}</b><span>{g.progress}%</span></div><div className="progress-bar"><div style={{ width: `${g.progress}%` }}></div></div><input type="range" min="0" max="100" value={g.progress} onChange={e => setGoals(goals.map(x => x.id === g.id ? { ...x, progress: Number(e.target.value) } : x))} style={{ width: '100%' }} /></div>))}<h3 style={{ marginTop: 16 }}>Smart Calendar</h3><div className="task-input-row"><select value={newEvent.day} onChange={e => setNewEvent({ ...newEvent, day: e.target.value })}><option>Mon</option><option>Tue</option><option>Wed</option><option>Thu</option><option>Fri</option><option>Sat</option><option>Sun</option></select><input placeholder="Event e.g. Doctor 5 PM" value={newEvent.title} onChange={e => setNewEvent({ ...newEvent, title: e.target.value })} /><button className="analyze-button" onClick={() => { if (!newEvent.title) return; setEvents([...events, { id: Date.now(), day: newEvent.day, title: newEvent.title, time: 'Today' }]); setNewEvent({ day: 'Mon', title: '' }); }}>Add</button></div>{events.map(ev => (<div key={ev.id} className="task-row"><span className="tag">{ev.day}</span><span style={{ flex: 1 }}>{ev.title}</span><b>{ev.time}</b><button className="icon-small" onClick={() => setEvents(events.filter(x => x.id !== ev.id))}><Trash2 size={14} /></button></div>))}</div><div className="daily-card glass"><h3>Smart Notes & Reminders</h3><textarea value={notes} onChange={e => setNotes(e.target.value)} rows={8} style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #ddd' }} /><p style={{ marginTop: 8, fontSize: 13, color: '#64748b' }}>Auto-saved - AI will remind you before deadlines</p><div className="insight-box"><b>Upcoming:</b> Bike insurance - 28th Nov - Mom birthday - 5th Dec</div><button className="analyze-button" style={{ marginTop: 10 }} onClick={generateAiPlan}><Wand2 size={16} /> Generate AI Plan</button>{aiPlan && <div className="ai-plan-box">{aiPlan}</div>}</div></section>)}
        {activeTab === 'Vault' && (<section className="document-workspace glass"><h2>Secure Vault</h2><p>Your important docs, IDs & passwords - encrypted locally.</p><div className="vault-grid"><div className="vault-card"><ShieldCheck /><h4>Aadhaar / PAN</h4><p>Stored - Last checked today</p><button className="secondary-btn">View</button></div><div className="vault-card"><FileText /><h4>Rent Agreement</h4><p>PDF - Expires Jan 2026</p><button className="secondary-btn">View</button></div><div className="vault-card"><BookOpen /><h4>College Certificates</h4><p>4 files</p><button className="secondary-btn">View</button></div><div className="vault-card"><TrendingUp /><h4>Passwords</h4><p>12 saved - Strong</p><button className="secondary-btn">Manage</button></div></div><div className="insight-box">Vault is private to this device.</div></section>)}
        {(activeTab === 'Documents' || activeTab === 'Invoices') && (<section className="document-workspace glass"><div className="section-heading"><div><h2>{activeTab === 'Invoices' ? 'Invoice Assistant' : 'Document Intelligence'}</h2><p>Upload PDF to get AI analysis.</p></div><FileSearch size={32} /></div><label className="upload-area"><Upload size={40} /><h3>Upload your document</h3><p>PDF (max 10 MB)</p><span className="upload-button">Browse files</span><input type="file" accept=".pdf" onChange={handleFile} hidden /></label>{selectedFile && (<div className="uploaded-file"><FileText size={25} /><div><strong>{selectedFile.name}</strong><p>{(selectedFile.size / 1024).toFixed(1)} KB</p></div><button className="icon-small" onClick={() => { setSelectedFile(null); setResult(null); }}><X /></button></div>)}{message && <p className="status-message">{message}</p>}<button className="analyze-button" disabled={!selectedFile || loading} onClick={analyzeDocument}><Sparkles size={18} /> {loading ? 'Analyzing...' : 'Analyze document'}</button>{result && (<div className="ai-result"><div className="result-header"><h3>{result.expert_icon} {result.expert_name}</h3><span className="saved-badge"><IndianRupee size={14} /> Saved Rs {result.cost_saved.you_saved}</span></div><p><b>Summary:</b> {result.analysis.summary}</p>{result.analysis.key_points?.length > 0 && (<><h4>Key Points</h4><ul>{result.analysis.key_points.map((p, i) => <li key={i}>{p}</li>)}</ul></>)}{result.analysis.risks?.length > 0 && (<><h4>Risks</h4>{result.analysis.risks.map((r, i) => (<div key={i} className={`risk-card ${r.level?.toLowerCase()}`}><b>{r.level} - {r.title}</b><p>{r.detail}</p></div>))}</>)}{result.analysis.action_items?.length > 0 && (<><h4>What to do next</h4><ul>{result.analysis.action_items.map((a, i) => <li key={i}>{a}</li>)}</ul></>)}</div>)}</section>)}
        {activeTab === 'AI Assistant' && (<section className="document-workspace glass"><Brain size={40} /><h2>Your AI Expert</h2><p>Ask anything - auto picks Legal / Tax / Finance / Tutor.</p><div className="chat-box">{chat.length === 0 && <p className="privacy-note">Try: "My landlord increased rent, what to do?"</p>}{chat.map((m, i) => (<div key={i} className={`chat-msg ${m.role}`}><b>{m.role === 'user' ? 'You' : `AI ${m.expert || 'Expert'}`}:</b><p>{m.text}</p></div>))}</div>{isSpeaking && <div className="speaking-badge">AI Speaking... <button onClick={() => { window.speechSynthesis.cancel(); setIsSpeaking(false); }}>Stop</button></div>}<p className="voice-hint">Tap Mic - Speak - AI auto-answers + speaks back.</p><div className="chat-input-row"><input value={question} onChange={e => setQuestion(e.target.value)} onKeyDown={e => e.key === 'Enter' && askExpert()} placeholder="Ask your expert..." /><button className="analyze-button" onClick={startVoice}>{listening ? 'Listening...' : <Mic size={18} />}</button><button className="analyze-button" onClick={() => askExpert()}><Send size={18} /> Ask</button></div><h3 className="draft-title">Draft Generator</h3><div className="draft-row"><select value={draftType} onChange={e => setDraftType(e.target.value)}><option value="leave_letter">Leave Letter</option><option value="legal_notice">Legal Notice</option><option value="email_vendor">Email to Vendor</option><option value="complaint">Complaint Letter</option></select><input value={draftDetails} onChange={e => setDraftDetails(e.target.value)} placeholder="e.g. Sick leave 2 days, manager Raj" /><button className="analyze-button" onClick={makeDraft}>Generate</button></div>{draftResult && <div className="ai-result">{draftResult}</div>}</section>)}
      </main>
    </div>
  );
}
export default App;