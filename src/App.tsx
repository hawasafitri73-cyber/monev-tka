import React, { useState, useEffect } from "react";
import {
  FileText,
  Printer,
  RotateCcw,
  CheckCircle2,
  Calendar,
  Layers,
  Award,
  BookOpen,
  ArrowRight,
  ArrowLeft,
  PenTool,
  Save,
  Trash2,
  Smile,
  Info,
  Plus
} from "lucide-react";
import { Aspect, Indicator, MonevReport } from "./types";
import {
  ASPECTS_DATA,
  GENERAL_RECOMMENDATIONS_MAP,
  DEFAULT_PROBLEM,
  DEFAULT_RECOMMENDATION,
  calculateCategory
} from "./data";

// Sample Demoreport to make the app look instantly professional and populated on launch
const DEMO_REPORT: MonevReport = {
  id: "demo-session",
  createdAt: new Date().toISOString(),
  tanggalMonev: "17-Juni-2026",
  tahunAjaran: "2026/2027",
  namaKepalaSekolah: "YAKOB SIMSON BARTHIMEUS, S.Pd., M.Pd., MM",
  nipKepalaSekolah: "19781203 200701 1 004",
  pangkatGolongan: "Pembina Tk. I, Gol. IV/b",
  namaSekolah: "SMA Negeri 03 Bombana",
  scores: {
    "ind-1": 4, // SK Kepanitiaan
    "ind-2": 4, // Data Peserta
    "ind-3": 3, // Sosialisasi
    "ind-4": 4, // CBT Client
    "ind-5": 2, // Konektivitas Jaringan & Listrik
    "ind-6": 4, // Ruang Ujian
    "ind-7": 3, // Ketepatan Jadwal
    "ind-8": 4, // Tata Tertib
    "ind-9": 3, // Dokumen Berita Acara
    "ind-10": 4, // Kinerja Pengawas
    "ind-11": 3, // Protokol Kendala Teknis
    "ind-12": 4, // Transmisi Data
    "ind-13": 3  // Evaluasi internal
  },
  findings: {
    "ind-1": "SK Kepanitiaan Nomor: 800/124/2026 telah ditandatangani Kepala Sekolah dan didistribusikan ke seluruh panitia.",
    "ind-2": "Verifikasi data peserta sejumlah siswa kelas XII telah disinkronisasikan ke sistem pusat dengan status 100% valid.",
    "ind-3": "Sosialisasi tata tertib ujian telah dilaksanakan dengan baik, tingkat pemahaman siswa dinilai cukup tinggi namun beberapa orang tua siswa menyarankan simulasi tambahan.",
    "ind-4": "Aplikasi CBT berjalan lancar, seluruh client (Chromebook) dikonfigurasi aman dengan Exambrowser versi terbaru.",
    "ind-5": "Koneksi internet sempat naik-turun pada awal sesi siang hari pertama sebelum distabilkan oleh proktor sekunder.",
    "ind-6": "Tata ruang ujian bersih, jarak antar komputer diatur minimal 1 meter dan telah dilengkapi dengan sekat pembatas.",
    "ind-7": "Semua sesi dimulai relatif tepat waktu, terdapat sedikit keterlambatan rilis token selama 5 menit karena kendala sinkronisasi server pusat.",
    "ind-8": "Seluruh peserta mematuhi tata tertib dengan baik tanpa pelanggaran organisasi gawai atau menyontek.",
    "ind-9": "Berita acara dan daftar hadir ditandatangani proktor serta pengawas segera setelah tiap sesi berakhir, walau tanda tangan proktor saksi sempat terlewat sekali.",
    "ind-10": "Pengawas silang dari sekolah mitra hadir tepat waktu, berkoordinasi secara aktif dengan proktor lokal.",
    "ind-11": "Proktor sigap mengatasi kendala login peserta dengan mereset sesi dalam kurun waktu kurang dari 1 menit.",
    "ind-12": "Hasil ujian disinkronisasikan ke server pusat tepat setelah tombol selesai ditekan oleh peserta di sesi terakhir.",
    "ind-13": "Evaluasi internal mencatat rekomendasi pembiayaan sewa bandwidth tambahan (on-demand) untuk pelaksanaan tahun berikutnya."
  }
};

