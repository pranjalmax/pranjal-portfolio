// src/sections/PlaygroundSection.tsx

import React, { useState, useEffect, useRef } from "react";
import MagneticButton from "../components/MagneticButton";
import ScrollReveal from "../components/ScrollReveal";

// --- Types & Constants ---
type SignalMode = "ai-lab" | "build-stack" | "ml-research";

const MODE_LOGS: Record<SignalMode, string[]> = {
  "ai-lab": [
    "> Initializing RAG pipeline...",
    "> Loading vector store (Pinecone)...",
    "> Embedding user query (text-embedding-3-small)...",
    "> Retrieving top-k chunks...",
    "> Context Score: 0.92 (High Relevance)",
    "> Safety Guardrail: PASSED",
    "> Generating response...",
    "> Done.",
  ],
  "build-stack": [
    "> git push origin main",
    "> Triggering CI/CD pipeline...",
    "> Running tests (Jest)... PASS",
    "> Building Docker image...",
    "> Optimizing assets (Vite)...",
    "> Deploying to Edge Network...",
    "> Status: 200 OK (140ms)",
    "> Live.",
  ],
  "ml-research": [
    "> Loading dataset (HuggingFace)...",
    "> Pre-processing tokens...",
    "> Training Epoch 1/5... Loss: 0.45",
    "> Training Epoch 2/5... Loss: 0.32",
    "> Evaluating on test set...",
    "> Precision: 0.91 | Recall: 0.89",
    "> Model saved to registry.",
  ],
};

const MODE_COLORS: Record<SignalMode, string> = {
  "ai-lab": "text-sky-400",
  "build-stack": "text-cyan-400",
  "ml-research": "text-fuchsia-400",
};

// --- Helper Components ---

// 1. Token Visualizer
const TokenVisualizer: React.FC<{ text: string }> = ({ text }) => {
  const parts = text.match(/[\w]+|[^\w\s]|\s+/g) || [];
  return (
    <div className="font-mono text-[10px] leading-relaxed break-words bg-black/40 p-2 rounded border border-slate-800/60 min-h-[60px] max-h-[80px] overflow-y-auto custom-scroll">
      {parts.length === 0 && (
        <span className="text-slate-600 italic">Type above to see tokens...</span>
      )}
      {parts.map((part, i) => {
        const colors = [
          "bg-sky-500/20 text-sky-200",
          "bg-fuchsia-500/20 text-fuchsia-200",
          "bg-emerald-500/20 text-emerald-200",
          "bg-amber-500/20 text-amber-200",
        ];
        const isSpace = /^\s+$/.test(part);
        return (
          <span
            key={i}
            className={`${isSpace ? "bg-transparent" : colors[i % colors.length]
              } rounded-[2px] px-[1px] mx-[1px] inline-block`}
          >
            {part}
          </span>
        );
      })}
    </div>
  );
};

// 2. System Health Output
const SystemHealthVisualizer: React.FC<{
  text: string;
  temp: number;
  latency: number;
}> = ({ text, temp, latency }) => {
  const [display, setDisplay] = useState(text);
  const [isLagging, setIsLagging] = useState(false);

  useEffect(() => {
    setIsLagging(true);
    const delay = latency * 5; // amplify visual delay
    const timer = setTimeout(() => {
      // Apply temperature (randomness)
      if (temp > 0.1) {
        const chars = text.split("");
        const noisy = chars.map((c) => {
          if (c === " ") return c;
          // Higher temp = higher chance of glitch
          if (Math.random() < temp * 0.3) {
            const glitchChars = "!@#$%^&*()_+-=[]{}|;':,./<>?";
            return glitchChars[Math.floor(Math.random() * glitchChars.length)];
          }
          return c;
        });
        setDisplay(noisy.join(""));
      } else {
        setDisplay(text);
      }
      setIsLagging(false);
    }, delay);

    return () => clearTimeout(timer);
  }, [text, temp, latency]);

  return (
    <div className="font-mono text-[10px] leading-relaxed break-words bg-black/40 p-2 rounded border border-slate-800/60 min-h-[60px] flex items-center justify-center text-center relative">
      {isLagging && (
        <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-yellow-500 rounded-full animate-pulse" title="Network Lag" />
      )}
      <span className={isLagging ? "opacity-50 blur-[0.5px] transition-all" : "text-sky-300 transition-all"}>
        {display || "System ready."}
      </span>
    </div>
  );
};

