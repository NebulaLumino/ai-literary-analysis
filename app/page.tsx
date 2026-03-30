"use client";

import { useState } from "react";

export default function LiteraryAnalysis() {
  const [text, setText] = useState("");
  const [mode, setMode] = useState("full");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"form" | "output">("form");

  const handleGenerate = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setOutput("");
    setActiveTab("output");

    const modePrompt = mode === "full" ? "Full literary analysis: devices, themes, context, interpretation, historical grounding" : mode === "poetry" ? "Deep poetry analysis: meter, form, imagery, sound, emotional arc, line-by-line interpretation" : "Thematic deep-dive: extract and explore the core themes, philosophical implications, and what the work reveals about the human condition";

    const prompt = `You are an expert literary critic, poet, and scholar of world literature. Perform a rigorous literary analysis on the following text.

## The Text
${text}

## Analysis Mode
${modePrompt}

## Generate ALL of the following sections:

### TEXTUAL OVERVIEW
[A brief summary of what the text is doing — its type (poem, prose, passage from a novel), its apparent intent, and its immediate effect on the reader. Be specific and precise.]

### LITERARY DEVICES & TECHNIQUES
[Identify and analyze 6-10 literary devices present in the text. For each:]
- **Device name**
- **Where it appears** (cite specific lines or passages)
- **How it functions** (what effect does it create?)
- **Why it matters** (what would be lost without it?)

[Cover wherever applicable: metaphor, simile, alliteration, assonance, consonance, enjambment, caesura, imagery (visual/auditory/kinesthetic/olfactory), symbolism, irony (verbal/dramatic/situational), juxtaposition, paradox, anaphora, epistrophe, hyperbole, litotes, synecdoche, metonymy, pathetic fallacy, allusion, tone shifts, register shifts, narrative voice, imagery patterns]

### THEMATIC ANALYSIS
[Identify 3-5 core themes. For each:]
- **The theme** (stated in a sentence)
- **How the text develops it** (specific evidence)
- **Why this theme matters** (its universal human significance)
- **How it connects to other themes in the work**

### STRUCTURAL ANALYSIS
[Analyze the structure — what holds it together architecturally:]
- For poetry: stanza form, line length, rhyme scheme (if any), meter, overall shape on the page
- For prose: scene construction, point of view, pacing, paragraph architecture
- What does the structure contribute to the meaning?

### SOUND & RHYTHM (for poetry)
[If this is poetry, analyze the sonic landscape:]
- Meter and foot (iambic, trochaic, etc.)
- Rhyme scheme and its effect
- Alliteration, assonance, consonance patterns
- How sound reinforces or ironizes meaning

### HISTORICAL & CULTURAL CONTEXT
[What do we need to know about when and where this was written? What historical, cultural, or biographical context illuminates the text? If the author is identifiable, what biographical context matters?]

### INTERPRETATION & CRITICAL READING
[Offer a substantive interpretive reading — not just "what does it mean" but "how should we read it and why." What is the text doing at its most ambitious level? What tensions or ambiguities does it contain that different readers might resolve differently?]

### THE CRUCIAL LINE / PASSAGE
[Identify the single most important line, stanza, or passage — the one everything else points toward. Analyze it in depth. What is concentrated here?]

### CONNECTIONS TO THE BROADER CANON
[How does this text connect to broader literary traditions, movements, or conversations? Romanticism? Modernism? Which other writers does it speak to or against?]

Use markdown. Be a rigorous close reader. Use specific textual evidence for every claim.`;
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt }) });
      const data = await res.json();
      setOutput(data.result || "No response generated.");
    } catch { setOutput("Error connecting to generation service."); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-2xl">📚</div>
            <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
              Literary Analysis Engine
            </h1>
          </div>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            Paste a poem or literary passage and receive deep analysis — devices, themes, historical context, and interpretation.
          </p>
        </div>

        <div className="flex gap-1 bg-gray-800/50 rounded-xl p-1 mb-6 max-w-md mx-auto border border-gray-700">
          {(["form", "output"] as const).map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab ? "bg-orange-500/20 text-orange-400 border border-orange-500/40" : "text-gray-400 hover:text-gray-200"}`}>
              {tab === "form" ? "📝 Input" : "📖 Output"}
            </button>
          ))}
        </div>

        {activeTab === "form" && (
          <div className="space-y-5 max-w-2xl mx-auto">
            <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700">
              <label className="block text-sm font-medium text-gray-300 mb-2">Poem or Literary Passage</label>
              <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Paste your poem, literary passage, or excerpt here for analysis..." rows={8} className="w-full bg-gray-900/80 border border-gray-600 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-orange-500/60 focus:ring-1 focus:ring-orange-500/30 transition-all resize-none font-mono" />
            </div>

            <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700">
              <label className="block text-sm font-medium text-gray-300 mb-3">Analysis Mode</label>
              <div className="grid grid-cols-3 gap-2">
                {[{ value: "full", label: "📖 Full Analysis", desc: "Complete breakdown" }, { value: "poetry", label: "🎭 Poetry Deep", desc: "Form & sound" }, { value: "themes", label: "💭 Themes", desc: "Philosophical focus" }].map((opt) => (
                  <button key={opt.value} onClick={() => setMode(opt.value)} className={`py-2 px-3 rounded-xl border text-xs transition-all ${mode === opt.value ? "border-orange-500/60 bg-orange-500/10 text-orange-400" : "border-gray-600 bg-gray-900/60 text-gray-400 hover:border-gray-500"}`}>
                    <div className="font-medium">{opt.label}</div>
                    <div className="mt-1 opacity-70">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <button onClick={handleGenerate} disabled={!text.trim() || loading} className="w-full py-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-orange-500/20 to-orange-600/20 border border-orange-500/50 text-orange-400 hover:from-orange-500/30 hover:to-orange-600/30 disabled:opacity-40 disabled:cursor-not-allowed transition-all">
              {loading ? "⟳ Analyzing literary text..." : "📚 Analyze Text"}
            </button>
          </div>
        )}

        {activeTab === "output" && (
          <div className="max-w-3xl mx-auto">
            {loading ? (
              <div className="bg-gray-800/50 rounded-2xl p-12 border border-gray-700 text-center">
                <div className="text-4xl mb-4 animate-pulse">📚</div>
                <p className="text-gray-400 text-sm">Reading closely, building interpretation...</p>
              </div>
            ) : output ? (
              <div className="bg-gray-800/50 rounded-2xl border border-gray-700">
                <div className="p-6"><div className="text-gray-100 leading-relaxed whitespace-pre-wrap font-mono text-xs" style={{ fontFamily: "monospace" }}>{output}</div></div>
                <div className="px-6 pb-4"><button onClick={() => setActiveTab("form")} className="text-xs text-gray-500 hover:text-gray-300 transition-colors">← New analysis</button></div>
              </div>
            ) : (
              <div className="text-center text-gray-600 py-16 text-sm">Your literary analysis will appear here...</div>
            )}
          </div>
        )}
        <p className="text-center text-gray-600 text-xs mt-8">Powered by DeepSeek · Cycle 49 · Literature</p>
      </div>
    </div>
  );
}
