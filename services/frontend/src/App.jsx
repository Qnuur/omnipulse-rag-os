"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Activity,
  Send,
  Bot,
  User,
  Sparkles,
  RefreshCw,
  PlusCircle,
  Sidebar,
  Paperclip,
  CheckCircle2,
  ChevronLeft,
  Clock,
  Zap,
  Copy,
  Check,
  BarChart3,
  Database,
  Cpu,
  Network,
  FileSearch,
  HardDrive,
  Server,
  BrainCircuit,
} from "lucide-react";


const MatrixRain = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();
    window.addEventListener("resize", handleResize);

    const characters =
      "010101 VECTOR TENSOR CUDA RAG NEURON EMBEDDING LLAMA".split("");
    const fontSize = 12;
    const columns = Math.max(Math.floor(canvas.width / fontSize), 50);
    const drops = Array(columns).fill(1);

    const draw = () => {
      ctx.fillStyle = "rgba(240, 253, 250, 0.1)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < drops.length; i++) {
        const text = characters[Math.floor(Math.random() * characters.length)];
        ctx.fillStyle =
          Math.random() > 0.5
            ? "#06b6d4"
            : Math.random() > 0.5
              ? "#8b5cf6"
              : "#3b82f6";
        ctx.font = `${fontSize}px monospace`;
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 50);
    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none opacity-20 z-0 mix-blend-multiply"
    />
  );
};