// 3. Vector Search Visualizer (New)
const vectorNodes = [
  {
    id: 1,
    label: "Pricing DB",
    trigger: /price|cost|money|cheap|expensive|bill|pay/i,
  },
  {
    id: 2,
    label: "Tech Stack",
    trigger:
      /react|node|db|sql|stack|tech|code|dev|js|ts|front|back|api|cloud/i,
  },
  {
    id: 3,
    label: "Experience",
    trigger: /work|job|role|year|time|career|build|history|lead|senior/i,
  },
];

const VectorSearchVisualizer: React.FC<{ query: string }> = ({ query }) => {
  const [activeNode, setActiveNode] = useState<number | null>(null);
  const [similarity, setSimilarity] = useState(0);

  useEffect(() => {
    // Simple "semantic search" simulation
    const match = vectorNodes.find(n => n.trigger.test(query));
    if (match && query.length > 1) {
      setActiveNode(match.id);
      setSimilarity(0.85 + Math.random() * 0.14); // 0.85 - 0.99
    } else {
      setActiveNode(null);
      setSimilarity(0);
    }
  }, [query]);

  return (
    <div className="relative h-[120px] bg-black/40 rounded border border-slate-800/60 overflow-hidden flex items-center justify-around px-4">
      {/* Background Grid */}
      <div className="absolute inset-0 z-0 opacity-10"
        style={{ backgroundImage: 'radial-gradient(circle, #333 1px, transparent 1px)', backgroundSize: '20px 20px' }}
      />

      {/* Scanning Beam (Animation) */}
      <div className="absolute h-full w-[2px] bg-sky-500/50 shadow-[0_0_15px_rgba(56,189,248,0.8)] left-0 animate-[scan_3s_linear_infinite] z-0 blur-[1px]" />

      {/* Nodes */}
      {vectorNodes.map((node) => {
        const isActive = activeNode === node.id;
        return (
          <div key={node.id} className={`z-10 flex flex-col items-center gap-2 transition-all duration-500 ${isActive ? 'scale-110' : 'opacity-60 scale-90'}`}>
            <div className={`w-3 h-3 md:w-4 md:h-4 rounded-full border-2 transition-all duration-300 ${isActive ? 'bg-sky-400 border-sky-200 shadow-[0_0_15px_rgba(56,189,248,1)]' : 'bg-slate-800 border-slate-600'}`} />
            <div className={`text-[9px] uppercase tracking-wider font-semibold ${isActive ? 'text-sky-300' : 'text-slate-500'}`}>
              {node.label}
            </div>
            {isActive && (
              <div className="text-[8px] bg-slate-900 border border-sky-500/30 text-sky-400 px-1.5 py-0.5 rounded shadow-lg">
                {(similarity * 100).toFixed(1)}% Match
              </div>
            )}
          </div>
        );
      })}

      <style>{`
        @keyframes scan {
          0% { left: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { left: 100%; opacity: 0; }
        }
      `}</style>
    </div>
  );
};


