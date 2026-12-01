"use client";

import { useState, useMemo } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { promptsData, promptCategories, PromptItem } from "@/data/prompts";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Sparkles,
  Copy,
  Check,
  SlidersHorizontal,
  ArrowRight,
  Cpu,
  Layers,
  Terminal,
  BookOpen,
  X,
  Share2,
  Lightbulb,
} from "lucide-react";

export default function PromptsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Prompts");
  const [searchQuery, setSearchQuery] = useState("");
  const [activePrompt, setActivePrompt] = useState<PromptItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Dynamic variable state for active interactive prompt
  const [variableValues, setVariableValues] = useState<Record<string, string>>({});

  // Filtered prompts
  const filteredPrompts = useMemo(() => {
    return promptsData.filter((prompt) => {
      const matchesCategory =
        selectedCategory === "All Prompts" || prompt.category === selectedCategory;
      const matchesSearch =
        searchQuery.trim() === "" ||
        prompt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prompt.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prompt.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Open prompt modal and initialize variables
  const handleOpenPrompt = (prompt: PromptItem) => {
    setActivePrompt(prompt);
    const initialVars: Record<string, string> = {};
    prompt.variables.forEach((v) => {
      initialVars[v.key] = v.defaultValue;
    });
    setVariableValues(initialVars);
  };

  // Compile prompt with variables
  const getCompiledPrompt = (prompt: PromptItem, vars: Record<string, string>) => {
    let result = prompt.template;
    prompt.variables.forEach((v) => {
      const val = vars[v.key] ?? v.defaultValue;
      result = result.replaceAll(`{{${v.key}}}`, val);
    });
    return result;
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-32 pb-24 bg-background min-h-screen">
        <div className="container mx-auto px-6 max-w-7xl">
          
          {/* Header / Hero */}
          <div className="max-w-3xl mb-12">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent-blue/10 text-accent-blue text-xs font-mono font-medium mb-5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Interactive Prompt Engineering Hub
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-primary mb-5 tracking-tight"
            >
              Production-Grade Prompt Library
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-secondary leading-relaxed"
            >
              Battle-hardened, dynamic prompts engineered for data science, applied AI agents, and software architecture. Fill dynamic parameters in real-time and copy ready-to-execute templates.
            </motion.p>
          </div>

          {/* Search & Categories Bar */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10 pb-6 border-b border-border">
            {/* Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
              {promptCategories.map((cat) => {
                const count =
                  cat === "All Prompts"
                    ? promptsData.length
                    : promptsData.filter((p) => p.category === cat).length;
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all flex items-center gap-2 ${
                      active
                        ? "bg-primary text-white shadow-sm"
                        : "bg-white text-secondary hover:text-primary hover:bg-gray-100 border border-border"
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                        active ? "bg-white/20 text-white" : "bg-gray-100 text-secondary"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative min-w-[280px]">
              <Search className="w-4 h-4 text-secondary absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search prompts, tags, models..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white rounded-full border border-border text-sm text-primary placeholder:text-secondary/70 focus:outline-none focus:ring-2 focus:ring-accent-blue/30 focus:border-accent-blue transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-secondary hover:text-primary text-xs"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Prompts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
            {filteredPrompts.map((prompt, index) => {
              const compiled = getCompiledPrompt(
                prompt,
                prompt.variables.reduce((acc, v) => ({ ...acc, [v.key]: v.defaultValue }), {})
              );

              return (
                <motion.div
                  key={prompt.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="group bg-white rounded-3xl border border-border p-6 flex flex-col justify-between hover:shadow-md hover:border-accent-blue/40 transition-all duration-300 relative"
                >
                  <div>
                    {/* Top Badges */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-[11px] font-mono font-medium text-accent-blue bg-accent-blue/10 px-2.5 py-1 rounded-full">
                        {prompt.category}
                      </span>
                      <span className="text-[11px] font-mono font-medium text-secondary bg-gray-100 px-2.5 py-0.5 rounded-full border border-border/60">
                        {prompt.difficulty}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-heading font-bold text-primary mb-2.5 group-hover:text-accent-blue transition-colors leading-snug">
                      {prompt.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-secondary mb-5 leading-relaxed line-clamp-3">
                      {prompt.description}
                    </p>

                    {/* Dynamic Variable Hint */}
                    <div className="flex items-center gap-2 mb-4 text-xs font-mono text-secondary bg-gray-50 p-2.5 rounded-xl border border-border/50">
                      <SlidersHorizontal className="w-3.5 h-3.5 text-accent-blue shrink-0" />
                      <span>{prompt.variables.length} Dynamic Variables Available</span>
                    </div>

                    {/* Models compatibility */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {prompt.models.slice(0, 3).map((model) => (
                        <span
                          key={model}
                          className="text-[10px] font-mono text-secondary px-2 py-0.5 rounded-md bg-gray-100/70 border border-border/40"
                        >
                          {model}
                        </span>
                      ))}
                      {prompt.models.length > 3 && (
                        <span className="text-[10px] font-mono text-secondary px-1.5 py-0.5">
                          +{prompt.models.length - 3}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-border flex items-center justify-between gap-2">
                    <button
                      onClick={() => handleOpenPrompt(prompt)}
                      className="px-4 py-2 bg-primary text-white rounded-full text-xs font-medium hover:bg-accent-blue transition-colors flex items-center gap-1.5 shadow-xs"
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" />
                      <span>Customize & Run</span>
                    </button>

                    <button
                      onClick={() => handleCopy(compiled, prompt.id)}
                      className={`p-2.5 rounded-full border transition-all text-xs font-medium flex items-center gap-1.5 ${
                        copiedId === prompt.id
                          ? "bg-success text-white border-success"
                          : "bg-white text-secondary hover:text-primary hover:bg-gray-50 border-border"
                      }`}
                      title="Quick Copy Default Template"
                    >
                      {copiedId === prompt.id ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span className="text-[11px] pr-1">Copied</span>
                        </>
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Interactive Modal / Drawer */}
          <AnimatePresence>
            {activePrompt && (
              <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10">
                {/* Backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setActivePrompt(null)}
                  className="absolute inset-0 bg-primary/60 backdrop-blur-sm"
                />

                {/* Modal Container */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 20 }}
                  transition={{ duration: 0.25 }}
                  className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl border border-border flex flex-col max-h-[90vh] overflow-hidden z-10"
                >
                  {/* Modal Header */}
                  <div className="px-6 py-5 border-b border-border flex items-start justify-between gap-4 bg-gray-50/70">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-mono font-medium text-accent-blue bg-accent-blue/10 px-2.5 py-0.5 rounded-full">
                          {activePrompt.category}
                        </span>
                        <span className="text-xs font-mono text-secondary bg-white px-2.5 py-0.5 rounded-full border border-border">
                          {activePrompt.badge}
                        </span>
                      </div>
                      <h2 className="text-2xl md:text-3xl font-heading font-bold text-primary">
                        {activePrompt.title}
                      </h2>
                    </div>

                    <button
                      onClick={() => setActivePrompt(null)}
                      className="w-9 h-9 rounded-full bg-white border border-border flex items-center justify-center text-secondary hover:text-primary hover:bg-gray-100 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Modal Body: Split view (Variables on Left, Live Prompt on Right) */}
                  <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border">
                    {/* Left: Dynamic Variables Customizer */}
                    <div className="lg:col-span-5 p-6 bg-white space-y-6 overflow-y-auto max-h-[60vh] lg:max-h-none">
                      <div>
                        <div className="flex items-center gap-2 text-primary font-heading font-bold text-base mb-1">
                          <SlidersHorizontal className="w-4 h-4 text-accent-blue" />
                          <span>Dynamic Parameters</span>
                        </div>
                        <p className="text-xs text-secondary">
                          Customize these variables. The prompt on the right updates instantly in real time.
                        </p>
                      </div>

                      <div className="space-y-4">
                        {activePrompt.variables.map((v) => (
                          <div key={v.key} className="space-y-1.5">
                            <label className="block text-xs font-mono font-semibold text-primary">
                              {v.label}
                            </label>
                            {v.key === "SCHEMA_INFO" || v.key === "CURRENT_QUERY" ? (
                              <textarea
                                rows={3}
                                value={variableValues[v.key] ?? v.defaultValue}
                                onChange={(e) =>
                                  setVariableValues((prev) => ({
                                    ...prev,
                                    [v.key]: e.target.value,
                                  }))
                                }
                                placeholder={v.placeholder}
                                className="w-full p-2.5 rounded-xl border border-border bg-gray-50/50 text-xs font-mono text-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent-blue/30 focus:border-accent-blue transition-all"
                              />
                            ) : (
                              <input
                                type="text"
                                value={variableValues[v.key] ?? v.defaultValue}
                                onChange={(e) =>
                                  setVariableValues((prev) => ({
                                    ...prev,
                                    [v.key]: e.target.value,
                                  }))
                                }
                                placeholder={v.placeholder}
                                className="w-full px-3 py-2 rounded-xl border border-border bg-gray-50/50 text-xs text-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent-blue/30 focus:border-accent-blue transition-all"
                              />
                            )}
                            {v.description && (
                              <p className="text-[11px] text-secondary">{v.description}</p>
                            )}
                          </div>
                        ))}
                      </div>

                      {/* Best Practice Tips */}
                      <div className="pt-4 border-t border-border">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-primary mb-2">
                          <Lightbulb className="w-3.5 h-3.5 text-accent-blue" />
                          <span>Tips for Maximum Accuracy</span>
                        </div>
                        <ul className="space-y-1.5">
                          {activePrompt.tips.map((tip, idx) => (
                            <li key={idx} className="text-xs text-secondary flex items-start gap-1.5">
                              <span className="text-accent-blue font-bold">•</span>
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Right: Live Compiled Prompt Preview */}
                    <div className="lg:col-span-7 p-6 bg-gray-900 text-gray-100 flex flex-col justify-between overflow-y-auto max-h-[60vh] lg:max-h-none font-mono">
                      <div className="mb-4 flex items-center justify-between pb-3 border-b border-gray-800">
                        <div className="flex items-center gap-2">
                          <Terminal className="w-4 h-4 text-accent-blue" />
                          <span className="text-xs font-semibold text-gray-300 tracking-wider uppercase">
                            Compiled System Prompt
                          </span>
                        </div>
                        <span className="text-[11px] text-gray-400">
                          Ready for LLM Input
                        </span>
                      </div>

                      <div className="flex-1 overflow-y-auto max-h-[450px] pr-2">
                        <pre className="text-xs leading-relaxed text-gray-200 whitespace-pre-wrap font-mono selection:bg-accent-blue selection:text-white">
                          {getCompiledPrompt(activePrompt, variableValues)}
                        </pre>
                      </div>

                      {/* Copy Action Bar inside Modal */}
                      <div className="pt-4 mt-4 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-3">
                        <div className="flex items-center gap-2 text-xs text-gray-400">
                          <Cpu className="w-3.5 h-3.5 text-accent-blue" />
                          <span>Recommended for Claude 3.5 Sonnet & GPT-4o</span>
                        </div>

                        <button
                          onClick={() =>
                            handleCopy(
                              getCompiledPrompt(activePrompt, variableValues),
                              activePrompt.id
                            )
                          }
                          className={`w-full sm:w-auto px-6 py-2.5 rounded-full text-xs font-medium flex items-center justify-center gap-2 transition-all ${
                            copiedId === activePrompt.id
                              ? "bg-success text-white shadow-md shadow-success/20"
                              : "bg-accent-blue text-white hover:bg-blue-600 shadow-md shadow-accent-blue/20"
                          }`}
                        >
                          {copiedId === activePrompt.id ? (
                            <>
                              <Check className="w-4 h-4" />
                              <span>Copied to Clipboard!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-4 h-4" />
                              <span>Copy Compiled Prompt</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* Submission / Collaboration Card */}
          <div className="bg-white rounded-3xl border border-border p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
            <div className="max-w-2xl">
              <span className="text-xs font-mono font-medium text-accent-blue bg-accent-blue/10 px-3 py-1 rounded-full mb-3 inline-block">
                Open Collaboration
              </span>
              <h3 className="text-2xl font-heading font-bold text-primary mb-2">
                Have a specialized prompt workflow?
              </h3>
              <p className="text-secondary text-sm leading-relaxed">
                We are actively curating and stress-testing new production prompt templates for machine learning pipelines, local LLMs, and data automation. Share yours to feature it here.
              </p>
            </div>
            <a
              href="https://wa.me/252611110008"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-primary text-white rounded-full text-sm font-medium hover:bg-accent-blue transition-colors whitespace-nowrap flex items-center gap-2 shrink-0 shadow-sm"
            >
              <span>Share Prompt Workflow</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}

