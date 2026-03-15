import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  ResponsiveContainer 
} from 'recharts';
import { 
  ChevronDown, 
  IdCard, 
  BookOpen, 
  Search, 
  Flame, 
  Plus, 
  CheckCircle2
} from 'lucide-react';
import { toast, Toaster } from 'sonner';

import { 
  hollandData, 
  traitDescriptions, 
  quizQuestions, 
  allSubjects, 
  getFormulaResult 
} from './data';
import bgImage from "../assets/BG_Home.jpg";
export default function App() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- Trạm 1 State ---
  const [quizAnswers, setQuizAnswers] = useState<Record<number, boolean>>({});
  const [showResult, setShowResult] = useState(false);
  const [radarData, setRadarData] = useState<any[]>([]);
  const [dominantTraitData, setDominantTraitData] = useState<{name: string, careers: string} | null>(null);

  const toggleAnswer = (id: number) => {
    setQuizAnswers(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCalculateHolland = () => {
    const checkedBoxes = Object.entries(quizAnswers).filter(([_, isChecked]) => isChecked);
    if (checkedBoxes.length === 0) {
      toast.error('Vui lòng chọn ít nhất 1 hoạt động nhé!');
      return;
    }

    let scores = { "R": 0, "I": 0, "A": 0, "S": 0, "E": 0, "C": 0 };
    checkedBoxes.forEach(([idStr]) => {
      const q = quizQuestions.find(q => q.id === parseInt(idStr));
      if (q) scores[q.val as keyof typeof scores]++;
    });

    let maxScore = 0;
    let dominant = "";
    for (const [trait, score] of Object.entries(scores)) {
      if (score > maxScore) {
        maxScore = score;
        dominant = trait;
      }
    }

    setDominantTraitData(hollandData[dominant]);
    setRadarData([
      { subject: 'Kỹ thuật', A: scores.R, fullMark: Math.max(...Object.values(scores)) + 1 },
      { subject: 'Nghiên cứu', A: scores.I, fullMark: Math.max(...Object.values(scores)) + 1 },
      { subject: 'Nghệ thuật', A: scores.A, fullMark: Math.max(...Object.values(scores)) + 1 },
      { subject: 'Xã hội', A: scores.S, fullMark: Math.max(...Object.values(scores)) + 1 },
      { subject: 'Quản lý', A: scores.E, fullMark: Math.max(...Object.values(scores)) + 1 },
      { subject: 'Nghiệp vụ', A: scores.C, fullMark: Math.max(...Object.values(scores)) + 1 },
    ]);
    setShowResult(true);
  };

  // --- Trạm 2 State ---
  const [selectedTrait, setSelectedTrait] = useState('');
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [isSubjectDropdownOpen, setIsSubjectDropdownOpen] = useState(false);
  const [formulaResult, setFormulaResult] = useState<{title: string, desc: string, action: string} | null>(null);

  const toggleSubject = (subject: string) => {
    setSelectedSubjects(prev => 
      prev.includes(subject) ? prev.filter(s => s !== subject) : [...prev, subject]
    );
  };

  const handleGenerateFormula = () => {
    if (!selectedTrait) {
      toast.error('Vui lòng chọn Tính cách cốt lõi!');
      return;
    }
    if (selectedSubjects.length === 0) {
      toast.error('Vui lòng chọn ít nhất 1 Môn học yêu thích!');
      return;
    }
    const res = getFormulaResult(selectedTrait, selectedSubjects);
    setFormulaResult(res);
  };

  return (
    <div className="min-h-screen bg-transparent font-['Plus_Jakarta_Sans'] text-slate-800 overflow-x-hidden relative selection:bg-sky-200">
      <Toaster position="bottom-right" />

      {/* Background Shell */}
      <motion.div 
        className="fixed top-[-10vh] left-0 w-full h-[130vh] -z-20 origin-top bg-cover bg-center"
        style={{ y, scale: 1.05, backgroundImage: `url(${bgImage})` }}
      />
      <div className="fixed top-[-10vh] left-0 w-full h-[130vh] bg-black/30 -z-10" />

      {/* Navbar */}
      <nav className={`fixed top-0 left-0 w-full px-6 md:px-10 py-4 md:py-6 flex justify-between items-center z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/85 backdrop-blur-md shadow-sm border-b border-white/30 py-4' : ''
      }`}>
        <div>
          <a href="#" className={`font-['Lobster'] text-3xl transition-colors drop-shadow-sm hover:text-sky-400 ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
            Dự án KNS
          </a>
        </div>
        <div className="hidden lg:flex gap-4">
          <a 
            href="#la-ban"
            className={`font-bold text-sm uppercase tracking-wide px-3 py-2 rounded-lg transition-all ${
              isScrolled ? 'text-slate-800 hover:text-sky-600 hover:bg-slate-100/50' : 'text-white/90 hover:text-white hover:bg-white/20'
            }`}
          >
            La Bàn
          </a>
          <a 
            href="#cong-thuc"
            className={`font-bold text-sm uppercase tracking-wide px-3 py-2 rounded-lg transition-all ${
              isScrolled ? 'text-slate-800 hover:text-sky-600 hover:bg-slate-100/50' : 'text-white/90 hover:text-white hover:bg-white/20'
            }`}
          >
            Công Thức Nghề
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="h-[80vh] min-h-[600px] flex flex-col justify-center items-center text-center pt-20 px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap justify-center gap-x-3 mb-6"
        >
          <span className="font-['Pacifico'] text-5xl md:text-7xl text-sky-400 drop-shadow-md">Khám Phá</span>
          <span className="font-['Pacifico'] text-5xl md:text-7xl text-blue-500 drop-shadow-md">Nghề Nghiệp</span>
          <span className="font-['Pacifico'] text-5xl md:text-7xl text-indigo-500 drop-shadow-md">Phù Hợp</span>
        </motion.div>
        
        <motion.a 
          href="#la-ban"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-sky-600 animate-bounce p-2"
        >
          <ChevronDown className="w-10 h-10" />
        </motion.a>
      </section>

      {/* TRẠM 1 */}
      <section id="la-ban" className="py-16 px-4 flex justify-center w-full">
        <div className="w-full max-w-4xl rounded-3xl p-6 md:p-10 bg-white/85 backdrop-blur-xl border border-white/60 shadow-2xl relative overflow-hidden">
          <div className="mb-8 flex flex-col items-center justify-center text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">La Bàn Bản Thân</h2>
            <p className="text-slate-600 text-lg">Thực hiện bài test Holland (RIASEC) để xem nhóm tính cách nghề nghiệp của bạn là gì.</p>
          </div>

          <AnimatePresence mode="wait">
            {!showResult ? (
              <motion.div 
                key="quiz"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex flex-col"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar pb-4">
                  {quizQuestions.map((q) => (
                    <label 
                      key={q.id} 
                      className="group flex items-center gap-4 p-4 bg-slate-50/80 border border-slate-200/80 hover:bg-white hover:border-sky-300 rounded-2xl cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <div className="relative flex items-center">
                        <input 
                          type="checkbox" 
                          checked={!!quizAnswers[q.id]}
                          onChange={() => toggleAnswer(q.id)}
                          className="peer sr-opacity w-6 h-6 opacity-0 absolute" 
                        />
                        <div className="w-6 h-6 rounded border-2 border-slate-300 peer-checked:border-sky-500 peer-checked:bg-sky-500 flex items-center justify-center transition-colors">
                          <CheckCircle2 className={`w-4 h-4 text-white transition-opacity ${quizAnswers[q.id] ? 'opacity-100' : 'opacity-0'}`} />
                        </div>
                      </div>
                      <span className="text-slate-700 text-sm md:text-base font-medium select-none">{q.text}</span>
                    </label>
                  ))}
                </div>
                <button 
                  onClick={handleCalculateHolland}
                  className="w-full mt-6 bg-sky-500 hover:bg-sky-600 text-white font-bold py-4 px-6 rounded-2xl transition-all shadow-lg shadow-sky-500/30 text-lg flex items-center justify-center gap-2"
                >
                  <Search className="w-5 h-5" /> Phân Tích Radar Bản Thân
                </button>
              </motion.div>
            ) : (
              <motion.div 
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center bg-blue-50/50 p-6 md:p-10 rounded-2xl border border-blue-100 shadow-inner w-full max-w-2xl mx-auto"
              >
                <h3 className="text-sm font-bold text-blue-500 uppercase tracking-wider mb-6">Đa Giác Tính Cách Của Bạn</h3>
                <div className="w-full max-w-[400px] h-[300px] mb-6">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                      <PolarGrid stroke="#cbd5e1" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 12, fontWeight: 600 }} />
                      <Radar name="Bạn" dataKey="A" stroke="#0284c7" fill="#0ea5e9" fillOpacity={0.4} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-sky-600 leading-tight mb-4 text-center">
                  Nhóm vượt trội: <br/> {dominantTraitData?.name}
                </h2>
                <div className="bg-white p-5 rounded-xl border border-slate-100 w-full text-center shadow-sm">
                  <p className="text-sm md:text-base text-slate-700 font-medium">
                    <strong className="text-sky-600">Gợi ý ngành nghề:</strong> <br/>
                    {dominantTraitData?.careers}
                  </p>
                </div>
                <button 
                  onClick={() => setShowResult(false)}
                  className="mt-8 text-sm font-bold text-slate-400 hover:text-slate-600 underline transition-colors"
                >
                  Làm lại bài test
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* TRẠM 2 */}
      <section id="cong-thuc" className="py-16 px-4 flex justify-center w-full">
        <div className="w-full max-w-5xl rounded-3xl p-6 md:p-10 bg-white/85 backdrop-blur-xl border border-white/60 shadow-2xl relative">
          <div className="mb-10 flex flex-col items-center text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">Công Thức Nghề Nghiệp</h2>
            <p className="text-slate-600 text-lg">Nhóm Tính Cách + Các Môn Học Yêu Thích = Gợi ý Nhóm Ngành Phù Hợp.</p>
          </div>

          <div className="flex flex-col md:flex-row gap-6 mb-10">
            {/* Trait Selector */}
            <div className="w-full md:w-1/2 bg-white p-6 rounded-2xl border-2 border-fuchsia-100 hover:border-fuchsia-200 transition-colors shadow-sm h-fit">
              <label className="flex items-center text-sm font-bold text-fuchsia-600 uppercase mb-4">
                <IdCard className="w-5 h-5 mr-2" /> Tính Cách cốt lõi
              </label>
              <select 
                value={selectedTrait}
                onChange={(e) => setSelectedTrait(e.target.value)}
                className="w-full px-4 py-3 bg-fuchsia-50/50 rounded-xl outline-none text-slate-800 font-bold cursor-pointer border border-fuchsia-100 focus:border-fuchsia-300 focus:ring-4 focus:ring-fuchsia-100 transition-all appearance-none"
              >
                <option value="">-- Chọn tính cách (Từ Trạm 1) --</option>
                <option value="R">Nhóm Kỹ thuật (R)</option>
                <option value="I">Nhóm Nghiên cứu (I)</option>
                <option value="A">Nhóm Nghệ thuật (A)</option>
                <option value="S">Nhóm Xã hội (S)</option>
                <option value="E">Nhóm Quản lý (E)</option>
                <option value="C">Nhóm Nghiệp vụ (C)</option>
              </select>
              
              <AnimatePresence>
                {selectedTrait && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 p-4 bg-slate-50 rounded-xl border border-slate-100 text-sm text-slate-600 leading-relaxed font-medium overflow-hidden"
                  >
                    <div dangerouslySetInnerHTML={{ __html: traitDescriptions[selectedTrait].replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="hidden md:flex text-4xl text-slate-200 font-black items-center justify-center shrink-0">
              <Plus className="w-8 h-8 text-slate-300" />
            </div>

            {/* Subject Selector */}
            <div className="w-full md:w-1/2 bg-white p-6 rounded-2xl border-2 border-sky-100 hover:border-sky-200 transition-colors shadow-sm h-fit relative">
            <label className="flex items-center text-sm font-bold text-sky-600 uppercase mb-4">
                <BookOpen className="w-5 h-5 mr-2" /> Các Môn học yêu thích
              </label>
              
              <button 
                onClick={() => setIsSubjectDropdownOpen(!isSubjectDropdownOpen)}
                className="w-full px-4 py-3 bg-sky-50/50 rounded-xl outline-none font-bold cursor-pointer border border-sky-100 hover:border-sky-300 flex justify-between items-center transition-all focus:ring-4 focus:ring-sky-100"
              >
                <span className={`truncate pr-4 ${selectedSubjects.length ? 'text-slate-800' : 'text-slate-400 font-medium'}`}>
                  {selectedSubjects.length === 0 
                    ? '-- Chọn môn học (Có thể chọn nhiều) --' 
                    : selectedSubjects.length <= 3 
                      ? selectedSubjects.join(', ') 
                      : `Đã chọn ${selectedSubjects.length} môn`}
                </span>
                <ChevronDown className="w-5 h-5 text-slate-400" />
              </button>

              <AnimatePresence>
                {isSubjectDropdownOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-40" 
                      onClick={() => setIsSubjectDropdownOpen(false)} 
                    />
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-slate-200 z-50 max-h-64 overflow-y-auto p-2 grid grid-cols-2 gap-1 custom-scrollbar"
                    >
                      {allSubjects.map(subject => (
                        <label 
                          key={subject} 
                          className="flex items-center p-3 hover:bg-sky-50 rounded-lg cursor-pointer transition-colors group"
                        >
                          <div className="relative flex items-center mr-3">
                            <input 
                              type="checkbox" 
                              checked={selectedSubjects.includes(subject)}
                              onChange={() => toggleSubject(subject)}
                              className="peer sr-opacity w-5 h-5 opacity-0 absolute" 
                            />
                            <div className="w-5 h-5 rounded border-2 border-slate-300 peer-checked:border-sky-600 peer-checked:bg-sky-600 flex items-center justify-center transition-colors">
                              <CheckCircle2 className={`w-3.5 h-3.5 text-white transition-opacity ${selectedSubjects.includes(subject) ? 'opacity-100' : 'opacity-0'}`} />
                            </div>
                          </div>
                          <span className="text-slate-700 font-bold group-hover:text-sky-800">{subject}</span>
                        </label>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="flex justify-center mb-10">
            <button 
              onClick={handleGenerateFormula}
              className="bg-slate-800 hover:bg-slate-700 text-white font-bold py-4 px-10 rounded-xl transition-all shadow-xl hover:-translate-y-1 flex items-center gap-2 text-lg"
            >
              <Search className="w-5 h-5" /> Phân tích sự kết hợp
            </button>
          </div>

          {/* Formula Result */}
          <AnimatePresence>
            {formulaResult && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white p-8 md:p-12 rounded-3xl border-2 border-indigo-200 shadow-xl text-center max-w-3xl mx-auto relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-sky-400 via-indigo-500 to-fuchsia-500"></div>
                <span className="inline-block px-4 py-1.5 bg-indigo-100 text-indigo-700 text-xs font-black uppercase tracking-widest rounded-full mb-6">Kết quả phân tích</span>
                <h3 className="text-2xl md:text-4xl font-black text-slate-800 mb-4">{formulaResult.title}</h3>
                <p className="text-base md:text-lg text-slate-600 leading-relaxed mb-8 font-medium px-4">{formulaResult.desc}</p>
                <div className="bg-indigo-50/80 p-6 rounded-2xl border border-indigo-100/50 text-left">
                  <span className="flex items-center gap-2 text-sm font-black text-rose-500 uppercase mb-3">
                    <Flame className="w-4 h-4" /> Những việc có thể làm ngay bây giờ:
                  </span>
                  <p className="text-base text-slate-700 font-bold leading-relaxed">{formulaResult.action}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
}
