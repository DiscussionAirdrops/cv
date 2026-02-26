import React, { useState, useRef, useEffect } from 'react';

/**
 * App Component - Pembuat CV Sci-Fi Modern v3.7.1
 * Memperbaiki error 'Could not resolve html2pdf.js' dengan memuatnya via CDN.
 */
export default function App() {
  // State untuk Data Profile
  const [profile, setProfile] = useState({
    name: 'Ino Rakian',
    alias: 'inokrambol',
    title: 'Web3 Community Builder & Educator',
    email: 'EMAIL@gmail.com',
    phone: '+6200000000',
    address: 'Remote / Web3 Ecosystem',
    youtube: 'youtube.com/@DiscussionAirdrops',
    telegram: 'https://t.me/guitarXwar',
    twitter: 'https://x.com/inokrambol',
    github: 'https://github.com/DiscussionAirdrops',
    summary: 'Passionate Web3 Educator and Community Builder dedicated to creating safe, engaging spaces in the crypto ecosystem. Through founding my own active Telegram community and producing technical content on YouTube, I have developed strong skills in member support, scam prevention, and community growth. I am highly familiar with modern moderation tools and ready to bring my proactive approach to a professional moderation team.'
  });

  // State untuk Pengalaman
  const [experiences, setExperiences] = useState([
    { id: 1, company: 'Discussion Airdrops', role: 'YouTube Creator & Technical Producer', period: '', desc: 'Produce in-depth Web3 tutorials and testnet walkthroughs. Educating users on wallet security and technical crypto interactions.' },
    { id: 2, company: 'CryptoS_Rooms', role: 'Founder & Community Lead', period: '', desc: 'Built and managing an active Telegram community focused on sharing alpha and airdrop insights while maintaining a safe environment.' },
    { id: 3, company: 'Community Security', role: 'Security Specialist', period: '', desc: 'Mastered moderation tools and bots. Deep knowledge of scams like wallet drains and phishing prevention to protect community assets.' }
  ]);

  const [skills, setSkills] = useState("Community Management, Telegram Moderation, Discord Setup, Airdrop Strategies, Testnet Testing, Wallet Security, Scam Prevention, Bot Config (Rose, Carl-bot), Content Creation, Video Editing");
  const [photo, setPhoto] = useState(null);
  const cvRef = useRef(null);

  // Memuat html2pdf secara dinamis dari CDN untuk menghindari error bundling
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => setPhoto(event.target.result);
      reader.readAsDataURL(file);
    }
  };

  const addExperience = () => {
    setExperiences([...experiences, { id: Date.now(), company: '', role: '', period: '', desc: '' }]);
  };

  const removeExperience = (id) => {
    setExperiences(experiences.filter(exp => exp.id !== id));
  };

  const updateExperience = (id, field, value) => {
    setExperiences(experiences.map(exp => exp.id === id ? { ...exp, [field]: value } : exp));
  };

  const downloadPDF = () => {
    if (!window.html2pdf) {
      console.error("Pustaka html2pdf belum dimuat.");
      return;
    }
    const element = cvRef.current;
    const opt = {
      margin: 0,
      filename: `CV_PRO_${profile.name.replace(/\s+/g, '_')}.pdf`,
      image: { type: 'jpeg', quality: 1 },
      html2canvas: { scale: 4, useCORS: true, letterRendering: true, backgroundColor: '#ffffff', scrollY: 0 },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
      pagebreak: { mode: 'avoid-all' }
    };
    window.html2pdf().set(opt).from(element).save();
  };

  const cleanURL = (url) => url ? url.replace(/^https?:\/\//, '').replace(/^www\./, '') : '';
  const formatURL = (url) => url && !url.startsWith('http') ? `https://${url}` : url;

  return (
    <div className="min-h-screen flex flex-col lg:flex-row overflow-hidden bg-[#0a0b10] text-[#e2e8f0]">
      {/* Editor Sidebar */}
      <div className="lg:w-1/3 w-full border-r border-cyan-900/50 overflow-y-auto p-6 relative z-10">
        <div className="mb-8">
          <h1 className="text-2xl font-bold font-orbitron text-[#00f3ff] [text-shadow:_0_0_8px_rgba(0,243,255,0.6)] tracking-tighter uppercase">CV-CORE // v3.7.1</h1>
          <p className="text-[10px] font-mono text-cyan-500 mt-1 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse"></span> SYSTEM READY
          </p>
        </div>

        <div className="space-y-6 pb-24 font-rajdhani">
          {/* Identitas Form */}
          <section className="p-4 bg-white/5 backdrop-blur-md rounded border-t-2 border-cyan-500/50">
            <h2 className="text-xs font-bold font-orbitron mb-4 text-cyan-400 uppercase tracking-widest">Protokol Identitas</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-4 p-2 bg-white/5 border border-dashed border-cyan-500/30 rounded">
                <div className="w-12 h-12 bg-cyan-900/30 rounded flex items-center justify-center overflow-hidden border border-cyan-500/50">
                  {photo ? <img src={photo} className="w-full h-full object-cover" alt="Preview" /> : <i className="fas fa-user text-cyan-500/50"></i>}
                </div>
                <label className="text-[10px] text-cyan-500 uppercase font-bold cursor-pointer hover:text-white transition">
                  <i className="fas fa-upload mr-1"></i> Avatar
                  <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                </label>
              </div>
              <input type="text" name="name" value={profile.name} onChange={handleProfileChange} className="w-full p-2 text-sm rounded bg-white/5 border border-cyan-500/30 text-white focus:outline-none focus:border-cyan-400" placeholder="Nama Lengkap" />
              <input type="text" name="alias" value={profile.alias} onChange={handleProfileChange} className="w-full p-2 text-sm rounded bg-white/5 border border-cyan-500/30 text-white focus:outline-none focus:border-cyan-400" placeholder="Alias" />
              <input type="text" name="title" value={profile.title} onChange={handleProfileChange} className="w-full p-2 text-sm rounded bg-white/5 border border-cyan-500/30 text-white focus:outline-none focus:border-cyan-400" placeholder="Jabatan" />
              <input type="email" name="email" value={profile.email} onChange={handleProfileChange} className="w-full p-2 text-sm rounded bg-white/5 border border-cyan-500/30 text-white focus:outline-none focus:border-cyan-400" placeholder="Email" />
              <input type="text" name="phone" value={profile.phone} onChange={handleProfileChange} className="w-full p-2 text-sm rounded bg-white/5 border border-cyan-500/30 text-white focus:outline-none focus:border-cyan-400" placeholder="WhatsApp" />
              <input type="text" name="address" value={profile.address} onChange={handleProfileChange} className="w-full p-2 text-sm rounded bg-white/5 border border-cyan-500/30 text-white focus:outline-none focus:border-cyan-400" placeholder="Lokasi" />
            </div>
          </section>

          {/* Network Uplinks */}
          <section className="p-4 bg-white/5 backdrop-blur-md rounded border-t-2 border-cyan-500/50">
            <h2 className="text-xs font-bold font-orbitron mb-4 text-cyan-400 uppercase tracking-widest">Network Uplinks</h2>
            <div className="space-y-2">
              <input type="text" name="youtube" value={profile.youtube} onChange={handleProfileChange} className="w-full p-2 text-sm rounded bg-white/5 border border-cyan-500/30 text-white focus:outline-none focus:border-cyan-400" placeholder="YouTube" />
              <input type="text" name="telegram" value={profile.telegram} onChange={handleProfileChange} className="w-full p-2 text-sm rounded bg-white/5 border border-cyan-500/30 text-white focus:outline-none focus:border-cyan-400" placeholder="Telegram" />
              <input type="text" name="twitter" value={profile.twitter} onChange={handleProfileChange} className="w-full p-2 text-sm rounded bg-white/5 border border-cyan-500/30 text-white focus:outline-none focus:border-cyan-400" placeholder="Twitter/X" />
              <input type="text" name="github" value={profile.github} onChange={handleProfileChange} className="w-full p-2 text-sm rounded bg-white/5 border border-cyan-500/30 text-white focus:outline-none focus:border-cyan-400" placeholder="GitHub" />
            </div>
          </section>

          {/* Missions Form */}
          <section className="p-4 bg-white/5 backdrop-blur-md rounded border-t-2 border-cyan-500/50">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-xs font-bold font-orbitron text-cyan-400 uppercase tracking-widest">Riwayat Misi</h2>
              <button onClick={addExperience} className="text-[9px] px-2 py-1 border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black transition uppercase">+ Add</button>
            </div>
            {experiences.map(exp => (
              <div key={exp.id} className="p-3 bg-white/5 border border-cyan-500/20 rounded relative mb-2">
                <button onClick={() => removeExperience(exp.id)} className="absolute top-1 right-2 text-red-400 opacity-50">×</button>
                <input type="text" value={exp.company} onChange={(e) => updateExperience(exp.id, 'company', e.target.value)} className="text-xs p-1 mb-1 w-full rounded bg-white/5 border border-cyan-500/30 text-white" placeholder="Project" />
                <input type="text" value={exp.role} onChange={(e) => updateExperience(exp.id, 'role', e.target.value)} className="text-xs p-1 mb-1 w-full rounded bg-white/5 border border-cyan-500/30 text-white" placeholder="Role" />
                <input type="text" value={exp.period} onChange={(e) => updateExperience(exp.id, 'period', e.target.value)} className="text-xs p-1 mb-1 w-full rounded bg-white/5 border border-cyan-500/30 text-white" placeholder="Period" />
                <textarea value={exp.desc} onChange={(e) => updateExperience(exp.id, 'desc', e.target.value)} className="text-xs p-1 w-full rounded bg-white/5 border border-cyan-500/30 text-white h-16" placeholder="Details" />
              </div>
            ))}
          </section>

          {/* Tech Stack */}
          <section className="p-4 bg-white/5 backdrop-blur-md rounded border-t-2 border-cyan-500/50">
            <h2 className="text-xs font-bold font-orbitron mb-3 text-cyan-400 uppercase tracking-widest">Tech Stack</h2>
            <input type="text" value={skills} onChange={(e) => setSkills(e.target.value)} className="w-full p-2 text-sm rounded bg-white/5 border border-cyan-500/30 text-white focus:outline-none focus:border-cyan-400" placeholder="Skills (pisahkan koma)" />
          </section>
        </div>

        <div className="sticky bottom-0 bg-[#0a0b10] py-4 border-t border-cyan-900/50">
          <button onClick={downloadPDF} className="w-full font-orbitron bg-cyan-500 text-black py-4 rounded font-bold hover:bg-white transition-all flex items-center justify-center gap-2 tracking-widest text-sm">
            <i className="fas fa-file-export"></i> GENERATE SINGLE PAGE PDF
          </button>
        </div>
      </div>

      {/* PDF Preview Area */}
      <div className="lg:w-2/3 w-full bg-[#111827] p-8 overflow-y-auto flex justify-center items-start">
        <div ref={cvRef} className="w-[210mm] h-[296.5mm] bg-white text-[#1e293b] flex relative overflow-hidden font-inter box-border shadow-2xl">
          {/* HUD Decoration */}
          <div className="absolute top-5 left-5 w-8 h-8 border-t-2 border-l-2 border-[#0891b2]"></div>
          <div className="absolute top-5 right-5 w-8 h-8 border-t-2 border-r-2 border-gray-200"></div>
          <div className="absolute bottom-5 left-5 w-8 h-8 border-b-2 border-l-2 border-gray-200"></div>
          <div className="absolute bottom-5 right-5 w-8 h-8 border-b-2 border-r-2 border-[#0891b2]"></div>

          {/* Left Panel */}
          <div className="w-[65%] p-14 pr-8 flex flex-col justify-between h-full relative z-10">
            <header>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-1 bg-slate-900"></div>
                <span className="text-[9px] font-black tracking-[0.5em] text-slate-400 uppercase">Personnel Identity Record</span>
              </div>
              <div className="flex items-center gap-6">
                {photo && (
                  <div className="w-24 h-24 border-2 border-white outline outline-1 outline-slate-200 overflow-hidden bg-slate-50 shadow-[4px_4px_0px_#0891b2] shrink-0">
                    <img src={photo} className="w-full h-full object-cover" alt="Profile" />
                  </div>
                )}
                <div className="flex-1">
                  <h1 className="text-4xl font-black text-slate-900 uppercase leading-none tracking-tighter mb-1">{profile.name}</h1>
                  {profile.alias && <p className="text-sm font-bold text-[#0891b2] mb-3 tracking-wide">Known as: "{profile.alias}"</p>}
                  <div className="h-px w-full bg-slate-100 mb-3"></div>
                  <p className="text-lg font-bold text-slate-700 uppercase tracking-widest leading-tight">{profile.title}</p>
                </div>
              </div>
            </header>

            <section>
              <h2 className="text-[11px] font-extrabold text-slate-400 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">Summary Log <span className="flex-1 h-px bg-slate-50"></span></h2>
              <p className="text-slate-600 text-[13.5px] leading-relaxed text-justify font-medium">{profile.summary}</p>
            </section>

            <section className="flex-grow pt-8">
              <h2 className="text-[11px] font-extrabold text-slate-400 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">Mission History <span className="flex-1 h-px bg-slate-50"></span></h2>
              <div className="space-y-10 border-l-2 border-slate-100 ml-1">
                {experiences.map(exp => (
                  <div key={exp.id} className="relative pl-10">
                    <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-slate-900 border-2 border-white shadow-sm"></div>
                    <div className="flex justify-between items-baseline mb-1">
                      <h4 className="font-bold text-slate-800 text-[14.5px] uppercase">{exp.company || 'Mission'}</h4>
                      {exp.period && <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">{exp.period}</span>}
                    </div>
                    <p className="text-[#0891b2] font-bold text-[12px] uppercase mb-2">{exp.role}</p>
                    <p className="text-slate-500 text-[13px] leading-relaxed text-justify whitespace-pre-line">{exp.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Panel */}
          <div className="w-[35%] bg-slate-50 border-l border-slate-100 p-10 pt-14 flex flex-col justify-between h-full relative z-10">
            <section>
              <h2 className="text-[11px] font-extrabold text-slate-400 uppercase tracking-[0.15em] mb-6 flex items-center gap-2">Uplinks <span className="flex-1 h-px bg-slate-200"></span></h2>
              <div className="space-y-5 text-[11px] font-bold text-slate-700">
                <div className="flex items-center gap-3">
                  <i className="fas fa-envelope text-slate-400 w-4"></i>
                  <a href={`mailto:${profile.email}`} className="text-[#0891b2] truncate">{profile.email}</a>
                </div>
                <div className="flex items-center gap-3">
                  <i className="fab fa-whatsapp text-slate-400 w-4"></i>
                  <a href={`https://wa.me/${profile.phone.replace(/\D/g, '')}`} className="text-[#0891b2]">{profile.phone}</a>
                </div>
                <div className="flex items-center gap-3">
                  <i className="fas fa-map-marker-alt text-slate-400 w-4"></i>
                  <span className="text-slate-500 uppercase">{profile.address}</span>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-[11px] font-extrabold text-slate-400 uppercase tracking-[0.15em] mb-5 flex items-center gap-2">Presence <span className="flex-1 h-px bg-slate-200"></span></h2>
              <div className="space-y-4">
                {['youtube', 'telegram', 'twitter', 'github'].map(key => profile[key] && (
                  <div key={key} className="flex items-start gap-3">
                    <i className={`fab fa-${key === 'twitter' ? 'x-twitter' : key} ${key === 'youtube' ? 'text-red-500' : key === 'telegram' ? 'text-sky-500' : 'text-slate-900'} w-4 mt-0.5`}></i>
                    <a href={formatURL(profile[key])} target="_blank" className="text-[#0891b2] text-[11px] font-bold break-all">{cleanURL(profile[key])}</a>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-[11px] font-extrabold text-slate-400 uppercase tracking-[0.15em] mb-4 flex items-center gap-2">Tech Stack <span className="flex-1 h-px bg-slate-200"></span></h2>
              <div className="flex flex-col gap-1.5">
                {skills.split(',').map((s, i) => s.trim() && (
                  <div key={i} className="bg-white border border-slate-200 border-l-[3px] border-l-[#0891b2] px-3 py-1.5 text-[10px] font-bold uppercase text-slate-600">
                    {s.trim()}
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}