export default function App() {
  // Saved Sessions in Local Storage
  const [sessions, setSessions] = useState<MonevReport[]>([]);
  const [currentReport, setCurrentReport] = useState<MonevReport>(DEMO_REPORT);
  const [activeSessionId, setActiveSessionId] = useState<string>("demo-session");

  // Tab and Interactive state
  const [activeTab, setActiveTab] = useState<"wizard" | "instructions" | "sessions">("wizard");
  const [activeJumpAspek, setActiveJumpAspek] = useState<number>(1);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load configuration & sessions from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("monev_tka_sessions_v2");
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as MonevReport[];
        if (parsed && parsed.length > 0) {
          setSessions(parsed);
          const lastActive = parsed[0];
          setCurrentReport(lastActive);
          setActiveSessionId(lastActive.id);
        } else {
          setSessions([DEMO_REPORT]);
          localStorage.setItem("monev_tka_sessions_v2", JSON.stringify([DEMO_REPORT]));
        }
      } catch (e) {
        setSessions([DEMO_REPORT]);
      }
    } else {
      setSessions([DEMO_REPORT]);
      localStorage.setItem("monev_tka_sessions_v2", JSON.stringify([DEMO_REPORT]));
    }
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Save current report to current session or create new
  const saveCurrentSession = (reportToSave: MonevReport) => {
    const updatedSessions = sessions.map((s) => (s.id === reportToSave.id ? reportToSave : s));
    if (!updatedSessions.some((s) => s.id === reportToSave.id)) {
      updatedSessions.unshift(reportToSave);
    }
    setSessions(updatedSessions);
    localStorage.setItem("monev_tka_sessions_v2", JSON.stringify(updatedSessions));
  };

  // Create new blank session
  const handleCreateNewSession = () => {
    const newId = `session-${Date.now()}`;
    const newReport: MonevReport = {
      id: newId,
      createdAt: new Date().toISOString(),
      tanggalMonev: "17-Juni-2026",
      tahunAjaran: "2026/2027",
      namaKepalaSekolah: "YAKOB SIMSON BARTHIMEUS, S.Pd., M.Pd., MM",
      nipKepalaSekolah: "19781203 200701 1 004",
      pangkatGolongan: "Pembina Tk. I, Gol. IV/b",
      namaSekolah: "SMA Negeri 03 Bombana",
      scores: {},
      findings: {}
    };
    
    // Set all default scores/findings to empty placeholder
    ASPECTS_DATA.forEach(a => {
      a.indicators.forEach(i => {
        newReport.scores[i.id] = null;
        newReport.findings[i.id] = "";
      });
    });

    const updated = [newReport, ...sessions];
    setSessions(updated);
    localStorage.setItem("monev_tka_sessions_v2", JSON.stringify(updated));
    setCurrentReport(newReport);
    setActiveSessionId(newId);
    setActiveTab("wizard");
    showToast("✓ Sesi Monev Baru berhasil dibuat.");
  };

  const handleSelectSession = (id: string) => {
    const found = sessions.find((s) => s.id === id);
    if (found) {
      setCurrentReport(found);
      setActiveSessionId(id);
      showToast(`✓ Sesi '${found.tanggalMonev}' dimuat.`);
    }
  };

  const handleDeleteSession = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (id === "demo-session" && sessions.length === 1) {
      showToast("⚠ Sesi demo tidak bisa dihapus karena merupakan satu-satunya berkas.");
      return;
    }
    if (confirm("Apakah Bapak yakin ingin menghapus sesi Monev ini? Tindakan ini tidak dapat dibatalkan.")) {
      const filtered = sessions.filter((s) => s.id !== id);
      setSessions(filtered);
      localStorage.setItem("monev_tka_sessions_v2", JSON.stringify(filtered));
      showToast("🗑 Sesi berhasil dihapus.");
      if (activeSessionId === id && filtered.length > 0) {
        setCurrentReport(filtered[0]);
        setActiveSessionId(filtered[0].id);
      } else if (filtered.length === 0) {
        setSessions([DEMO_REPORT]);
        localStorage.setItem("monev_tka_sessions_v2", JSON.stringify([DEMO_REPORT]));
        setCurrentReport(DEMO_REPORT);
        setActiveSessionId("demo-session");
      }
    }
  };

  const allIndicatorsFlat: Indicator[] = ASPECTS_DATA.flatMap((a) => a.indicators);

  // Handle Score selection
  const handleSetScore = (indicatorId: string, score: number) => {
    const updated = {
      ...currentReport,
      scores: {
        ...currentReport.scores,
        [indicatorId]: score
      }
    };
    setCurrentReport(updated);
    saveCurrentSession(updated);
  };

  // Handle Finding suggestion selection or typing
  const handleSetFinding = (indicatorId: string, text: string) => {
    const updated = {
      ...currentReport,
      findings: {
        ...currentReport.findings,
        [indicatorId]: text
      }
    };
    setCurrentReport(updated);
    saveCurrentSession(updated);
  };

  // Handle Date input change
  const handleSetDate = (val: string) => {
    const updated = {
      ...currentReport,
      tanggalMonev: val
    };
    setCurrentReport(updated);
    saveCurrentSession(updated);
  };

  // Reset current session to demo values or empty
  const handleResetCurrentSession = () => {
    if (confirm("Apakah Bapak ingin mengatur ulang (reset) data pada sesi ini ke pengaturan awal?")) {
      if (currentReport.id === "demo-session") {
        setCurrentReport(DEMO_REPORT);
        saveCurrentSession(DEMO_REPORT);
        showToast("✓ Sesi demo berhasil dipulihkan ke nilai standar.");
      } else {
        const cleaned: MonevReport = {
          ...currentReport,
          scores: {},
          findings: {}
        };
        allIndicatorsFlat.forEach(i => {
          cleaned.scores[i.id] = null;
          cleaned.findings[i.id] = "";
        });
        setCurrentReport(cleaned);
        saveCurrentSession(cleaned);
        showToast("✓ Seluruh input nilai dan temuan telah dikosongkan.");
      }
    }
  };

  // Calculate Aspect Averages and Categories
  const aspectCalculations = ASPECTS_DATA.map((aspect) => {
    const indicatorsOnAspect = aspect.indicators;
    const scoresInAspect = indicatorsOnAspect
      .map((ind) => currentReport.scores[ind.id])
      .filter((s): s is number => s !== null && s !== undefined);
    
    const sum = scoresInAspect.reduce((a, b) => a + b, 0);
    const avg = scoresInAspect.length > 0 ? sum / scoresInAspect.length : 0;
    const maxScore = 4.0;
    const { text: category, color, bg } = calculateCategory(avg);

    return {
      aspectId: aspect.id,
      name: aspect.name,
      sumValue: sum,
      countValue: scoresInAspect.length,
      average: Number(avg.toFixed(2)),
      maxScore,
      category,
      color,
      bg
    };
  });

  // Calculate Final Grand Average
  const allSubmitedScores = Object.values(currentReport.scores).filter((s): s is number => s !== null && s !== undefined);
  const totalSum = allSubmitedScores.reduce((a, b) => a + b, 0);
  const grandAverage = allSubmitedScores.length > 0 ? Number((totalSum / allSubmitedScores.length).toFixed(2)) : 0;
  const grandCategory = calculateCategory(grandAverage);

  // Extract Strategic Problems and Recommendations dynamically based on low scores (score <= 3)
  const getDynamicAnalysisAndRecommendations = () => {
    const problemsAndRecs: { id: string; indicatorName: string; aspectName: string; problem: string; recommendation: string; score: number }[] = [];
    
    ASPECTS_DATA.forEach((aspect) => {
      aspect.indicators.forEach((ind) => {
        const score = currentReport.scores[ind.id];
        if (score !== null && score !== undefined && score <= 3) {
          const recInfo = GENERAL_RECOMMENDATIONS_MAP[ind.id] || {
            problem: DEFAULT_PROBLEM,
            recommendation: DEFAULT_RECOMMENDATION
          };
          problemsAndRecs.push({
            id: ind.id,
            indicatorName: ind.name,
            aspectName: aspect.name,
            problem: currentReport.findings[ind.id] && currentReport.findings[ind.id].trim() !== ""
              ? `Pada ${ind.name} (Skor ${score}): ${currentReport.findings[ind.id]}`
              : `Pada ${ind.name} (Skor ${score}): ${recInfo.problem}`,
            recommendation: recInfo.recommendation,
            score
          });
        }
      });
    });

    // Sort by lowest scores first (most critical first)
    problemsAndRecs.sort((a, b) => a.score - b.score);

    if (problemsAndRecs.length === 0) {
      return [
        {
          problem: "Tidak ditemukan permasalahan prioritas. Seluruh 13 indikator dari 5 aspek telah terpenuhi secara sempurna (Skor Maksimal 4.0).",
          recommendation: "Mempertahankan kinerja operasional kepanitian, proktor, dan siswa, serta melakukan dokumentasi digital berkesinambungan sebagai persiapan akreditasi nasional."
        }
      ];
    }

    return problemsAndRecs.map((item) => ({
      problem: item.problem,
      recommendation: item.recommendation
    }));
  };

  const autoGeneratedAnalysis = getDynamicAnalysisAndRecommendations();

  const handlePrint = () => {
    window.print();
  };

  const filledCountCurrent = Object.values(currentReport.scores).filter(s => s !== null && s !== undefined).length;
  const criticalFindingsCount = autoGeneratedAnalysis.filter(x => x.problem !== "Tidak ditemukan permasalahan prioritas.").length;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 font-sans selection:bg-blue-600 selection:text-white flex flex-col md:overflow-x-hidden" id="app_root">
      
      {/* Toast Notification styled for Geometric Balance */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-blue-900 text-white font-medium px-5 py-3 rounded-lg shadow-2xl border border-blue-700/50 flex items-center space-x-2 animate-bounce no-print">
          <CheckCircle2 className="text-emerald-400" size={18} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Navigation Bar in Geometric Balance Theme */}
      <header className="h-16 bg-blue-900 text-white flex items-center justify-between px-8 shrink-0 shadow-lg no-print">
        <div className="flex items-center gap-4">
          <img 
            src="https://i.ibb.co.com/qLKJTZMt/images.jpg" 
            alt="Logo Sekolah" 
            className="w-10 h-10 object-contain rounded bg-white p-0.5"
            referrerPolicy="no-referrer"
          />
          <div>
            <h1 className="text-sm font-bold tracking-widest uppercase">Asisten Digital Monev TKA</h1>
            <p className="text-[10px] opacity-70 uppercase tracking-tighter">SMA Negeri 03 Bombana • TA 2026/2027</p>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="hidden md:block text-right">
            <p className="text-xs font-semibold">Yakob Simson Barthimeus, S.Pd., M.Pd., MM</p>
            <p className="text-[10px] opacity-70 uppercase">NIP. 197812032007011004 • Pembina Utama Muda, IV/c</p>
          </div>
          <div className="w-11 h-11 rounded-full bg-blue-700 flex items-center justify-center border border-blue-400 shadow-inner font-bold text-xs" title="Akun Bapak Kepala Sekolah YSB">
            <span>YSB</span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: INTERACTIVE PANEL & ASISTEN CONTROLS (Weight: 5/12) */}
        <section className="no-print lg:col-span-5 space-y-5 flex flex-col h-full self-stretch" id="interactive-panel">
          
          {/* principal status tracking bar - geometrically clean */}
          <div className="bg-white p-4.5 rounded-xl shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
              <span className="text-[11px] font-bold text-slate-450 uppercase tracking-wider">Monev Progress Status</span>
              <span className="text-xs font-mono font-bold text-blue-900 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                {filledCountCurrent} / 13 Indikator Terisi
              </span>
            </div>
            
            <ul className="grid grid-cols-5 gap-1 text-[10px] text-center font-bold">
              {[1, 2, 3, 4, 5].map((aspekNum) => {
                const aspect = ASPECTS_DATA[aspekNum - 1];
                const totalInAspect = aspect.indicators.length;
                const filledInAspect = aspect.indicators.filter(i => currentReport.scores[i.id] !== null && currentReport.scores[i.id] !== undefined).length;
                const isFinished = filledInAspect === totalInAspect;
                
                return (
                  <li 
                    key={aspekNum} 
                    className={`py-1.5 rounded transition-all cursor-pointer ${
                      isFinished 
                        ? "bg-emerald-50 text-emerald-800 border-emerald-300 text-emerald-700 border"
                        : filledInAspect > 0 
                          ? "bg-blue-50 text-blue-800 border border-blue-300"
                          : "bg-slate-50 text-slate-400 border border-slate-200"
                    }`}
                    onClick={() => {
                      setActiveTab("wizard");
                      setActiveJumpAspek(aspekNum);
                      setTimeout(() => {
                        const el = document.getElementById(`aspek-section-${aspekNum}`);
                        if (el) {
                          el.scrollIntoView({ behavior: "smooth", block: "start" });
                        }
                      }, 100);
                    }}
                    title={`${aspect.name}: ${filledInAspect}/${totalInAspect} terisi. Klik untuk lompat.`
                    }
                  >
                    <div className="text-[11px]">ASP {aspekNum}</div>
                    <div className="text-[9px] font-normal leading-none font-mono mt-0.5">{filledInAspect}/{totalInAspect}</div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Quick Command Buttons */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-3 flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-bold text-slate-450 uppercase tracking-wider px-2">Aksi Cepat:</span>
            <button
              onClick={handleCreateNewSession}
              className="flex items-center space-x-1 py-1.5 px-3 bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs rounded transition-all border border-blue-950 cursor-pointer"
              title="Buat Sesi Monev Baru"
            >
              <Plus size={12} />
              <span>Sesi Baru</span>
            </button>
            <button
              onClick={handleResetCurrentSession}
              className="flex items-center space-x-1 py-1.5 px-3 bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-700 font-bold text-xs rounded transition-all border border-slate-200 cursor-pointer"
              title="Kosongkan isi/kembali ke awal"
            >
              <RotateCcw size={12} />
              <span>Reset</span>
            </button>
            <button
              onClick={handlePrint}
              className="flex items-center space-x-1.5 py-1.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs rounded transition-all border border-emerald-700 ml-auto cursor-pointer"
            >
              <Printer size={13} />
              <span>Cetak</span>
            </button>
          </div>

          {/* Core Navigation Controller & Assistant Interface */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-md flex flex-col">
            
            {/* Tab Selectors with geometric high-contrast style */}
            <div className="flex border-b border-slate-200 bg-slate-50 p-1 gap-1">
              <button
                onClick={() => setActiveTab("wizard")}
                className={`flex-1 flex items-center justify-center space-x-1 py-2 px-0.5 text-[11px] font-bold rounded transition-all cursor-pointer ${
                  activeTab === "wizard"
                    ? "bg-blue-900 text-white shadow-sm font-extrabold"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100 bg-transparent"
                }`}
              >
                <Layers size={13} />
                <span className="hidden sm:inline">Form 13 Indikator</span>
                <span className="inline sm:hidden font-sans">Form</span>
              </button>
              
              <button
                onClick={() => setActiveTab("sessions")}
                className={`flex-1 flex items-center justify-center space-x-1 py-2 px-0.5 text-[11px] font-bold rounded transition-all cursor-pointer ${
                  activeTab === "sessions"
                    ? "bg-blue-900 text-white shadow-sm font-extrabold"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100 bg-transparent"
                }`}
              >
                <Save size={12} />
                <span>Riwayat ({sessions.length})</span>
              </button>
              
              <button
                onClick={() => setActiveTab("instructions")}
                className={`flex-1 flex items-center justify-center space-x-1 py-2 px-0.5 text-[11px] font-bold rounded transition-all cursor-pointer ${
                  activeTab === "instructions"
                    ? "bg-blue-900 text-white shadow-sm font-extrabold"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100 bg-transparent"
                }`}
              >
                <BookOpen size={12} />
                <span className="hidden sm:inline">Pedoman & SOP</span>
                <span className="inline sm:hidden font-sans">Pedoman</span>
              </button>
            </div>

            {/* TAB INTERACTIVE WORKSPACE CARD */}
            <div className="p-5 flex-1 max-h-[550px] overflow-y-auto bg-white text-slate-800" id="input-form-container">
              
              {/* TAB 1: ALL 13 INDICATORS FORM (REPLACED SEQUENTIAL WIZARD AS REQUESTED) */}
              {activeTab === "wizard" && (
                <div className="space-y-4">
                  {/* Assistant Personal Formal Greeting Header */}
                  <div className="bg-blue-50/70 border border-blue-100 rounded-xl p-4 space-y-2 mb-2">
                    <div className="flex items-center space-x-2 text-blue-900">
                      <Smile size={18} className="animate-bounce text-blue-700" />
                      <span className="text-[10px] font-extrabold uppercase tracking-widest font-sans">ASISTEN DIGITAL MENYAPA</span>
                    </div>
                    <p className="text-xs leading-relaxed text-blue-950">
                      "Selamat datang dan salam hormat kami haturkan, yang terhormat Bapak Kepala Sekolah SMA Negeri 03 Bombana, Bapak <strong>Yakob Simson Barthimeus, S.Pd., M.Pd., MM</strong>.
                    </p>
                    <p className="text-xs leading-relaxed text-blue-955">
                      Saya adalah asisten digital pribadi Bapak. Sesuai petunjuk terbaru Bapak, seluruh <strong>13 indikator dari 5 aspek</strong> kini disajikan langsung pada satu halaman agar Bapak dapat meninjau, mengubah, dan menetapkan skor maupun temuan secara langsung, nyaman, dan dinamis. Hasil laporan di sebelah kanan akan terupdate otomatis secara real-time."
                    </p>
                  </div>

                  {/* Date Input Card */}
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-2 text-left">
                    <label className="text-xs font-extrabold text-blue-955 block uppercase tracking-wider flex items-center gap-2">
                      <Calendar size={13} className="text-blue-900" />
                      Tanggal Pelaksanaan Monev TKA:
                    </label>
                    <input
                      type="text"
                      value={currentReport.tanggalMonev}
                      onChange={(e) => handleSetDate(e.target.value)}
                      placeholder="Contoh: 17-Juni-2026"
                      className="w-full bg-white border border-slate-300 rounded px-3 py-1.5 text-xs text-slate-900 font-mono focus:border-blue-900 focus:ring-1 focus:ring-blue-900 focus:outline-none"
                    />
                  </div>

                  {/* Aspects Header List */}
                  {ASPECTS_DATA.map((aspect, aspectIndex) => {
                    const aspekNum = aspectIndex + 1;
                    return (
                      <div 
                        key={aspect.id} 
                        id={`aspek-section-${aspekNum}`}
                        className="space-y-4 pt-3 scroll-mt-2 border-t border-slate-200 first:border-t-0 first:pt-0"
                      >
                        <div className="flex items-center space-x-2 bg-blue-50 px-3 py-2 rounded-lg border border-blue-100 mt-2">
                          <span className="flex items-center justify-center w-5 h-5 bg-blue-900 text-white rounded-full text-[10px] font-black">
                            {aspekNum}
                          </span>
                          <h4 className="text-xs font-black text-blue-900 uppercase tracking-tight text-left">
                            ASPEK {aspekNum}: {aspect.name}
                          </h4>
                        </div>

                        <div className="space-y-4">
                          {aspect.indicators.map((ind) => {
                            const flatIndex = allIndicatorsFlat.findIndex(fi => fi.id === ind.id) + 1;
                            const score = currentReport.scores[ind.id];
                            const finding = currentReport.findings[ind.id] || "";

                            return (
                              <div key={ind.id} className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3.5 hover:shadow-sm transition-all text-left">
                                <div className="space-y-1">
                                  <div className="flex items-center space-x-1.5 flex-wrap gap-y-1">
                                    <span className="text-[10px] bg-blue-50 text-blue-900 font-black px-1.5 py-0.5 rounded border border-blue-150 uppercase tracking-wide font-mono shrink-0">
                                      INDIKATOR {flatIndex}
                                    </span>
                                    {score !== null && score !== undefined && (
                                      <span className="text-[9px] bg-emerald-50 text-emerald-800 border border-emerald-250 font-mono font-extrabold px-1.5 py-0.5 rounded uppercase font-sans">
                                        Terisi (Skor {score})
                                      </span>
                                    )}
                                  </div>
                                  <h5 className="font-extrabold text-slate-900 text-xs">
                                    {ind.name}
                                  </h5>
                                  <p className="text-[11px] text-slate-600 leading-relaxed font-sans">
                                    {ind.description}
                                  </p>
                                </div>

                                {/* Score Scale buttons */}
                                <div className="space-y-1.5">
                                  <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                                    Pilih Skor Nilai (1 - 4):
                                  </span>
                                  <div className="grid grid-cols-4 gap-1.5">
                                    {[1, 2, 3, 4].map((num) => {
                                      const isSelected = score === num;
                                      let btnStyle = "bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-350";
                                      if (isSelected) {
                                        if (num === 1) btnStyle = "bg-red-50 border-red-500 text-red-900 font-extrabold ring-1 ring-red-400 shadow-sm";
                                        if (num === 2) btnStyle = "bg-amber-50 border-amber-500 text-amber-955 font-extrabold ring-1 ring-amber-400 shadow-sm";
                                        if (num === 3) btnStyle = "bg-blue-50 border-blue-500 text-blue-955 font-extrabold ring-1 ring-blue-400 shadow-sm";
                                        if (num === 4) btnStyle = "bg-emerald-50 border-emerald-600 text-emerald-950 font-extrabold ring-1 ring-emerald-500 shadow-sm";
                                      }
                                      const labels = ["Kurang (1)", "Cukup (2)", "Baik (3)", "Sangat Baik (4)"];
                                      return (
                                        <button
                                          key={num}
                                          type="button"
                                          onClick={() => handleSetScore(ind.id, num)}
                                          className={`py-2 px-0.5 rounded-lg border text-center transition-all cursor-pointer flex flex-col items-center justify-center ${btnStyle}`}
                                        >
                                          <span className="text-xs font-black">{num}</span>
                                          <span className="text-[8.5px] font-semibold mt-0.5 scale-90">{labels[num - 1]}</span>
                                        </button>
                                      );
                                    })}
                                  </div>
                                </div>

                                {/* Findings Input Area */}
                                <div className="space-y-1">
                                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                    Catatan Temuan Lapangan:
                                  </label>
                                  <textarea
                                    rows={2}
                                    value={finding}
                                    onChange={(e) => handleSetFinding(ind.id, e.target.value)}
                                    placeholder="Tuliskan temuan atau hambatan jika ada..."
                                    className="w-full bg-white border border-slate-250 focus:border-blue-900 rounded-lg p-2.5 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-900 leading-relaxed font-sans"
                                  />
                                </div>

                                {/* Suggestion Pills */}
                                <div className="space-y-1.5 pt-0.5">
                                  <span className="block text-[10px] font-extrabold text-blue-900 tracking-wide">
                                    💡 Rekomendasi Catatan Cepat Saji (Klik untuk memilih):
                                  </span>
                                  <div className="flex flex-col gap-1 max-h-24 overflow-y-auto bg-white/50 p-1.5 rounded-lg border border-slate-150">
                                    {ind.suggestions.map((sug, idx) => {
                                      const isCurrent = finding === sug;
                                      return (
                                        <button
                                          key={idx}
                                          type="button"
                                          onClick={() => handleSetFinding(ind.id, sug)}
                                          className={`w-full text-left text-[10.5px] p-2 py-1.5 rounded border transition-all leading-normal ${
                                            isCurrent
                                              ? "bg-blue-50 border-blue-400 text-blue-955 font-semibold"
                                              : "bg-white hover:bg-slate-50 border-slate-200 text-slate-600"
                                          }`}
                                        >
                                          {sug}
                                        </button>
                                      );
                                    })}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                  
                  {/* Action completion review info */}
                  <div className="bg-slate-100 border border-slate-250 rounded-xl p-4.5 text-center space-y-2.5 mt-4">
                    <h5 className="font-extrabold text-slate-955 text-xs">Penyetopan & Cetak Berkas</h5>
                    <p className="text-[11px] text-slate-600 leading-normal font-sans">
                      Seluruh pengisian otomatis terekam secara aman di browser Bapak. Silakan tinjau draf cetak resmi di panel kanan.
                    </p>
                    <button
                      onClick={handlePrint}
                      className="w-full py-2.5 bg-blue-900 hover:bg-blue-800 text-white font-extrabold text-xs rounded-lg transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer uppercase tracking-wider"
                    >
                      <Printer size={13} />
                      <span>Cetak Laporan Resmi</span>
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 2: SAVED SESSIONS HISTORY */}
              {activeTab === "sessions" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase text-slate-500">Berkas Monev Terarsip</span>
                    <button
                      onClick={handleCreateNewSession}
                      className="flex items-center space-x-1 px-2.5 py-1 bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-900 text-[10px] font-extrabold rounded cursor-pointer"
                    >
                      <Plus size={11} />
                      <span>Buat Baru</span>
                    </button>
                  </div>

                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {sessions.map((sess) => {
                      const isActive = sess.id === activeSessionId;
                      const filledCount = Object.values(sess.scores).filter(s => s !== null && s !== undefined).length;
                      
                      return (
                        <div
                          key={sess.id}
                          onClick={() => handleSelectSession(sess.id)}
                          className={`p-3 rounded-lg border transition-all cursor-pointer flex items-center justify-between ${
                            isActive
                              ? "bg-blue-50/50 border-blue-900/70 shadow-sm"
                              : "bg-white border-slate-200 hover:bg-slate-50"
                          }`}
                        >
                          <div className="space-y-1">
                            <div className="flex items-center space-x-1.5">
                              <span className="font-extrabold text-xs text-slate-900">
                                {sess.tanggalMonev || "Draft Baru"}
                              </span>
                              {sess.id === "demo-session" && (
                                <span className="text-[9px] bg-amber-50 text-amber-800 px-1.5 py-0.2 rounded border border-amber-200 font-mono">
                                  CONTOH REKAP
                                </span>
                              )}
                            </div>
                            <p className="text-[10px] text-slate-500 flex items-center gap-1 font-mono">
                              <span>Tahun Ajaran {sess.tahunAjaran}</span>
                              <span>•</span>
                              <span>{filledCount}/13 Terisi</span>
                            </p>
                          </div>

                          <div className="flex items-center space-x-2">
                            {isActive && (
                              <span className="text-[9px] bg-blue-900 text-white px-1.5 py-0.5 rounded font-extrabold uppercase">
                                Aktif
                              </span>
                            )}
                            <button
                              onClick={(e) => handleDeleteSession(sess.id, e)}
                              className="text-slate-400 hover:text-rose-600 p-1.5 rounded hover:bg-slate-100 transition-all cursor-pointer"
                              title="Hapus berkas ini"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TAB 3: PEDOMAN & SOP SKOR */}
              {activeTab === "instructions" && (
                <div className="space-y-4 text-xs text-slate-700 leading-relaxed text-left">
                  <div className="bg-blue-50 rounded-xl p-3.5 border border-blue-100 space-y-2">
                    <h5 className="font-bold text-blue-900 flex items-center gap-1 text-xs">
                      <Info size={14} className="text-blue-800" />
                      Pedoman Operasional Penilaian
                    </h5>
                    <p className="text-[11px] text-slate-600 font-sans">
                      Penetapan klasifikasi kriteria tingkat keberhasilan monitoring & evaluasi pelaksanaan Tes Kemampuan Akademik (TKA) di lingkungan SMA Negeri 03 Bombana:
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <div className="p-2.5 bg-slate-50 rounded-lg space-y-1 border-l-4 border-emerald-500">
                      <h6 className="font-extrabold text-emerald-800 text-[11px]">Skor 4 - Amat Baik (Sempurna)</h6>
                      <p className="text-[10px] text-slate-500 leading-tight">Seluruh komponen instrumen fisik dan administrative terpenuhi 100%, diuji coba sukses dan berjalan lancar tanpa satu pun hambatan kecil di kelas.</p>
                    </div>

                    <div className="p-2.5 bg-slate-50 rounded-lg space-y-1 border-l-4 border-blue-500">
                      <h6 className="font-extrabold text-blue-800 text-[11px]">Skor 3 - Baik (Dapat Berjalan Normal)</h6>
                      <p className="text-[10px] text-slate-500 leading-tight">Komponen utama terpenuhi di atas 75%. Sistem computer menyala aman, terdapat kendala minor (internet rilis token lambat) yang dapat ditangani cepat.</p>
                    </div>

                    <div className="p-2.5 bg-slate-50 rounded-lg space-y-1 border-l-4 border-amber-500">
                      <h6 className="font-extrabold text-amber-800 text-[11px]">Skor 2 - Cukup (Ada Hambatan Tersebar)</h6>
                      <p className="text-[10px] text-slate-500 leading-tight">Komponen pendukung bernilai kurang lebih 50% atau sering terhambat, administrasi terisi sebagian, memerlukan intervensi khusus dari proktor pendamping.</p>
                    </div>

                    <div className="p-2.5 bg-slate-50 rounded-lg space-y-1 border-l-4 border-red-500">
                      <h6 className="font-extrabold text-red-800 text-[11px]">Skor 1 - Kurang (Gagal Berfungsi / Kosong)</h6>
                      <p className="text-[10px] text-slate-500 leading-tight">Komponen utama belum ada sama sekali, rusak fatal, atau tidak terdokumentasi, berpotensi menggagalkan integritas hasil akademis siswa secara menyeluruh.</p>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* Quick jump Navigation Box */}
          <div className="bg-white border border-slate-200 rounded-xl p-4.5 space-y-2.5">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block text-left">Lompat Pintas Aspek</span>
            <div className="grid grid-cols-5 gap-1.5">
              {[1, 2, 3, 4, 5].map((aspekNum) => {
                const isSelected = activeJumpAspek === aspekNum;
                return (
                  <button
                    key={aspekNum}
                    onClick={() => {
                      setActiveJumpAspek(aspekNum);
                      setActiveTab("wizard");
                      setTimeout(() => {
                        const el = document.getElementById(`aspek-section-${aspekNum}`);
                        if (el) {
                          el.scrollIntoView({ behavior: "smooth", block: "start" });
                        }
                      }, 100);
                    }}
                    className={`py-2 px-0.5 rounded text-[10px] font-extrabold border text-center transition-all cursor-pointer ${
                      isSelected
                        ? "bg-blue-900 text-white border-blue-900 shadow-sm"
                        : "bg-slate-50 hover:bg-slate-105 text-slate-500 border-slate-200"
                    }`}
                  >
                    ASP {aspekNum}
                  </button>
                );
              })}
            </div>
          </div>

        </section>

        {/* RIGHT COLUMN: REAL-TIME PRINT PREVIEW / GOVERNMENT REPORT (Weight: 7/12) */}
        <section className="col-span-12 lg:col-span-7 space-y-5" id="report-panel">
          
          {/* Quick Stats Row - Geometric Balance styling with absolute high visual charm */}
          <div className="no-print grid grid-cols-2 sm:grid-cols-4 gap-4">
            
            <div className="bg-white p-4.5 rounded-xl shadow-sm border-l-4 border-blue-900 text-left">
              <p className="text-[10px] text-slate-400 font-bold uppercase">Skor Rata-Rata</p>
              <p className="text-2xl font-black text-blue-900 mt-1">{grandAverage.toFixed(2)}</p>
            </div>
            
            <div className="bg-white p-4.5 rounded-xl shadow-sm border-l-4 border-emerald-500 text-left">
              <p className="text-[10px] text-slate-400 font-bold uppercase">Kategori</p>
              <p className="text-xs font-extrabold text-emerald-600 mt-2 line-clamp-2 uppercase leading-snug">
                {grandCategory.text}
              </p>
            </div>
            
            <div className="bg-white p-4.5 rounded-xl shadow-sm border-l-4 border-orange-400 text-left">
              <p className="text-[10px] text-slate-400 font-bold uppercase">Temuan Kritis</p>
              <p className="text-2xl font-black text-orange-500 mt-1">{criticalFindingsCount}</p>
            </div>
            
            <div className="bg-white p-4.5 rounded-xl shadow-sm border-l-4 border-purple-500 text-left">
              <p className="text-[10px] text-slate-400 font-bold uppercase">Tanggal Monev</p>
              <p className="text-sm font-black text-purple-700 mt-2.5 uppercase leading-none truncate block md:max-w-full">
                {currentReport.tanggalMonev}
              </p>
            </div>

          </div>

          {/* Paper View Container with double high shadow */}
          <div className="bg-white rounded-xl shadow-md border border-slate-200 flex flex-col overflow-hidden no-print">
            <div className="h-12 border-b border-slate-250 flex items-center px-4 bg-slate-50 justify-between">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.55">
                <FileText size={13} className="text-blue-900 animate-pulse" />
                Pratinjau Laporan Hasil Monev TKA (Format F4 / Folio Resmi • Per Halaman)
              </span>
              <button 
                onClick={handlePrint}
                className="bg-blue-900 text-white hover:bg-blue-800 text-[10px] px-3.5 py-1.5 rounded font-bold uppercase tracking-wide cursor-pointer flex items-center gap-1 transition-all"
              >
                <Printer size={11} />
                Cetak Format F4
              </button>
            </div>
          </div>

          {/* Paper Surface - Exactly styled to simulate actual printable copy of F4 page-by-page */}
          <div className="bg-slate-300/80 p-4 sm:p-6 rounded-xl border border-slate-350 overflow-x-auto flex flex-col gap-6 items-center print-page-wrapper">
            
            {/* HALAMAN 1 OF F4: KOP SURAT, JUDUL LAPORAN & BAGIAN A */}
            <div className="print-page relative shrink-0">
              <div className="space-y-4">
                {/* Kop Surat Sekolah Negeri (Official Letterhead) */}
                <div className="flex items-center justify-between border-b-4 border-double border-black pb-3">
                  {/* Logo Kiri: Provinsi Sulawesi Tenggara */}
                  <div className="flex-shrink-0 w-20 flex justify-start">
                    <img 
                      src="https://i.ibb.co.com/JF5s53Kw/sultra.png" 
                      alt="Logo Sulawesi Tenggara" 
                      className="w-16 h-20 object-contain" 
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Teks Tengah sesuai dokumen asli */}
                  <div className="flex-grow text-center px-2 space-y-1 font-sans">
                    <h3 className="font-bold text-[11px] uppercase tracking-wider text-black">
                      PEMERINTAH PROVINSI SULAWESI TENGGARA
                    </h3>
                    <h1 className="font-black text-sm sm:text-base uppercase tracking-wide leading-none text-black">
                      SMA NEGERI 03 BOMBANA
                    </h1>
                    <p className="text-[9px] text-slate-800 leading-tight text-center">
                      Jln. Tina Orima No.4 kabupaten Bombana, Sulawesi tenggara 93111
                    </p>
                    <p className="text-[8.5px] text-slate-800 tracking-wide leading-tight font-mono text-center">
                      Telpon (0401)3087433, website:https:www.sman03bombana.sch.id/
                    </p>
                  </div>

                  {/* Logo Kanan: SMA Negeri 03 Bombana */}
                  <div className="flex-shrink-0 w-20 flex justify-end">
                    <img 
                      src="https://i.ibb.co.com/qLKJTZMt/images.jpg" 
                      alt="Logo SMA Negeri 03 Bombana" 
                      className="w-16 h-20 object-contain" 
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                {/* Document Title Header */}
                <div className="my-5 text-center space-y-1">
                  <h2 className="font-sans font-extrabold text-xs uppercase tracking-wide text-black leading-snug text-center">
                    Laporan Hasil Monitoring dan Evaluasi (Monev)<br />
                    Pelaksanaan Tes Kemampuan Akademik (TKA)<br />
                    SMA Negeri 03 Bombana Tahun Ajaran {currentReport.tahunAjaran}
                  </h2>
                  <div className="h-[2px] bg-black w-36 mx-auto bg-black"></div>
                  <p className="font-sans text-[9px] text-slate-800 font-semibold italic mt-1 text-center">
                    Disusun oleh:
                  </p>
                  <h4 className="font-sans text-[11px] font-bold text-black uppercase mt-0.5 text-center">
                    {currentReport.namaKepalaSekolah}
                  </h4>
                  <p className="font-sans text-[9px] text-slate-700 font-mono tracking-tight mt-0.5 text-center">
                    NIP. {currentReport.nipKepalaSekolah} | Pangkat/Golongan: {currentReport.pangkatGolongan}
                  </p>
                </div>

                {/* SECTION A: REKAPITULASI SKOR PER ASPEK */}
                <div className="space-y-3 mt-4">
                  <h3 className="font-sans font-bold text-[10.5px] uppercase text-black flex items-center border-b border-black pb-1">
                    A. REKAPITULASI SKOR PER ASPEK
                  </h3>
                  <p className="leading-relaxed text-justify text-[10px] text-black">
                    Berdasarkan hasil pemantauan dan pengumpulan instrumen terhadap 5 aspek kunci pelaksanaan Tes Kemampuan Akademik (TKA) di SMA Negeri 03 Bombana pada tanggal <strong className="font-bold underline">{currentReport.tanggalMonev}</strong>, diperoleh hasil penilaian dengan rekapitulasi skor rata-rata perolehan dari skala maksimal 4.00 sebagai berikut:
                  </p>

                  <table className="w-full border-collapse border border-black text-left font-sans text-[9px] my-3">
                    <thead>
                      <tr className="bg-slate-100 border-b border-black">
                        <th className="border border-black p-1.5 text-center font-bold w-10 text-black">No</th>
                        <th className="border border-black p-1.5 font-bold text-black">Aspek Monev Pelaksanaan TKA</th>
                        <th className="border border-black p-1.5 text-center font-bold w-24 text-black">Skor Perolehan</th>
                        <th className="border border-black p-1.5 text-center font-bold w-24 text-black">Skor Maksimal</th>
                        <th className="border border-black p-1.5 text-center font-bold w-32 text-black">Kategori Keberhasilan</th>
                      </tr>
                    </thead>
                    <tbody>
                      {aspectCalculations.map((calc, idx) => (
                        <tr key={calc.aspectId} className="border-b border-black">
                          <td className="border border-black p-1.5 text-center font-mono text-black">{idx + 1}</td>
                          <td className="border border-black p-1.5 font-medium bg-transparent text-black">{calc.name}</td>
                          <td className="border border-black p-1.5 text-center font-mono font-bold text-black">
                            {calc.countValue > 0 ? calc.average.toFixed(2) : "0.00"}
                          </td>
                          <td className="border border-black p-1.5 text-center font-mono text-black">{calc.maxScore.toFixed(1)}</td>
                          <td className="border border-black p-1.5 text-center">
                            <span className="font-bold uppercase text-[8.5px] text-black">
                              {calc.countValue > 0 ? calc.category : "Belum diisi"}
                            </span>
                          </td>
                        </tr>
                      ))}
                      <tr className="bg-slate-50 font-bold border-t-2 border-black">
                        <td className="border border-black p-2 text-center font-sans uppercase text-black" colSpan={2}>
                          RATA-RATA SKOR TOTAL AKHIR
                        </td>
                        <td className="border border-black p-2 text-center font-mono text-xs font-extrabold text-black">
                          {grandAverage.toFixed(2)}
                        </td>
                        <td className="border border-black p-2 text-center font-mono text-black">4.0</td>
                        <td className="border border-black p-2 text-center bg-transparent">
                          <span className="font-extrabold text-[9.5px] uppercase text-black">
                            {grandCategory.text}
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>

                  <p className="text-[8.5px] leading-relaxed italic text-slate-800">
                    *Keterangan Rentang Nilai: 3.51 - 4.00 (Amat Baik), 3.00 - 3.50 (Baik), 2.00 - 2.99 (Cukup), 1.00 - 1.99 (Kurang).
                  </p>
                </div>
              </div>

              {/* Page Footer for Page 1 */}
              <div className="flex justify-between items-center text-[8.5px] border-t border-slate-300 pt-2 text-slate-400 font-sans tracking-wide">
                <span>Dokumen Resmi SMAN 3 Bombana • Monev TKA TA {currentReport.tahunAjaran}</span>
                <span className="font-semibold">Halaman 1 dari 3</span>
              </div>
            </div>

            {/* HALAMAN 2 OF F4: BAGIAN B - DETAIL REKAP 13 INDIKATOR */}
            <div className="print-page relative shrink-0">
              <div className="space-y-4">
                <h3 className="font-sans font-bold text-[10.5px] uppercase text-black flex items-center border-b border-black pb-1">
                  B. DETAIL TEMUAN DAN CATATAN PER INDIKATOR
                </h3>
                <p className="leading-relaxed text-justify text-[10px] text-black">
                  Adapun detail perolehan nilai serta temuan objektif khusus yang dilaporkan oleh pelaksana di setiap pos ruang uji tercatat komprehensif sebagai berikut:
                </p>

                <div className="space-y-3">
                  {ASPECTS_DATA.map((aspect, aspectIndex) => (
                    <div key={aspect.id} className="space-y-1">
                      <h4 className="font-sans font-bold text-[9px] text-black uppercase pl-1.5 bg-slate-50 py-0.5 border-l-2 border-black">
                        ASPEK {aspectIndex + 1}: {aspect.name}
                      </h4>

                      <table className="w-full border-collapse border border-black text-left font-sans text-[8.5px]">
                        <thead>
                          <tr className="bg-slate-50 border-b border-black">
                            <th className="border border-black px-1.5 py-1 font-bold w-[34%] text-black">Indikator Pemantauan</th>
                            <th className="border border-black px-1.5 py-1 text-center font-bold w-12 text-black">Skor</th>
                            <th className="border border-black px-1.5 py-1 font-bold text-black">Catatan Temuan / Penjelasan Objektif</th>
                          </tr>
                        </thead>
                        <tbody>
                          {aspect.indicators.map((ind) => {
                            const scoreVal = currentReport.scores[ind.id];
                            const findingText = currentReport.findings[ind.id];
                            
                            return (
                              <tr key={ind.id} className="border-b border-black align-top">
                                <td className="border border-black px-1.5 py-1 font-sans">
                                  <p className="font-bold text-slate-900 leading-tight">{ind.name}</p>
                                </td>
                                <td className="border border-black px-1.5 py-1 text-center font-mono font-bold text-black">
                                  {scoreVal !== null && scoreVal !== undefined ? (
                                    <span>{scoreVal}.0</span>
                                  ) : (
                                    <span className="text-slate-400 italic">Nihil</span>
                                  )}
                                </td>
                                <td className="border border-black px-1.5 py-1 italic whitespace-pre-wrap leading-tight text-slate-900 font-sans">
                                  {findingText && findingText.trim() !== "" ? (
                                    findingText
                                  ) : (
                                    <span className="text-slate-400">Tidak ada data temuan lapangan</span>
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  ))}
                </div>
              </div>

              {/* Page Footer for Page 2 */}
              <div className="flex justify-between items-center text-[8.5px] border-t border-slate-300 pt-2 text-slate-400 font-sans tracking-wide">
                <span>Dokumen Resmi SMAN 3 Bombana • Monev TKA TA {currentReport.tahunAjaran}</span>
                <span className="font-semibold">Halaman 2 dari 3</span>
              </div>
            </div>

            {/* HALAMAN 3 OF F4: BAGIAN C, D, DAN TANDA TANGAN (KAPAL SEKOLAH) */}
            <div className="print-page relative shrink-0">
              <div className="space-y-4">
                {/* SECTION C: ANALISIS DAN REKOMENDASI STRATEGIS */}
                <div className="space-y-2">
                  <h3 className="font-sans font-bold text-[10.5px] uppercase text-black flex items-center border-b border-black pb-1">
                    C. ANALISIS DAN REKOMENDASI STRATEGIS
                  </h3>
                  <p className="leading-relaxed text-justify text-[10px] text-black">
                    Berdasarkan temuan-temuan di lapangan selama monev TKA dilangsungkan, berikut dirumuskan pemetaan isu kritis, permasalahan prioritas dengan rekomendasi operasionalnya oleh Kepala Sekolah:
                  </p>

                  <table className="w-full border-collapse border border-black text-left font-sans text-[8.5px] my-2">
                    <thead>
                      <tr className="bg-slate-100 border-b border-black">
                        <th className="border border-black p-1.5 font-bold w-8 text-center text-black">No</th>
                        <th className="border border-black p-1.5 font-bold w-1/2 text-black">Permasalahan Prioritas Berdasarkan Temuan</th>
                        <th className="border border-black p-1.5 font-bold text-black">Rekomendasi Tindak Lanjut Strategis Kepala Sekolah</th>
                      </tr>
                    </thead>
                    <tbody>
                      {autoGeneratedAnalysis.map((item, index) => (
                        <tr key={index} className="border-b border-black align-top">
                          <td className="border border-black p-1.5 text-center font-mono text-black">{index + 1}</td>
                          <td className="border border-black p-1.5 leading-relaxed text-slate-900 font-sans">
                            {item.problem}
                          </td>
                          <td className="border border-black p-1.5 leading-relaxed font-semibold text-slate-950 font-sans">
                            {item.recommendation}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* SECTION D: PENUTUP */}
                <div className="space-y-2">
                  <h3 className="font-sans font-bold text-[10.5px] uppercase text-black flex items-center border-b border-black pb-1">
                    D. PENUTUP
                  </h3>
                  <p className="leading-relaxed text-justify text-[10px] text-black">
                    Demikian laporan monitoring dan evaluasi internal pelaksanaan Tes Kemampuan Akademik (TKA) SMA Negeri 03 Bombana Tahun Ajaran {currentReport.tahunAjaran} ini disusun dengan penuh tanggung jawab demi peningkatan mutu dan standar kelulusan akademis kedepan. Semoga rekomendasi yang diutarakan dapat segera direalisasikan pada rapat Rencana Kegiatan dan Anggaran Sekolah (RKAS) mendatang.
                  </p>
                </div>

                {/* Signature Area */}
                <div className="flex justify-end pt-2 font-sans text-[10.5px]">
                  <div className="w-72 space-y-0.5 text-left relative">
                    <p className="text-black leading-none">
                      Rumbia, <span className="underline">{currentReport.tanggalMonev}</span>
                    </p>
                    <p className="font-semibold text-black leading-snug">
                      Kepala SMAN 03 Bombana,
                    </p>
                    
                    {/* Wet Signature overlap simulation */}
                    <div className="h-14 flex items-center relative select-none">
                      <svg className="absolute left-6 top-0 w-36 h-14 opacity-95 transform -rotate-1 pointer-events-none" viewBox="0 0 160 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M15 45 C 30 25, 45 15, 55 35 C 65 55, 75 60, 85 40 C 95 20, 110 30, 125 45 C 135 55, 145 35, 155 42" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M38 32 L 135 58" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
                        <path d="M48 24 C 65 35, 70 65, 58 70 C 45 75, 40 45, 60 40" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </div>

                    <div className="pt-0.5">
                      <p className="font-bold text-black uppercase underline decoration-black leading-none">
                        {currentReport.namaKepalaSekolah}
                      </p>
                      <p className="text-slate-900 text-[9.5px] font-medium leading-tight">
                        {currentReport.pangkatGolongan}
                      </p>
                      <p className="text-slate-800 text-[9px] font-mono leading-none mt-0.5">
                        NIP. {currentReport.nipKepalaSekolah}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Page Footer for Page 3 */}
              <div className="flex justify-between items-center text-[8.5px] border-t border-slate-300 pt-2 text-slate-400 font-sans tracking-wide">
                <span>Dokumen Resmi SMAN 3 Bombana • Monev TKA TA {currentReport.tahunAjaran}</span>
                <span className="font-semibold">Halaman 3 dari 3</span>
              </div>
            </div>

          </div>

        </section>

      </main>

      {/* Bottom Status Bar in Geometric Balance styling */}
      <footer className="no-print h-9 bg-slate-200 px-6 flex items-center justify-between text-[10px] font-medium text-slate-500 border-t border-slate-300 mt-auto">
        <div className="flex items-center gap-4">
          <span>Sistem Versi 2.0.4 - Pro (Geometric Balance Theme)</span>
          <span className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-emerald-500"></div> Terhubung Cloud SMAN 3 Bombana
          </span>
        </div>
        <div className="italic">"Disusun dengan integritas oleh Asisten Pribadi Digital"</div>
      </footer>

    </div>
  );
}
