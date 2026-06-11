import { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  BookOpen,
  Search,
  Award,
  Sparkles,
  CheckCircle,
  XCircle,
  Volume2,
  RotateCcw,
  FileText,
  LayoutDashboard,
  Lightbulb,
  ChevronRight,
  Bookmark,
  BookOpenCheck,
  Check,
  Info,
  GraduationCap
} from "lucide-react";
import { LESSONS, SUMMARY_TABLE_1, DIFFERENCE_TABLE, generateQuizzes, GENERAL_INTRO_AM } from "./dictionaryData";
import { MoodCategory, Lesson, QuizQuestion } from "./types";

export default function App() {
  // Navigation & View states
  const [activeTab, setActiveTab] = useState<"dashboard" | "lessons" | "interactive-summary" | "quiz" | "conjugator">("lessons");
  const [selectedLessonId, setSelectedLessonId] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  // Audio settings
  const [speechSuccess, setSpeechSuccess] = useState<string | null>(null);

  // Quiz States
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [quizList, setQuizList] = useState<QuizQuestion[]>([]);

  // Verb Conjugator Workbook state
  const [customVerb, setCustomVerb] = useState("hablar");
  const [verbGroup, setVerbGroup] = useState<"ar" | "er" | "ir">("ar");

  // Bookmarks state (saved locally)
  const [bookmarks, setBookmarks] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem("sp_gram_bookmarks");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Load and shuffle quizzes on mount / restart
  useEffect(() => {
    const q = generateQuizzes();
    // shuffle a list of 15 questions
    const shuffled = [...q].sort(() => Math.random() - 0.5).slice(0, 15);
    setQuizList(shuffled);
  }, []);

  const handleRestartQuiz = () => {
    const q = generateQuizzes();
    const shuffled = [...q].sort(() => Math.random() - 0.5).slice(0, 15);
    setQuizList(shuffled);
    setCurrentQuizIndex(0);
    setUserAnswer(null);
    setIsAnswered(false);
    setQuizScore(0);
    setStreak(0);
  };

  const toggleBookmark = (id: number) => {
    const updated = bookmarks.includes(id)
      ? bookmarks.filter((b) => b !== id)
      : [...bookmarks, id];
    setBookmarks(updated);
    try {
      localStorage.setItem("sp_gram_bookmarks", JSON.stringify(updated));
    } catch (e) {
      console.error("Local storage error:", e);
    }
  };

  // Sound effect and Text-to-Speech using window.speechSynthesis
  const speakSpanish = (text: string) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    
    // Clean text of parentheses or Armenian notes
    const cleanedText = text.split("—")[0].split("/")[0].trim();
    
    const utterance = new SpeechSynthesisUtterance(cleanedText);
    utterance.lang = "es-ES";
    
    // Try to find a Spanish voice
    const voices = window.speechSynthesis.getVoices();
    const esVoice = voices.find((v) => v.lang.startsWith("es"));
    if (esVoice) utterance.voice = esVoice;
    
    utterance.onstart = () => setSpeechSuccess(text);
    utterance.onend = () => setSpeechSuccess(null);
    utterance.onerror = () => setSpeechSuccess(null);
    
    window.speechSynthesis.speak(utterance);
  };

  // Play micro synth sound feedback using AudioContext fallback
  const playSoundFeedback = (isCorrect: boolean) => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      if (isCorrect) {
        // High pleasant ding
        osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.1); // A5
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
      } else {
        // Flat buzz
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(150, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(120, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
        osc.start();
        osc.stop(ctx.currentTime + 0.2);
      }
    } catch (e) {
      // Ignored quietly
    }
  };

  // Category list for filtering
  const categories = ["All", ...Object.values(MoodCategory)];

  // Filter lessons based on search query and category
  const filteredLessons = useMemo(() => {
    return LESSONS.filter((lesson) => {
      const matchCategory = selectedCategory === "All" || lesson.category === selectedCategory;
      const matchQuery =
        searchQuery === "" ||
        lesson.titleEs.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lesson.titleHy.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lesson.explanationHy.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lesson.examples.some((ex) =>
          ex.es.toLowerCase().includes(searchQuery.toLowerCase()) ||
          ex.hy.toLowerCase().includes(searchQuery.toLowerCase())
        );
      return matchCategory && matchQuery;
    });
  }, [searchQuery, selectedCategory]);

  const currentlySelectedLesson = LESSONS.find((l) => l.id === selectedLessonId) || LESSONS[0];

  // Dynamic Regular Verb Conjugator generator
  const getConjugatorData = (verb: string, type: "ar" | "er" | "ir") => {
    const root = verb.trim().slice(0, -2) || "habl";
    const ending = verb.trim().slice(-2).toLowerCase();
    const g = ending === "ar" || ending === "er" || ending === "ir" ? ending : type;

    // Standard endings structure for 4 main times as demo
    const endings = {
      ar: {
        presente: ["o", "as", "a", "amos", "áis", "an"],
        indefinido: ["é", "aste", "ó", "amos", "asteis", "aron"],
        imperfecto: ["aba", "abas", "aba", "ábamos", "abais", "aban"],
        futuro: ["aré", "arás", "ará", "aremos", "aréis", "arán"],
      },
      er: {
        presente: ["o", "es", "e", "emos", "éis", "en"],
        indefinido: ["í", "iste", "ió", "imos", "isteis", "ieron"],
        imperfecto: ["ía", "ías", "ía", "íamos", "íais", "ían"],
        futuro: ["eré", "erás", "erá", "eremos", "eréis", "erán"],
      },
      ir: {
        presente: ["o", "es", "e", "imos", "ís", "en"],
        indefinido: ["í", "iste", "ió", "imos", "isteis", "ieron"],
        imperfecto: ["ía", "ías", "ía", "íamos", "íais", "ían"],
        futuro: ["iré", "irás", "irá", "iremos", "iréis", "irán"],
      }
    }[g];

    const prons = ["yo", "tú", "él/ella/usted", "nosotros/as", "vosotros/as", "ellos/ellas/ustedes"];

    return {
      group: g,
      presente: prons.map((p, i) => ({ pron: p, form: root + endings.presente[i] })),
      indefinido: prons.map((p, i) => ({ pron: p, form: root + endings.indefinido[i] })),
      imperfecto: prons.map((p, i) => ({ pron: p, form: root + endings.imperfecto[i] })),
      futuro: prons.map((p, i) => ({ pron: p, form: root + endings.futuro[i] }))
    };
  };

  const conjugatorResults = useMemo(() => {
    return getConjugatorData(customVerb, verbGroup);
  }, [customVerb, verbGroup]);

  // Quiz submission handler
  const handleQuizAnswerSubmit = (option: string) => {
    if (isAnswered) return;
    setUserAnswer(option);
    setIsAnswered(true);
    const correct = option === quizList[currentQuizIndex].correctAnswer;
    if (correct) {
      setQuizScore((prev) => prev + 1);
      setStreak((prev) => prev + 1);
    } else {
      setStreak(0);
    }
    playSoundFeedback(correct);
  };

  const handleNextQuiz = () => {
    setIsAnswered(false);
    setUserAnswer(null);
    setCurrentQuizIndex((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-indigo-150 selection:text-indigo-900 transition-colors duration-300">
      
      {/* Top Banner Context Title */}
      <header id="main-header" className="sticky top-0 z-40 backdrop-blur-md bg-white/90 border-b border-slate-200/80 px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-tr from-indigo-600 to-slate-900 rounded-xl text-white shadow-sm">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-display font-extrabold text-lg md:text-xl tracking-tight text-slate-900 leading-none">
                Իսպաներենի Ժամանակներ
              </h1>
              <p className="text-[10px] text-indigo-600 font-bold uppercase tracking-wider mt-1">Կանոնակարգված և Ինտերակտիվ Ուսուցում</p>
            </div>
          </div>

          {/* Navigation Controls */}
          <nav className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl scrollbar-none overflow-x-auto max-w-full">
            <button
              id="tab-lessons"
              onClick={() => { setActiveTab("lessons"); }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all shrink-0 flex items-center gap-1.5 ${
                activeTab === "lessons"
                  ? "bg-white text-indigo-950 shadow-sm border border-slate-200/70"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Քերականության Ուղեցույց (1-20)
            </button>
            
            <button
              id="tab-summary"
              onClick={() => { setActiveTab("interactive-summary"); }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all shrink-0 flex items-center gap-1.5 ${
                activeTab === "interactive-summary"
                  ? "bg-white text-indigo-950 shadow-sm border border-slate-200/70"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              Ամփոփիչ Աղյուսակներ
            </button>
            
            <button
              id="tab-conjugator"
              onClick={() => { setActiveTab("conjugator"); }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all shrink-0 flex items-center gap-1.5 ${
                activeTab === "conjugator"
                  ? "bg-white text-indigo-950 shadow-sm border border-slate-200/70"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Խոնարհման Գործիք
            </button>

            <button
              id="tab-quiz"
              onClick={() => { setActiveTab("quiz"); handleRestartQuiz(); }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all shrink-0 flex items-center gap-1.5 ${
                activeTab === "quiz"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              Գիտելիքի Ստուգում (Խաղ)
            </button>
          </nav>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 py-6 md:py-8">
        
        {/* VIEW 1: GRAMMAR GUIDE (LESONS 1-20) */}
        {activeTab === "lessons" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[600px]">
            
            {/* Left Column: Lesson Navigation / Selector (Compact Sidebar) */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              
              {/* Info & Search Widget */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3.5">
                <div className="text-xs text-slate-600 leading-relaxed font-sans bg-indigo-50/50 p-3 rounded-xl border border-indigo-100/50">
                  <span className="font-semibold text-indigo-900">Իսպաներենի բայական համակարգ: </span>
                  {GENERAL_INTRO_AM}
                </div>

                <div className="relative">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Որոնել (օր. estudio, maleta, անցյալ)..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:text-slate-400"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 top-2.5 text-xs text-slate-400 hover:text-slate-600 font-medium"
                    >
                      Մաքրել
                    </button>
                  )}
                </div>

                {/* Filter chip selection */}
                <div className="flex flex-wrap gap-1">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-2.5 py-1 text-[10px] font-semibold rounded-lg transition-all ${
                        selectedCategory === cat
                          ? "bg-slate-900 text-white shadow-sm"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200/60"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

              </div>

              {/* Tense Grid / List */}
              <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-sm flex-1 max-h-[500px] overflow-y-auto space-y-1">
                <div className="flex items-center justify-between px-2 py-1 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-50">Ժամանակների Ցանկ</span>
                  <span className="text-[10px] font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full">
                    {filteredLessons.length} արդյունք
                  </span>
                </div>
                
                {filteredLessons.length === 0 ? (
                  <div className="text-center py-8 text-slate-400 text-xs">Ոչինչ չի գտնվել որոնմանը համապատասխան</div>
                ) : (
                  filteredLessons.map((lesson) => {
                    const isSelected = lesson.id === selectedLessonId;
                    const isBookmarked = bookmarks.includes(lesson.id);
                    
                    // Pick theme tag coloring based on Category
                    let catColor = "text-indigo-600 bg-indigo-50/80 border-indigo-100";
                    if (lesson.category === MoodCategory.Subjuntivo) catColor = "text-purple-600 bg-purple-50/80 border-purple-100";
                    else if (lesson.category === MoodCategory.Imperativo) catColor = "text-rose-600 bg-rose-50/80 border-rose-100";
                    else if (lesson.category === MoodCategory.Condicional) catColor = "text-amber-600 bg-amber-50/80 border-amber-100";
                    else if (lesson.category === MoodCategory.FormasNoPersonales) catColor = "text-emerald-600 bg-emerald-50/80 border-emerald-100";

                    return (
                      <button
                        key={lesson.id}
                        id={`btn-lesson-${lesson.id}`}
                        onClick={() => setSelectedLessonId(lesson.id)}
                        className={`w-full text-left p-2.5 rounded-xl transition-all border flex items-start gap-2.5 group ${
                          isSelected
                            ? "bg-indigo-50/60 border-indigo-200 shadow-sm ring-1 ring-indigo-200/50"
                            : "bg-white hover:bg-slate-50/70 border-transparent"
                        }`}
                      >
                        <span className="font-mono text-xs font-semibold text-slate-400 bg-slate-100 px-1.5 py-1 rounded w-6 text-center shrink-0">
                          {lesson.id}
                        </span>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 justify-between">
                            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md border ${catColor}`}>
                              {lesson.category}
                            </span>
                            {isBookmarked && <Bookmark className="w-3.5 h-3.5 fill-indigo-500 text-indigo-500 shrink-0" />}
                          </div>
                          
                          <h4 className="font-display font-semibold text-slate-900 text-sm mt-1 truncate">
                            {lesson.titleEs}
                          </h4>
                          <p className="text-xs text-slate-500 truncate mt-0.5">
                            {lesson.titleHy}
                          </p>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Right Column: Detailed Lesson Presentation */}
            <div className="lg:col-span-8">
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden h-full flex flex-col">
                
                {/* Lesson Banner Header */}
                <div className="p-6 md:p-8 bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 text-white relative">
                  <div className="absolute top-6 right-6 flex items-center gap-2">
                    {/* Speech helper badge */}
                    <div className="hidden sm:flex items-center gap-1.5 text-[10px] bg-white/10 px-2.5 py-1 rounded-full text-indigo-300 border border-white/5">
                      <Volume2 className="w-3.5 h-3.5" />
                      Սեղմեք իսպաներենին լսելու համար
                    </div>

                    <button
                      onClick={() => toggleBookmark(currentlySelectedLesson.id)}
                      className={`p-2 rounded-xl transition-all border ${
                        bookmarks.includes(currentlySelectedLesson.id)
                          ? "bg-indigo-500/20 text-indigo-400 border-indigo-500/40"
                          : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10"
                      }`}
                      title={bookmarks.includes(currentlySelectedLesson.id) ? "Հեռացնել էջանիշերից" : "Ավելացնել էջանիշերին"}
                    >
                      <Bookmark className={`w-4 h-4 ${bookmarks.includes(currentlySelectedLesson.id) ? "fill-indigo-400" : ""}`} />
                    </button>
                  </div>

                  <span className="font-mono text-xs bg-indigo-600 text-white font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Դաս {currentlySelectedLesson.id}: {currentlySelectedLesson.category}
                  </span>
                  
                  <h2 className="font-display font-extrabold text-2xl md:text-3.5xl tracking-tight mt-4 text-white">
                    {currentlySelectedLesson.titleEs}
                  </h2>
                  <p className="text-slate-300 text-sm md:text-base font-medium mt-1">
                    {currentlySelectedLesson.titleHy}
                  </p>
                </div>

                {/* Lesson Body Content */}
                <div className="p-6 md:p-8 flex-1 space-y-6 overflow-y-auto">
                  
                  {/* Explanation card */}
                  <div className="bg-slate-50 border border-slate-200/80 p-4 rounded-2xl relative overflow-hidden pl-5">
                    <div className="absolute top-0 left-0 w-1.5 h-full bg-indigo-600" />
                    <div className="flex gap-2.5">
                      <Info className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-display font-semibold text-indigo-950 text-xs uppercase tracking-wider">Կիրառությունն ու Նշանակությունը</h4>
                        <p className="text-slate-700 text-sm mt-1 leading-relaxed">
                          {currentlySelectedLesson.explanationHy}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Construct Formula / Base */}
                  {currentlySelectedLesson.structureEs && (
                    <div className="bg-indigo-50/20 border border-indigo-100/50 p-4 rounded-2xl">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-950 bg-indigo-100 px-2 py-0.5 rounded">Կառուցվածք / Ձևավորում</span>
                      </div>
                      <div className="font-mono text-sm text-indigo-950 bg-white p-3 rounded-xl border border-slate-200/80 shadow-inner">
                        {currentlySelectedLesson.structureEs}
                      </div>
                    </div>
                  )}

                  {/* Conjugation tables if any */}
                  {currentlySelectedLesson.conjugationTables && currentlySelectedLesson.conjugationTables.map((table, tIdx) => (
                    <div key={tIdx} className="space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">{table.title}</span>
                      </div>
                      
                      <div className="overflow-hidden border border-slate-200 rounded-2xl shadow-sm">
                        <table className="w-full text-left text-sm border-collapse">
                          <thead>
                            <tr className="bg-slate-900 text-white">
                              {table.headers.map((h, hIdx) => (
                                <th key={hIdx} className="p-3 font-semibold text-xs tracking-wider uppercase">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {table.rows.map((row, rIdx) => (
                              <tr
                                key={rIdx}
                                className={`border-b border-slate-100 transition-colors hover:bg-indigo-50/30 group cursor-pointer ${
                                  rIdx % 2 === 0 ? "bg-white" : "bg-slate-50/50"
                                }`}
                                onClick={() => {
                                  // Speak primary conjugated form
                                  const textToSpeak = row[1] || "";
                                  if (textToSpeak) speakSpanish(textToSpeak);
                                }}
                              >
                                {row.map((cell, cIdx) => (
                                  <td key={cIdx} className="p-3">
                                    {cIdx === 0 ? (
                                      <span className="font-mono text-xs font-semibold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
                                        {cell}
                                      </span>
                                    ) : (
                                      <span className={`font-mono font-medium ${cIdx === 1 ? "text-slate-900 text-sm font-bold flex items-center justify-between" : "text-slate-600 text-sm"}`}>
                                        {cell}
                                        {cIdx === 1 && (
                                          <Volume2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 transition-colors opacity-0 group-hover:opacity-100 shrink-0" />
                                        )}
                                      </span>
                                    )}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}

                  {/* Clues/Hint tags if present */}
                  {currentlySelectedLesson.clues && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Հուշող բառեր (Indicators)</h4>
                      <div className="flex flex-wrap gap-2">
                        {currentlySelectedLesson.clues.map((clue, cIdx) => (
                           <span
                             key={cIdx}
                             onClick={() => speakSpanish(clue)}
                             className="bg-slate-100/80 hover:bg-indigo-50/50 hover:text-indigo-950 cursor-pointer border border-slate-200/70 px-3 py-1 rounded-xl text-xs font-semibold text-slate-700 transition-colors flex items-center gap-1.5"
                           >
                             <span className="font-mono font-medium">{clue}</span>
                             <Volume2 className="w-3 h-3 text-slate-400" />
                           </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Bilingual Examples */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Կիրառական Օրինակներ</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {currentlySelectedLesson.examples.map((ex, exIdx) => {
                        const isSpeaking = speechSuccess === ex.es;
                        return (
                          <div
                            key={exIdx}
                            onClick={() => speakSpanish(ex.es)}
                            className={`p-3.5 rounded-2xl border transition-all cursor-pointer text-left flex items-start justify-between gap-3 group bg-white ${
                              isSpeaking
                                ? "border-indigo-500 bg-indigo-50/10 shadow-sm shadow-indigo-500/5 ring-1 ring-indigo-500"
                                : "border-slate-200 hover:border-indigo-200 hover:bg-slate-50"
                            }`}
                          >
                            <div className="flex-1 min-w-0">
                              <p className="font-display font-bold text-sm text-slate-900 group-hover:text-slate-950 transition-colors">
                                {ex.es}
                              </p>
                              <p className="text-xs text-slate-500 mt-1">
                                {ex.hy}
                              </p>
                            </div>
                            
                            <button
                              className={`p-1.5 rounded-lg shrink-0 transition-all ${
                                isSpeaking
                                  ? "bg-indigo-600 text-white"
                                  : "bg-slate-50 text-slate-400 group-hover:text-indigo-600 group-hover:bg-indigo-50"
                              }`}
                              title="Լսել արտասանությունը"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>

                {/* Bottom navigation helper */}
                <div className="p-4 bg-slate-50 border-t border-slate-200/60 flex items-center justify-between text-xs text-slate-500">
                  <button
                    disabled={currentlySelectedLesson.id === 1}
                    onClick={() => setSelectedLessonId((prev) => Math.max(1, prev - 1))}
                    className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 hover:border-slate-300 text-slate-700 disabled:opacity-40 font-medium transition-all"
                  >
                    ← Նախորդ դասը
                  </button>

                  <span className="font-semibold text-slate-600">
                    Դաս {currentlySelectedLesson.id} / 20
                  </span>

                  <button
                    disabled={currentlySelectedLesson.id === 20}
                    onClick={() => setSelectedLessonId((prev) => Math.min(20, prev + 1))}
                    className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 hover:border-slate-300 text-slate-700 disabled:opacity-40 font-medium transition-all"
                  >
                    Հաջորդ դասը →
                  </button>
                </div>

              </div>
            </div>

          </div>
        )}

        {/* VIEW 2: INTERACTIVE SUMMARY */}
        {activeTab === "interactive-summary" && (
          <div className="space-y-8">
            <div className="bg-indigo-50/40 p-6 rounded-2xl border border-indigo-100/50 max-w-3xl">
              <h3 className="font-display font-bold text-lg text-indigo-950 flex items-center gap-2">
                <BookOpenCheck className="w-5 h-5 text-indigo-700" />
                Իսպաներենի Ժամանակների Ամփոփագիր
              </h3>
              <p className="text-slate-650 text-sm mt-2 leading-relaxed font-sans">
                Այստեղ ներկայացված են իսպաներենի բոլոր 18 բայական ժամանակաձևերը հակիրճ կերպով։ Դուք կարող եք տեսնել դրանց հայերեն համարժեքներն ու ընդհանուր դասակարգումը։
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Table A: General list of 18 tenses */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="font-display font-bold text-sm uppercase tracking-wide text-slate-850">
                      Ամենակարճ ընդհանուր աղյուսակ
                    </h3>
                    <p className="text-[10px] text-slate-500 mt-0.5">18 հիմնական ձևերն ու օրինակները</p>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                        <th className="p-2.5">Ժամանակ</th>
                        <th className="p-2.5">Օրինակ</th>
                        <th className="p-2.5">Հայերեն</th>
                        <th className="p-2.5 text-right">Ուղեցույց</th>
                      </tr>
                    </thead>
                    <tbody>
                      {SUMMARY_TABLE_1.map((row, idx) => {
                        // try to match row label with lessons to navigate
                        const matchedLesson = LESSONS.find(l => l.titleEs.toLowerCase().includes(row.tense.split(" ")[0].toLowerCase()) || l.titleEs.toLowerCase().includes(row.tense.toLowerCase()));
                        
                        return (
                          <tr
                            key={idx}
                            onClick={() => speakSpanish(row.example)}
                            className="border-b border-slate-100 hover:bg-slate-50 group cursor-pointer transition-all"
                          >
                            <td className="p-2.5 font-semibold text-slate-800">{row.tense}</td>
                            <td className="p-2.5 font-mono font-bold text-slate-900 flex items-center gap-1">
                              {row.example}
                              <Volume2 className="w-3 h-3 text-slate-400 group-hover:text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </td>
                            <td className="p-2.5 text-slate-600 font-medium">{row.armenian}</td>
                            <td className="p-2.5 text-right">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (matchedLesson) {
                                    setSelectedLessonId(matchedLesson.id);
                                    setActiveTab("lessons");
                                  } else {
                                    // fuzzy fallback match based on row index
                                    const fallbackId = idx < 12 ? Math.min(12, idx + 1) : Math.min(20, idx + 1);
                                    setSelectedLessonId(fallbackId);
                                    setActiveTab("lessons");
                                  }
                                }}
                                className="px-2 py-1 text-[10px] font-semibold bg-slate-50 group-hover:bg-indigo-600 group-hover:text-white transition-all rounded shadow-sm hover:shadow border border-slate-200 text-slate-705"
                              >
                                Դիտել
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>


              {/* Table B: Practical Differences helper */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="font-display font-bold text-sm uppercase tracking-wide text-slate-850">
                      Շատ կարճ տարբերությունները
                    </h3>
                    <p className="text-[10px] text-slate-500 mt-0.5">Ինչպես արագ հասկանալ տարբերությունը</p>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-900 text-white font-bold">
                        <th className="p-2.5 rounded-l-lg">Ժամանակաձև / Նշանակություն</th>
                        <th className="p-2.5">Օրինակ</th>
                        <th className="p-2.5 rounded-r-lg">Հայերեն իմաստ</th>
                      </tr>
                    </thead>
                    <tbody>
                      {DIFFERENCE_TABLE.map((row, idx) => {
                        return (
                          <tr
                            key={idx}
                            onClick={() => speakSpanish(row.example)}
                            className="border-b border-slate-100 hover:bg-slate-50 group cursor-pointer transition-all"
                          >
                            <td className="p-2.5 font-semibold text-slate-800">{row.tense}</td>
                            <td className="p-2.5 font-mono font-bold text-slate-900 flex items-center gap-1">
                              {row.example}
                              <Volume2 className="w-3 h-3 text-slate-400 group-hover:text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </td>
                            <td className="p-2.5 text-slate-600 font-medium bg-slate-50/20">{row.armenian}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-slate-600 text-xs space-y-2">
                  <span className="font-bold text-slate-800 block">💡 Քերականական Արագ Հուշում.</span>
                  <ul className="list-disc pl-4 space-y-1">
                    <li><strong className="text-slate-950">Pretérito Perfecto Compuesto</strong> (He estudiado) - անցյալ է, բայց կապված է ներկայի հետ (այսօր շաբաթվա մեջ)։</li>
                    <li><strong className="text-slate-950">Indefinido</strong> (Estudié) - կոնկրետ ավարտված անցյալ է (երեկ, անցյալ տարի)։</li>
                    <li><strong className="text-slate-950">Imperfecto</strong> (Estudiaba) - նկարագրում է անցյալի սովորությունները, վիճակը կամ ընթացիկ բնույթը։</li>
                  </ul>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* VIEW 3: INERACTIVE VERB CONJUGATOR SBOX */}
        {activeTab === "conjugator" && (
          <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 md:p-8 bg-gradient-to-tr from-slate-900 to-indigo-900 text-white">
              <span className="text-xs bg-indigo-600 text-white px-3 py-1 rounded-full font-bold uppercase tracking-wider">Խոնարհման Սիմուլյատոր</span>
              <h2 className="font-display font-extrabold text-2xl tracking-tight mt-3">Կանոնավոր Բայերի Խոնարհիչ</h2>
              <p className="text-slate-300 text-xs md:text-sm mt-1">
                Մուտքագրեք ցանկացած կանոնավոր իսպաներեն բայ և տեսեք, թե ինչպես են ավելանում վերջավորությունները հիմնական ժամանակներում։
              </p>
            </div>

            <div className="p-6 md:p-8 space-y-6">
              
              {/* Controls */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-slate-600 tracking-wide">Բայի Մուտքագրում (Regular Verb)</label>
                  <input
                    type="text"
                    value={customVerb}
                    onChange={(e) => setCustomVerb(e.target.value.toLowerCase().replace(/[^a-z]/g, ""))}
                    placeholder="օրինակ` estudiar, comer, escribir"
                    className="w-full px-4 py-2 bg-white border border-slate-200 rounded-xl font-mono text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-slate-600 tracking-wide">Խոնարհման Խումբ</label>
                  <div className="flex gap-1.5">
                    {["ar", "er", "ir"].map((grp) => (
                      <button
                        key={grp}
                        type="button"
                        onClick={() => setVerbGroup(grp as any)}
                        className={`flex-1 py-1.5 rounded-xl font-bold font-mono text-xs uppercase border transition-all ${
                          verbGroup === grp
                            ? "bg-indigo-600 text-white border-indigo-600 shadow"
                            : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                        }`}
                      >
                        -{grp} բայեր
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Generated Conjugation Cards for main times */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* 1. Presente */}
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
                  <h4 className="font-display font-extrabold text-sm text-slate-900 border-b border-slate-200/60 pb-2">
                    Presente (Ներկա ժամանակ)
                  </h4>
                  <div className="space-y-1.5">
                    {conjugatorResults.presente.map((item, idx) => (
                      <div
                        key={idx}
                        onClick={() => speakSpanish(item.form)}
                        className="flex items-center justify-between p-2 hover:bg-indigo-50/40 cursor-pointer rounded-lg bg-white border border-slate-100 transition-colors group"
                      >
                        <span className="font-mono text-xs text-slate-500 font-semibold bg-slate-100 px-1.5 py-0.5 rounded">
                          {item.pron}
                        </span>
                        <span className="font-mono text-sm font-bold text-slate-900 flex items-center gap-1">
                          {item.form}
                          <Volume2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 opacity-0 group-hover:opacity-100" />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. Pretérito Indefinido */}
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
                  <h4 className="font-display font-extrabold text-sm text-slate-900 border-b border-slate-200/60 pb-2">
                    Pretérito Indefinido (Անցյալ կատարյալ)
                  </h4>
                  <div className="space-y-1.5">
                    {conjugatorResults.indefinido.map((item, idx) => (
                      <div
                        key={idx}
                        onClick={() => speakSpanish(item.form)}
                        className="flex items-center justify-between p-2 hover:bg-indigo-50/40 cursor-pointer rounded-lg bg-white border border-slate-100 transition-colors group"
                      >
                        <span className="font-mono text-xs text-slate-500 font-semibold bg-slate-100 px-1.5 py-0.5 rounded">
                          {item.pron}
                        </span>
                        <span className="font-mono text-sm font-bold text-slate-900 flex items-center gap-1">
                          {item.form}
                          <Volume2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 opacity-0 group-hover:opacity-100" />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. Pretérito Imperfecto */}
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
                  <h4 className="font-display font-extrabold text-sm text-slate-900 border-b border-slate-200/60 pb-2">
                    Pretérito Imperfecto (Անցյալ անկատար)
                  </h4>
                  <div className="space-y-1.5">
                    {conjugatorResults.imperfecto.map((item, idx) => (
                      <div
                        key={idx}
                        onClick={() => speakSpanish(item.form)}
                        className="flex items-center justify-between p-2 hover:bg-indigo-50/40 cursor-pointer rounded-lg bg-white border border-slate-100 transition-colors group"
                      >
                        <span className="font-mono text-xs text-slate-500 font-semibold bg-slate-100 px-1.5 py-0.5 rounded">
                          {item.pron}
                        </span>
                        <span className="font-mono text-sm font-bold text-slate-900 flex items-center gap-1">
                          {item.form}
                          <Volume2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 opacity-0 group-hover:opacity-100" />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4. Futuro Simple */}
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
                  <h4 className="font-display font-extrabold text-sm text-slate-900 border-b border-slate-200/60 pb-2">
                    Futuro Simple (Ապառնի ժամանակ)
                  </h4>
                  <div className="space-y-1.5">
                    {conjugatorResults.futuro.map((item, idx) => (
                      <div
                        key={idx}
                        onClick={() => speakSpanish(item.form)}
                        className="flex items-center justify-between p-2 hover:bg-indigo-50/40 cursor-pointer rounded-lg bg-white border border-slate-100 transition-colors group"
                      >
                        <span className="font-mono text-xs text-slate-500 font-semibold bg-slate-100 px-1.5 py-0.5 rounded">
                          {item.pron}
                        </span>
                        <span className="font-mono text-sm font-bold text-slate-900 flex items-center gap-1">
                          {item.form}
                          <Volume2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 opacity-0 group-hover:opacity-100" />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

        {/* VIEW 4: INTERACTIVE QUIZ (CHALLENGE GAME) */}
        {activeTab === "quiz" && (
          <div className="max-w-xl mx-auto">
            
            {/* Scoreboard */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-2">
                <Bookmark className="w-4 h-4 text-indigo-650 text-indigo-600" />
                <span className="text-xs font-semibold text-slate-650">Հարց {currentQuizIndex + 1} / {quizList.length}</span>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <span className="text-[10px] text-slate-500 block">Միավորներ</span>
                  <span className="font-bold text-sm text-slate-900">{quizScore} ճիշտ պատասխան</span>
                </div>
                {streak > 0 && (
                  <div className="bg-indigo-50 border border-indigo-100/60 text-indigo-950 px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                    {streak} Streak!
                  </div>
                )}
              </div>
            </div>

            {quizList.length > 0 && currentQuizIndex < quizList.length ? (
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                
                {/* Quest header */}
                <div className="p-6 md:p-8 bg-slate-50/50 border-b border-slate-100 text-center">
                  <span className="text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-100/50 uppercase tracking-widest px-3 py-1 rounded-full">
                    {quizList[currentQuizIndex].instruction}
                  </span>
                  
                  <h3 className="font-display font-extrabold text-xl md:text-2xl tracking-tight text-slate-900 mt-4 leading-relaxed">
                    {quizList[currentQuizIndex].questionText}
                  </h3>
                  
                  {/* Speaker helper */}
                  <button
                    onClick={() => speakSpanish(quizList[currentQuizIndex].questionText)}
                    className="mt-3 inline-flex items-center gap-1 text-xs text-indigo-700 hover:text-indigo-900 bg-white shadow-sm px-3 py-1.5 rounded-full border border-slate-200/80 hover:border-indigo-300 transition-all font-semibold"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    Լսել իսպաներեն արտասանությունը
                  </button>
                </div>

                {/* Option selection */}
                <div className="p-6 md:p-8 space-y-3">
                  {quizList[currentQuizIndex].options.map((option, oIdx) => {
                    const isSelected = userAnswer === option;
                    const isCorrect = option === quizList[currentQuizIndex].correctAnswer;
                    
                    let btnStyle = "border-slate-200 bg-white hover:bg-slate-50 hover:border-indigo-400";
                    if (isAnswered) {
                      if (isCorrect) {
                        btnStyle = "bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold ring-2 ring-emerald-500/20";
                      } else if (isSelected) {
                        btnStyle = "bg-rose-50 border-rose-500 text-rose-950 ring-2 ring-rose-500/20";
                      } else {
                        btnStyle = "bg-white border-slate-105 text-slate-300 opacity-60";
                      }
                    }

                    return (
                      <button
                        key={oIdx}
                        disabled={isAnswered}
                        onClick={() => handleQuizAnswerSubmit(option)}
                        className={`w-full p-4 rounded-2xl text-left border text-sm transition-all flex items-center justify-between gap-4 ${btnStyle}`}
                      >
                        <span className="font-medium leading-relaxed">{option}</span>
                        {isAnswered && isCorrect && <CheckCircle className="w-5 h-5 text-emerald-650 shrink-0" />}
                        {isAnswered && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-650 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {/* Explanation feedback */}
                {isAnswered && (
                  <div className="mx-6 md:mx-8 mb-6 p-4 rounded-xl bg-indigo-50/40 border border-indigo-100/50 text-slate-700 text-xs text-left space-y-2">
                    <span className="font-bold flex items-center gap-1.5 text-indigo-950 text-sm">
                      <Lightbulb className="w-4 h-4 text-indigo-700" />
                      Պարզաբանում
                    </span>
                    <p className="leading-relaxed font-sans">{quizList[currentQuizIndex].explanation}</p>
                    
                    <button
                      onClick={handleNextQuiz}
                      className="w-full mt-3 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl text-center text-xs transition-all tracking-wide block"
                    >
                      Հաջորդ Հարցը →
                    </button>
                  </div>
                )}

              </div>
            ) : (
              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm text-center space-y-6">
                <div className="w-16 h-16 bg-indigo-50 border border-indigo-100/60 rounded-full flex items-center justify-center mx-auto text-indigo-600">
                  <Award className="w-10 h-10" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-display font-extrabold text-2xl text-slate-900">Հրաշալի է: Խաղն ավարտվեց!</h3>
                  <p className="text-slate-600 text-sm">Դուք բարեհաջող ավարտեցիք իսպաներենի թեստ-մարտահրավերը։</p>
                </div>

                <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200 max-w-sm mx-auto">
                  <div className="text-center">
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Ճիշտ</span>
                    <span className="block font-display font-extrabold text-xl text-slate-900">{quizScore} / {quizList.length}</span>
                  </div>
                  <div className="text-center">
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Հարաբերակցություն</span>
                    <span className="block font-display font-extrabold text-xl text-indigo-700">
                      {Math.round((quizScore / (quizList.length || 1)) * 100)}%
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleRestartQuiz}
                  className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow inline-flex items-center gap-2 text-sm"
                >
                  <RotateCcw className="w-4 h-4" />
                  Փորձել Նորից
                </button>
              </div>
            )}

          </div>
        )}

      </main>

      {/* Footer Info Statement */}
      <footer className="border-t border-slate-200/60 bg-slate-50 py-12 px-4 mt-24 text-center text-slate-500 text-xs font-sans">
        <div className="max-w-7xl mx-auto space-y-3">
          <p className="font-semibold text-slate-600">
            Իսպաներենի բայական ժամանակների ամբողջական տեսական և գործնական շտեմարան
          </p>
          <p className="text-slate-400">
            © {new Date().getFullYear()} Spanish Grammar Armenian Reference — Բոլոր իրավունքները պաշտպանված են։
          </p>
        </div>
      </footer>

    </div>
  );
}