const PlaygroundSection: React.FC = () => {
  // --- Console State ---
  const [mode, setMode] = useState<SignalMode>("ai-lab");
  const [logs, setLogs] = useState<string[]>([]);
  const [logIndex, setLogIndex] = useState(0);

  // --- Stack Signals State ---
  const [activeTag, setActiveTag] = useState("RAG & Retrieval");

  // --- Token Logic State ---
  const [tokenInput, setTokenInput] = useState(
    "AI engineering is about systems."
  );

  // --- System Health State ---
  const [healthInput, setHealthInput] = useState("Test System Stability");
  const [temp, setTemp] = useState(0);
  const [latency, setLatency] = useState(10);

  // --- Vector Search State ---
  const [vectorQuery, setVectorQuery] = useState("");

  // --- Prompt Kit State ---
  const [copiedPrompt, setCopiedPrompt] = useState<string | null>(null);

  // Console: Reset logs when mode changes
  useEffect(() => {
    setLogs([]);
    setLogIndex(0);
  }, [mode]);

  // Console: Stream logs
  useEffect(() => {
    const targetLogs = MODE_LOGS[mode];
    if (logIndex < targetLogs.length) {
      const timeout = setTimeout(() => {
        setLogs((prev) => [...prev, targetLogs[logIndex]]);
        setLogIndex((prev) => prev + 1);
      }, 600);
      return () => clearTimeout(timeout);
    }
  }, [logIndex, mode]);

  // Console: Auto-scroll
  const consoleContainerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (consoleContainerRef.current) {
      consoleContainerRef.current.scrollTop =
        consoleContainerRef.current.scrollHeight;
    }
  }, [logs]);

  // Token Logic
  const estTokens = Math.ceil(tokenInput.length / 4);
  const costGPT4 = (estTokens / 1000) * 0.005;
  const costClaude = (estTokens / 1000) * 0.003;

  const prompts = [
    `What did Pranjal build for hallucination and guardrails?`,
    `How does Pranjal design RAG systems for real clients?`,
    `Walk me through Pranjal's production stack choices.`,
    `Summarize Pranjal's most relevant work for an AI engineer role.`,
  ];

  const handlePromptClick = async (p: string) => {
    setCopiedPrompt(p);
    try {
      await navigator.clipboard.writeText(p);
    } catch {
      // ignore
    }
    setTimeout(() => setCopiedPrompt(null), 1600);
  };

  const tags = [
    "RAG & Retrieval",
    "Guardrails & Evals",
    "Voice & Agents",
    "ServiceNow & Workflows",
    "APIs & Infra",
    "SQL & Data",
  ];

  return (
    <section id="playground" className="pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4">
        <ScrollReveal>
          <h2 className="text-2xl md:text-3xl font-semibold text-slate-50 mb-3">
            Playground
          </h2>
          <p className="text-[12px] md:text-[13px] text-slate-400 mb-6 max-w-2xl">
            A small, practical lab. I use this space to simulate system components
            and visualize the "invisible" parts of AI engineering.
          </p>
        </ScrollReveal>

        {/* Layout: Vertical Stack of Rows */}
        <div className="flex flex-col gap-4">

          {/* Row 1: System Console (Full Width) */}
          <ScrollReveal delay={0.1} width="100%">
            <div className="h-full min-h-[200px] rounded-2xl border border-slate-800/80 bg-[#0c1220] p-4 flex flex-col gap-3 shadow-[0_16px_40px_rgba(15,23,42,0.82)] relative overflow-hidden group">
              {/* Header */}
              <div className="flex items-center justify-between z-10">
                <div className="text-[10px] uppercase tracking-[0.16em] text-slate-500 font-semibold">
                  System Console
                </div>
                <div className="flex gap-1.5">
                  {(["ai-lab", "build-stack", "ml-research"] as SignalMode[]).map(
                    (m) => (
                      <button
                        key={m}
                        onClick={() => setMode(m)}
                        className={`w-2.5 h-2.5 rounded-full transition-all ${mode === m
                          ? logIndex < MODE_LOGS[m].length
                            ? "animate-pulse " +
                            (m === "ai-lab"
                              ? "bg-sky-400"
                              : m === "build-stack"
                                ? "bg-cyan-400"
                                : "bg-fuchsia-400")
                            : m === "ai-lab"
                              ? "bg-sky-500"
                              : m === "build-stack"
                                ? "bg-cyan-500"
                                : "bg-fuchsia-500"
                          : "bg-slate-700 hover:bg-slate-600"
                          }`}
                        title={`Switch to ${m}`}
                      />
                    )
                  )}
                </div>
              </div>
              {/* Console Window */}
              <div
                ref={consoleContainerRef}
                className="
                  flex-1 rounded-lg bg-black/60 border border-slate-800/60
                  p-3 font-mono text-[10px] md:text-[11px] leading-relaxed
                  shadow-inner overflow-y-auto custom-scroll
                  relative
                "
              >
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-0 bg-[size:100%_2px,3px_100%] opacity-20" />
                <div className="relative z-10 flex flex-col gap-1">
                  <div className="text-slate-500 mb-2">
                    // Mode: <span className="text-slate-300">{mode}</span>
                  </div>
                  {logs.map((line, i) => (
                    <div key={i} className={`${MODE_COLORS[mode]}`}>
                      {line}
                    </div>
                  ))}
                  {logIndex < MODE_LOGS[mode].length && (
                    <div className={`${MODE_COLORS[mode]} animate-pulse`}>_</div>
                  )}
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Row 2: Token Logic & System Health */}
          <div className="grid gap-4 md:grid-cols-2">
            <ScrollReveal delay={0.2} width="100%">
              <div className="h-full min-h-[220px] rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4 flex flex-col gap-3 shadow-[0_16px_40px_rgba(15,23,42,0.6)]">
                <div className="flex items-center justify-between">
                  <div className="text-[10px] uppercase tracking-[0.16em] text-emerald-400 font-semibold">
                    Token Logic
                  </div>
                  <div className="text-[9px] bg-emerald-500/10 text-emerald-300 px-1.5 py-0.5 rounded border border-emerald-500/30">
                    Pricing
                  </div>
                </div>
                <p className="text-[10px] text-slate-400 leading-snug">
                  LLMs process "tokens", not words. See the split & cost.
                </p>
                <div className="flex-1 flex flex-col gap-2">
                  <input
                    value={tokenInput}
                    onChange={(e) => setTokenInput(e.target.value)}
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-lg p-2 text-[10px] text-slate-300 focus:outline-none focus:border-emerald-500/50 h-9"
                    placeholder="Type to count tokens..."
                  />
                  <TokenVisualizer text={tokenInput} />
                  <div className="grid grid-cols-3 gap-2 mt-auto">
                    <div className="bg-slate-900/40 rounded p-1.5 border border-slate-800 flex flex-col justify-center">
                      <div className="text-[8px] text-slate-500 uppercase">Tokens</div>
                      <div className="text-emerald-400 font-mono text-xs font-bold">{estTokens}</div>
                    </div>
                    <div className="bg-slate-900/40 rounded p-1.5 border border-slate-800 flex flex-col justify-center">
                      <div className="text-[8px] text-slate-500 uppercase">GPT-4o</div>
                      <div className="text-slate-300 font-mono text-[9px] font-semibold">${costGPT4.toFixed(5)}</div>
                    </div>
                    <div className="bg-slate-900/40 rounded p-1.5 border border-slate-800 flex flex-col justify-center">
                      <div className="text-[8px] text-slate-500 uppercase">Claude</div>
                      <div className="text-slate-300 font-mono text-[9px] font-semibold">${costClaude.toFixed(5)}</div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.25} width="100%">
              <div className="h-full min-h-[220px] rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4 flex flex-col gap-3 shadow-[0_16px_40px_rgba(15,23,42,0.6)]">
                <div className="flex items-center justify-between">
                  <div className="text-[10px] uppercase tracking-[0.16em] text-red-400 font-semibold">
                    System Health
                  </div>
                  <div className="text-[9px] bg-red-500/10 text-red-300 px-1.5 py-0.5 rounded border border-red-500/30">
                    Ops
                  </div>
                </div>
                <p className="text-[10px] text-slate-400 leading-snug">
                  Simulate chaos. High "Temp" adds noise, "Latency" adds lag.
                </p>
                <div className="flex-1 flex flex-col gap-3">
                  <SystemHealthVisualizer text={healthInput} temp={temp} latency={latency} />
                  <div className="space-y-3 mt-1">
                    <input
                      value={healthInput}
                      onChange={(e) => setHealthInput(e.target.value)}
                      className="w-full bg-slate-900/50 border border-slate-700 rounded-lg p-2 text-[10px] text-slate-300 focus:outline-none focus:border-red-500/50 h-8"
                      placeholder="Type system status..."
                    />
                    <div className="space-y-1">
                      <div className="flex justify-between text-[9px] text-slate-400">
                        <span>Temperature (Chaos: {temp.toFixed(1)})</span>
                        <span>Latency: {latency}ms</span>
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="range" min="0" max="2" step="0.1"
                          value={temp} onChange={(e) => setTemp(parseFloat(e.target.value))}
                          className="w-1/2 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-red-500"
                        />
                        <input
                          type="range" min="0" max="500" step="10"
                          value={latency} onChange={(e) => setLatency(parseInt(e.target.value))}
                          className="w-1/2 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-yellow-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Row 3: Vector Search (New - Full Width) */}
          <ScrollReveal delay={0.28} width="100%">
            <div className="h-full min-h-[180px] rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4 flex flex-col gap-3 shadow-[0_16px_40px_rgba(15,23,42,0.6)]">
              <div className="flex items-center justify-between">
                <div className="text-[10px] uppercase tracking-[0.16em] text-purple-400 font-semibold">
                  Vector Search Visualizer
                </div>
                <div className="text-[9px] bg-purple-500/10 text-purple-300 px-1.5 py-0.5 rounded border border-purple-500/30">
                  Retrieval
                </div>
              </div>
              <p className="text-[10px] text-slate-400 leading-snug">
                RAG in action: Type to scan the "Vector Space" and find the nearest semantic node.
              </p>
              <div className="flex flex-col md:flex-row gap-4 flex-1">
                <div className="flex flex-col gap-2 w-full md:w-1/3">
                  <input
                    value={vectorQuery}
                    onChange={(e) => setVectorQuery(e.target.value)}
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-lg p-2 text-[10px] text-slate-300 focus:outline-none focus:border-purple-500/50 h-9"
                    placeholder="Type query (e.g., 'tech stack')..."
                  />
                  <div className="text-[9px] text-slate-500 italic">
                    Try: "price", "work", "tech", "react"
                  </div>
                </div>
                <div className="w-full md:w-2/3 h-full">
                  <VectorSearchVisualizer query={vectorQuery} />
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Row 4: Prompt Kit & Stack Signals */}
          <div className="grid gap-4 md:grid-cols-2">
            <ScrollReveal delay={0.3} width="100%">
              <div className="h-full rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4 flex flex-col gap-2 shadow-[0_16px_40px_rgba(15,23,42,0.6)]">
                <div className="text-[10px] uppercase tracking-[0.16em] text-cyan-400 font-semibold">
                  Project questions
                </div>
                <div className="flex-1 flex flex-col justify-center gap-2">
                  <p className="text-[10px] text-slate-400 mb-1">
                    Copy a question for your email.
                  </p>
                  {prompts.slice(0, 3).map((p) => (
                    <MagneticButton
                      key={p}
                      onClick={() => handlePromptClick(p)}
                      className="text-left text-[9px] px-2 py-1.5 rounded-lg bg-slate-900/85 border border-slate-700/80 hover:border-sky-400/70 hover:bg-slate-900/100 transition-all"
                      innerClassName="group flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 shrink-0 rounded-full bg-sky-400 group-hover:shadow-[0_0_10px_rgba(56,189,248,0.9)]" />
                      <span className="text-slate-300 group-hover:text-sky-100 truncate">
                        {p}
                      </span>
                    </MagneticButton>
                  ))}
                  {copiedPrompt && (
                    <div className="text-[8px] text-sky-400 mt-1">
                      Copied!
                    </div>
                  )}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.35} width="100%">
              <div className="h-full rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4 flex flex-col gap-3 shadow-[0_16px_40px_rgba(15,23,42,0.6)]">
                <div className="text-[10px] uppercase tracking-[0.16em] text-orange-300 font-semibold">
                  Stack Signals
                </div>
                <div className="flex-1 flex flex-col">
                  <p className="text-[10px] text-slate-400 mb-2">
                    My biased take on layers.
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {tags.slice(0, 5).map((tag, idx) => {
                      const colors = ["bg-sky-500", "bg-emerald-400", "bg-fuchsia-400", "bg-cyan-400", "bg-amber-400"];
                      return (
                        <MagneticButton
                          key={tag}
                          onMouseEnter={() => setActiveTag(tag)}
                          className="px-2 py-1 rounded-full bg-slate-900/85 border border-slate-700/85 text-[9px] text-slate-300 hover:text-sky-50 hover:border-sky-500/60 transition-all"
                          innerClassName="flex items-center gap-1.5"
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${colors[idx % colors.length]}`} />
                          {tag}
                        </MagneticButton>
                      );
                    })}
                  </div>
                  <p className="text-[9px] text-slate-300 leading-relaxed mt-auto h-[35px] overflow-hidden">
                    {activeTag === "RAG & Retrieval" && "Retrieval is the new memory."}
                    {activeTag === "Guardrails & Evals" && "Evals are 2025 unit tests."}
                    {activeTag === "Voice & Agents" && "Low-latency voice is magic."}
                    {activeTag === "ServiceNow & Workflows" && "AI triggers workflows."}
                    {activeTag === "APIs & Infra" && "Boring infra = bold AI."}
                    {activeTag === "SQL & Data" && "SQL is still king."}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlaygroundSection;