// --- ANA UYGULAMA ---
export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const chatEndRef = useRef(null);
  const textareaRef = useRef(null);
  const containerRef = useRef(null);

  const [query, setQuery] = useState("");
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [aiStatus, setAiStatus] = useState("idle");
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });

  const getCurrentTime = () =>
    new Date().toLocaleTimeString("tr-TR", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

  const [kpiStats, setKpiStats] = useState({
    docsIngested: 3,
    vectorChunks: 128,
    avgLatency: 0.0,
  });

  const [chatLog, setChatLog] = useState([
    {
      role: "assistant",
      content:
        "OmniPulse Nöral Ağı Aktif. Otonom RAG sistemleri devrede. Hangi veriyi sentezleyelim?",
      timestamp: getCurrentTime(),
      metrics: null,
      isStreaming: false,
    },
  ]);

  // SİBER SENTEZLENMİŞ SES EFEKTLERİ
  const playCyberSound = (type) => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      const now = ctx.currentTime;
      if (type === "upload") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.exponentialRampToValueAtTime(800, now + 0.2);
        gainNode.gain.setValueAtTime(0.1, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.2);
      } else if (type === "success") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.setValueAtTime(900, now + 0.1);
        gainNode.gain.setValueAtTime(0.1, now);
        gainNode.gain.linearRampToValueAtTime(0, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
      } else if (type === "token") {
        osc.type = "square";
        osc.frequency.setValueAtTime(1200, now);
        gainNode.gain.setValueAtTime(0.01, now);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.05);
      } else if (type === "message") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(400, now);
        osc.frequency.exponentialRampToValueAtTime(200, now + 0.1);
        gainNode.gain.setValueAtTime(0.05, now);
        gainNode.gain.linearRampToValueAtTime(0, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.2);
      }
    } catch (e) {
      console.warn("AudioContext engellendi veya desteklenmiyor.");
    }
  };



  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatLog, aiStatus]);
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  }, [query]);

  const startNewChat = () => {
    playCyberSound("success");
    setChatLog([
      {
        role: "assistant",
        content: "Yeni temiz çalışma alanı oluşturuldu. Sistem taranıyor...",
        timestamp: getCurrentTime(),
        metrics: null,
        isStreaming: false,
      },
    ]);
    setQuery("");
  };

  const handleCopy = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleInlineUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    playCyberSound("upload");
    setIsUploading(true);
    setAiStatus("embedding");
    setChatLog((prev) => [
      ...prev,
      {
        role: "system",
        content: `[İŞLEM]: ${file.name} RabbitMQ kuyruğuna alındı...`,
        status: "loading",
        timestamp: getCurrentTime(),
      },
    ]);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(
        "http://localhost:8000/api/v1/documents/upload",
        { method: "POST", body: formData },
      );
      if (!response.ok) throw new Error("API Gateway Ulaşılamıyor.");
      const data = await response.json();

      playCyberSound("success");
      setKpiStats((prev) => ({
        ...prev,
        docsIngested: prev.docsIngested + 1,
        vectorChunks: prev.vectorChunks + 18,
      }));
      setChatLog((prev) => {
        const newLog = [...prev];
        newLog[newLog.length - 1] = {
          role: "system",
          content: `[BAŞARILI]: ${data.file_name} pgvector'e entegre edildi.`,
          status: "success",
          timestamp: getCurrentTime(),
        };
        return newLog;
      });
    } catch (err) {
      setChatLog((prev) => {
        const newLog = [...prev];
        newLog[newLog.length - 1] = {
          role: "system",
          content: `[HATA]: ${err.message}`,
          status: "error",
          timestamp: getCurrentTime(),
        };
        return newLog;
      });
    } finally {
      setIsUploading(false);
      setAiStatus("idle");
      e.target.value = null;
    }
  };

  const simulateStreaming = (fullText, metrics) => {
    setAiStatus("answering");
    setChatLog((prev) => [
      ...prev,
      {
        role: "assistant",
        content: "",
        timestamp: getCurrentTime(),
        metrics: metrics,
        isStreaming: true,
      },
    ]);

    const words = fullText.split(" ");
    let currentText = "";
    let i = 0;

    const interval = setInterval(() => {
      if (i < words.length) {
        currentText += (i === 0 ? "" : " ") + words[i];
        setChatLog((prev) => {
          const newLog = [...prev];
          newLog[newLog.length - 1].content = currentText;
          return newLog;
        });
        if (i % 3 === 0) playCyberSound("token");
        i++;
      } else {
        clearInterval(interval);
        setAiStatus("idle");
        playCyberSound("success");
        setChatLog((prev) => {
          const newLog = [...prev];
          newLog[newLog.length - 1].isStreaming = false;
          return newLog;
        });
      }
    }, 40);
  };

  const handleAskAI = async (e) => {
    if (e) e.preventDefault();
    if (!query.trim()) return;

    playCyberSound("message");
    const userMessage = query;
    const requestTime = Date.now();

    setChatLog((prev) => [
      ...prev,
      { role: "user", content: userMessage, timestamp: getCurrentTime() },
    ]);
    setQuery("");
    setIsChatLoading(true);

    // KAPSAMLI RAG PIPELINE ANİMASYONU
    setAiStatus("question");
    await new Promise((r) => setTimeout(r, 400));
    setAiStatus("embedding");
    await new Promise((r) => setTimeout(r, 400));
    setAiStatus("router");
    await new Promise((r) => setTimeout(r, 400));
    setAiStatus("pgvector");
    await new Promise((r) => setTimeout(r, 400));
    setAiStatus("retrieved");
    await new Promise((r) => setTimeout(r, 400));
    setAiStatus("llm");
    await new Promise((r) => setTimeout(r, 400));

    try {
      const response = await fetch("http://localhost:8000/api/v1/chat/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: userMessage }),
      });
      if (!response.ok) throw new Error("Yapay Zeka Motoru Yanıt Vermedi.");
      const data = await response.json();

      const responseTime = Date.now();
      const latencySeconds = ((responseTime - requestTime) / 1000).toFixed(2);
      const wordCount = data.answer.split(" ").length;
      const tokensPerSec = (wordCount / latencySeconds).toFixed(1);

      setKpiStats((prev) => ({ ...prev, avgLatency: latencySeconds }));
      setIsChatLoading(false);
      simulateStreaming(data.answer, {
        latency: latencySeconds,
        speed: tokensPerSec,
      });
    } catch (err) {
      setChatLog((prev) => [
        ...prev,
        {
          role: "system",
          content: `[SİSTEM UYARISI]: ${err.message}`,
          status: "error",
          timestamp: getCurrentTime(),
        },
      ]);
      setIsChatLoading(false);
      setAiStatus("idle");
    }
  };


  const handleKeyDown = (e) => {
 
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleAskAI();
    }
  };

  const getStatusOrb = () => {
    switch (aiStatus) {
      case "idle":
        return {
          color: "bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.8)]",
          label: "🟢 IDLE",
        };
      case "question":
        return {
          color: "bg-blue-400 shadow-[0_0_15px_rgba(96,165,250,0.8)]",
          label: "🔵 QUESTION",
        };
      case "embedding":
        return {
          color: "bg-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.8)]",
          label: "🟣 EMBEDDING",
        };
      case "router":
        return {
          color: "bg-pink-500 shadow-[0_0_15px_rgba(236,72,153,0.8)]",
          label: "🔴 ROUTER",
        };
      case "pgvector":
        return {
          color: "bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.8)]",
          label: "🔵 PGVECTOR",
        };
      case "retrieved":
        return {
          color: "bg-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.8)]",
          label: "🟠 RETRIEVED",
        };
      case "llm":
        return {
          color: "bg-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.8)]",
          label: "🟡 LLM CORE",
        };
      case "answering":
        return {
          color: "bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,1)]",
          label: "🟢 ANSWERING",
        };
      default:
        return { color: "bg-cyan-500", label: "SYSTEM READY" };
    }
  };
  const orb = getStatusOrb();

  return (
    <div
      ref={containerRef}
      className="mouse-spotlight flex h-screen overflow-hidden text-slate-800 selection:bg-cyan-200 relative"
    >
      {/* MOUSE TRAIL */}
      <div
        className="cursor-trail"
        style={{ left: mousePos.x, top: mousePos.y }}
      />

      {/* MATRIX RAIN CANVAS */}
      <MatrixRain />

      {/* SOL MENÜ - CANLI KPI */}
      <aside
        className={`crystal-glass flex flex-col transition-all duration-500 ease-in-out z-20 shadow-2xl shadow-cyan-100/40 ${isSidebarOpen ? "w-[24rem] border-r border-white/80" : "w-0 opacity-0 overflow-hidden border-none"}`}
      >
        <div className="p-7 flex flex-col h-full min-w-[24rem]">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3 tilt-card">
              <div className="p-3 bg-gradient-to-br from-cyan-400 via-teal-400 to-emerald-400 rounded-2xl shadow-lg shadow-cyan-200 text-white">
                <BrainCircuit className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-extrabold text-slate-800 tracking-tight">
                  OmniPulse
                </h1>
                <p className="text-[10px] font-black text-cyan-500 uppercase tracking-widest mt-0.5">
                  Enterprise Core
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="p-2 bg-white hover:bg-cyan-50 rounded-xl text-slate-500 shadow-sm border border-white transition-all tilt-card"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>

          <button
            onClick={startNewChat}
            className="w-full flex items-center justify-center gap-2 px-5 py-4 bg-white hover:bg-cyan-50 text-cyan-600 font-bold rounded-2xl border border-white shadow-md shadow-cyan-100 tilt-card mb-6 group"
          >
            <PlusCircle className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />{" "}
            Yeni Oturum Başlat
          </button>

          {/* FULL CANLI KPI DASHBOARD */}
          <div className="flex-1 overflow-y-auto pr-2 space-y-4">
            <div className="flex items-center gap-2 px-1">
              <BarChart3 className="w-4 h-4 text-cyan-400" />
              <h3 className="text-[11px] font-bold text-cyan-600 uppercase tracking-widest">
                Sistem Telemetrisi
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/80 p-4 rounded-2xl border border-white shadow-sm flex flex-col tilt-card">
                <Database className="w-5 h-5 text-cyan-500 mb-2" />
                <span className="text-2xl font-black text-slate-700">
                  {kpiStats.docsIngested}
                </span>
                <span className="text-[10px] font-bold text-slate-500 uppercase">
                  Doküman
                </span>
              </div>
              <div className="bg-white/80 p-4 rounded-2xl border border-white shadow-sm flex flex-col tilt-card">
                <Activity className="w-5 h-5 text-emerald-500 mb-2" />
                <span className="text-2xl font-black text-slate-700">
                  {kpiStats.vectorChunks}
                </span>
                <span className="text-[10px] font-bold text-slate-500 uppercase">
                  Vektör
                </span>
              </div>
            </div>

            <div className="bg-white/80 p-4 rounded-2xl border border-white shadow-sm tilt-card space-y-3">
              <h4 className="text-[10px] font-bold text-slate-500 uppercase border-b border-slate-100 pb-2">
                Donanım & Servis Durumu
              </h4>
              {[
                { name: "CPU Core", icon: <Cpu className="w-4 h-4" /> },
                { name: "RAM (32GB)", icon: <HardDrive className="w-4 h-4" /> },
                {
                  name: "Ollama (Llama-3)",
                  icon: <BrainCircuit className="w-4 h-4" />,
                },
                { name: "PostgreSQL", icon: <Database className="w-4 h-4" /> },
                { name: "RabbitMQ", icon: <Network className="w-4 h-4" /> },
                { name: "pgvector", icon: <Server className="w-4 h-4" /> },
              ].map((s) => (
                <div
                  key={s.name}
                  className="flex justify-between items-center text-[12px] font-bold text-slate-700"
                >
                  <span className="flex items-center gap-2 text-slate-500">
                    {s.icon} {s.name}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_5px_rgba(52,211,153,0.8)] animate-pulse" />{" "}
                    Online
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* ANA SOHBET ALANI */}
      <main className="flex-1 flex flex-col h-full relative z-10 transition-all duration-300 bg-transparent overflow-hidden">
        {/* AI Status Orb */}
        <header className="px-8 py-5 flex items-center justify-between z-20 border-b border-white/60 relative bg-white/40 backdrop-blur-md shadow-sm">
          <div className="flex items-center gap-4">
            {!isSidebarOpen && (
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="p-2.5 bg-white text-cyan-600 rounded-xl shadow-sm tilt-card"
              >
                <Sidebar className="w-5 h-5" />
              </button>
            )}
            <h2 className="text-lg font-extrabold text-glow-fresh tracking-tight">
              Nöral Çalışma Alanı
            </h2>
          </div>

          <div className="flex items-center gap-3 px-5 py-2 bg-white/90 rounded-full border border-white shadow-md text-[11px] font-black tracking-widest text-slate-600 tilt-card transition-all">
            <span
              className={`w-3 h-3 rounded-full ${orb.color} ${aiStatus !== "idle" ? "animate-pulse" : ""}`}
            />
            {orb.label}
          </div>
        </header>

        {/*  RAG PIPELINE GÖRSELLEŞTİRMESİ */}
        {aiStatus !== "idle" && aiStatus !== "answering" && (
          <div className="absolute top-24 left-1/2 -translate-x-1/2 w-full max-w-4xl px-4 z-20 msg-pop">
            <div className="crystal-glass p-5 rounded-2xl flex items-center justify-between shadow-xl border-2 border-cyan-100">
              {[
                {
                  id: "question",
                  label: "Question",
                  icon: <User className="w-5 h-5" />,
                },
                {
                  id: "embedding",
                  label: "Embedding",
                  icon: <Database className="w-5 h-5" />,
                },
                {
                  id: "router",
                  label: "Router",
                  icon: <Network className="w-5 h-5" />,
                },
                {
                  id: "pgvector",
                  label: "pgvector",
                  icon: <Server className="w-5 h-5" />,
                },
                {
                  id: "retrieved",
                  label: "Retrieved",
                  icon: <FileSearch className="w-5 h-5" />,
                },
                {
                  id: "llm",
                  label: "LLM",
                  icon: <BrainCircuit className="w-5 h-5" />,
                },
              ].map((step, i, arr) => (
                <React.Fragment key={step.id}>
                  <div
                    className={`flex flex-col items-center gap-2 transition-all duration-300 ${aiStatus === step.id ? "text-emerald-600 scale-110 drop-shadow-md" : "text-slate-400 opacity-60"}`}
                  >
                    {step.icon}
                    <span className="text-[9px] uppercase font-bold tracking-widest">
                      {step.label}
                    </span>
                  </div>
                  {i < arr.length - 1 && (
                    <div className="flex-1 h-1 bg-slate-200 mx-3 rounded-full relative overflow-hidden">
                      {aiStatus === step.id && (
                        <div className="absolute inset-0 rag-flow-line" />
                      )}
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-4 md:px-8 pb-36 pt-6 relative z-10">
          <div className="max-w-4xl mx-auto space-y-10">
            {chatLog.map((msg, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"} msg-pop`}
              >
                {(msg.role === "user" || msg.role === "assistant") && (
                  <div
                    className={`flex gap-4 max-w-[90%] md:max-w-[85%] ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
                  >
                    {/* AI AVATAR & MIKRO ANIMASYONLAR */}
                    <div
                      className={`w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center shadow-lg border-2 mt-1 tilt-card transition-all ${msg.role === "user" ? "bg-white border-cyan-200 text-cyan-500" : `bg-white border-emerald-200 text-emerald-500 ${msg.isStreaming ? "avatar-wave border-emerald-400 bg-emerald-50 text-emerald-600" : ""}`}`}
                    >
                      {msg.role === "user" ? (
                        <User className="w-6 h-6" />
                      ) : (
                        <Bot className="w-6 h-6" />
                      )}
                    </div>

                    <div className="flex flex-col gap-2 w-full">
                      {msg.role === "assistant" && idx !== 0 && (
                        <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 uppercase tracking-widest pl-2">
                          <Sparkles className="w-3.5 h-3.5" /> OmniPulse AI Core
                        </div>
                      )}

                      {/* GLOW EFEKTLERİ */}
                      <div
                        className={`p-6 rounded-[1.5rem] text-[15px] leading-relaxed shadow-lg border tilt-card ${msg.role === "user" ? "bg-gradient-to-br from-cyan-400 to-blue-500 text-white border-transparent rounded-tr-md shadow-cyan-200" : `bg-white/95 text-slate-800 rounded-tl-md font-medium ${msg.isStreaming ? "neural-glow" : "border-white"}`}`}
                      >
                        {msg.content}
                        {/* CANLI TOKEN İMLECİ */}
                        {msg.isStreaming && (
                          <span className="inline-block w-2.5 h-4 ml-1 mb-[-2px] bg-emerald-500 shadow-[0_0_8px_#10b981] animate-pulse" />
                        )}
                      </div>

                      <div
                        className={`flex items-center gap-3 px-2 text-[11px] font-bold text-cyan-700/60 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                      >
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> {msg.timestamp}
                        </span>
                        {msg.metrics && (
                          <span className="flex items-center gap-1 text-cyan-600 bg-cyan-50 px-2.5 py-1 rounded-md border border-cyan-100 shadow-sm tilt-card">
                            <Zap className="w-3 h-3" /> {msg.metrics.latency}s{" "}
                            <span className="text-cyan-200 mx-1.5">|</span>~
                            {msg.metrics.speed} tok/s
                          </span>
                        )}
                        {msg.role === "assistant" && !msg.isStreaming && (
                          <button
                            onClick={() => handleCopy(msg.content, idx)}
                            className="flex items-center gap-1.5 hover:text-cyan-600 transition-colors cursor-pointer ml-2 bg-white/70 px-2 py-1 rounded-md border border-white shadow-sm tilt-card"
                          >
                            {copiedIndex === idx ? (
                              <Check className="w-3 h-3 text-emerald-500" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                            {copiedIndex === idx ? "Kopyalandı" : "Kopyala"}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {msg.role === "system" && (
                  <div className="w-full flex justify-center my-3">
                    <div
                      className={`flex items-center gap-3 px-5 py-3 rounded-2xl text-[13px] font-bold shadow-md bg-white/90 border tilt-card ${msg.status === "loading" ? "text-cyan-600 border-cyan-200" : msg.status === "success" ? "text-emerald-600 border-emerald-200" : "text-rose-600 border-rose-200"}`}
                    >
                      {msg.status === "loading" && (
                        <RefreshCw className="w-4 h-4 animate-spin" />
                      )}
                      {msg.status === "success" && (
                        <CheckCircle2 className="w-4 h-4" />
                      )}
                      {msg.content}
                      <span className="ml-3 text-[10px] opacity-60 font-bold bg-white px-2 py-0.5 rounded-md">
                        {msg.timestamp}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>
        </div>

        {/*  GİRDİ ALANI */}
        <div className="absolute bottom-6 left-0 w-full px-4 md:px-8 z-20">
          <div className="max-w-4xl mx-auto relative flex items-end gap-3">
            <div className="shrink-0 relative tilt-card mb-1">
              <input
                type="file"
                id="inline-file-upload"
                onChange={handleInlineUpload}
                disabled={isUploading || isChatLoading || aiStatus !== "idle"}
                className="hidden"
              />
              <label
                htmlFor="inline-file-upload"
                className={`flex items-center justify-center w-14 h-14 backdrop-blur-xl border-2 rounded-2xl shadow-xl cursor-pointer transition-all ${isUploading ? "bg-cyan-50 border-cyan-300 text-cyan-600" : "bg-white/95 border-white hover:border-cyan-300 text-cyan-500"}`}
              >
                {isUploading ? (
                  <RefreshCw className="w-6 h-6 animate-spin" />
                ) : (
                  <Paperclip className="w-6 h-6" />
                )}
              </label>
            </div>

            <form
              onSubmit={handleAskAI}
              className="flex-1 relative flex items-end crystal-glass rounded-[2rem] shadow-2xl transition-all focus-within:ring-4 focus-within:ring-cyan-200 focus-within:bg-white min-h-[64px] tilt-card"
            >
              <textarea
                ref={textareaRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Nöral ağa veri gönder (Shift + Enter: Alt satır)"
                rows="1"
                className="w-full bg-transparent text-slate-800 text-[16px] rounded-[2rem] pl-7 pr-20 py-5 focus:outline-none placeholder:text-cyan-700/40 font-semibold resize-none overflow-y-auto"
                style={{ maxHeight: "150px" }}
                disabled={isChatLoading || aiStatus !== "idle"}
              />
              <button
                type="submit"
                disabled={isChatLoading || !query.trim() || aiStatus !== "idle"}
                className="absolute right-2 bottom-2 p-3.5 bg-gradient-to-br from-cyan-400 to-emerald-400 text-white rounded-[1.25rem] tilt-card disabled:opacity-50 disabled:transform-none shadow-md hover:shadow-lg hover:shadow-cyan-400/40 transition-all"
              >
                <Send className="w-6 h-6" />
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
