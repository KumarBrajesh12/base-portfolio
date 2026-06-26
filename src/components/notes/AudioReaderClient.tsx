'use client';

import React, { useState, useEffect } from 'react';
import { FileText, Clipboard, Sparkles, BookOpen, Loader2, PlayCircle } from 'lucide-react';
import AudioTextReader from '../ui/AudioTextReader';
import { stripMarkdown } from '@/lib/markdownStripper';

// Props
interface TopicMeta {
  title: string;
  category: string;
  slug: string;
}

interface AudioReaderClientProps {
  topics: TopicMeta[];
}

// Built-in Static Presets
const PRESET_REPORTS = [
  {
    id: 'agricultural-crisis',
    title: "Indian Agricultural Crisis & Social Condition (2023-2025)",
    category: "Special Research Report",
    text: `India remains an agrarian country where more than half the population is directly or indirectly dependent on agriculture. However, the sector has been facing a severe crisis, often termed the "Agricultural Crisis," which spans economic, social, and political dimensions. This crisis is not merely a problem of production or income; it reflects a deeper struggle involving indebtedness, climate vulnerability, and socio-economic insecurity.

Declining Farmer Income: Increased production costs coupled with stagnant or fluctuating market prices.
Climate Vulnerability: Dependence on the monsoon, with increasing frequency of irregular rainfall, droughts, floods, and unseasonal weather events like hailstorms.
Indebtedness: Small and marginal farmers frequently rely on loans from banks or private moneylenders. Crop failure or lack of fair pricing often leads to a debt trap, causing social tension and high levels of distress.

Between 2023 and 2025, several critical factors intensified the crisis:
Irregular Monsoon: Shifts in monsoon patterns disrupted sowing and harvesting cycles.
Heatwaves & Temperature Spikes: These compromised the yields of wheat and other seasonal crops.
Natural Disasters: Excessive rain, floods, and prolonged dry spells damaged millions of hectares of crops.
Pests & Diseases: Viral outbreaks and pest infestations increased due to changing climatic conditions.`
  },
  {
    id: 'cloud-architecture',
    title: "Premium Cloud Architecture & Microservices Guide",
    category: "Technical Architecture",
    text: `Designing high-availability cloud architecture requires adhering to several key principles: redundancy, horizontal scaling, database sharding, and decoupling through message queues.

Redundancy involves ensuring there is no single point of failure in your systems. This means deploying resources across multiple Availability Zones or regions.
Horizontal scaling involves adding more node instances to your application pool rather than increasing the CPU or memory of a single machine.
Message queues, like RabbitMQ or Apache Kafka, allow microservices to communicate asynchronously. This decouples service dependencies and ensures that if one service fails, messages are stored safely until the service recovers.
Caching layers, using Redis or Memcached, significantly reduce read latency and protect the primary databases from read spikes.`
  },
  {
    id: 'speech-synthesis',
    title: "Web Speech Synthesis API Developers Guide",
    category: "Web APIs Reference",
    text: `The Web Speech Synthesis API is part of the Web Speech API suite, enabling browser clients to convert text streams into spoken audio.

To operate the synthesis engine, developers create instances of the SpeechSynthesisUtterance object, passing the text content to be spoken.
The window.speechSynthesis controller provides methods such as speak, pause, resume, and cancel to govern the playback stream.
Boundary events, captured via the onboundary event handler, report the precise character position reached during synthesis in real-time. This can be combined with character range calculations to highlight words and sentences dynamically.
Available voices are queried using the getVoices method, which maps voice engines supported by the operating system or the browser browser profile.`
  }
];

export default function AudioReaderClient({ topics }: AudioReaderClientProps) {
  const [activeTab, setActiveTab] = useState<'presets' | 'docs' | 'custom'>('presets');
  
  // Selection states
  const [selectedPresetId, setSelectedPresetId] = useState(PRESET_REPORTS[0].id);
  const [selectedDocSlug, setSelectedDocSlug] = useState(topics[0]?.slug || '');
  const [customText, setCustomText] = useState('');
  
  // Dynamic fetch states
  const [isLoadingDoc, setIsLoadingDoc] = useState(false);
  const [docContent, setDocContent] = useState('');
  const [docTitle, setDocTitle] = useState('');
  const [docCategory, setDocCategory] = useState('');

  // Reader Inputs (Finalized loaded states)
  const [readerText, setReaderText] = useState(PRESET_REPORTS[0].text);
  const [readerTitle, setReaderTitle] = useState(PRESET_REPORTS[0].title);
  const [readerCategory, setReaderCategory] = useState(PRESET_REPORTS[0].category);

  // Load Preset text
  const loadPreset = (id: string) => {
    const preset = PRESET_REPORTS.find(p => p.id === id);
    if (preset) {
      setReaderText(preset.text);
      setReaderTitle(preset.title);
      setReaderCategory(preset.category);
    }
  };

  // Fetch and Load Doc text from slug
  const loadDoc = async (slug: string) => {
    if (!slug) return;
    setIsLoadingDoc(true);
    try {
      const res = await fetch(`/api/topic-content?slug=${encodeURIComponent(slug)}`);
      const data = await res.json();
      if (res.ok && data.content) {
        // Strip markdown formatting before passing to synthesis engine
        const stripped = stripMarkdown(data.content);
        setDocContent(stripped);
        setDocTitle(data.title);
        setDocCategory(data.category || 'Documentation');

        // Update reader inputs
        setReaderText(stripped);
        setReaderTitle(data.title);
        setReaderCategory(data.category || 'Documentation');
      } else {
        console.error('Failed to load topic:', data.error);
      }
    } catch (err) {
      console.error('Error fetching topic content:', err);
    } finally {
      setIsLoadingDoc(false);
    }
  };

  // Load Custom text
  const loadCustomText = () => {
    if (!customText.trim()) return;
    setReaderText(customText);
    setReaderTitle("Custom Paste Text");
    setReaderCategory("User Content");
  };

  // Sync initial doc choice
  useEffect(() => {
    if (activeTab === 'presets') {
      loadPreset(selectedPresetId);
    } else if (activeTab === 'docs' && selectedDocSlug) {
      loadDoc(selectedDocSlug);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col gap-8">
      {/* 1. Header Hero Panel */}
      <div className="flex flex-col gap-2 relative">
        <div className="absolute top-0 right-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-gradient-to-tr from-cyan-500 to-purple-600 rounded-xl shadow-lg shadow-cyan-500/20 text-slate-900">
            <PlayCircle size={28} className="text-white" />
          </div>
          <span className="text-sm font-bold uppercase tracking-wider text-cyan-400">Premium Audio Station</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mt-2">
          Interactive Text-to-Speech Hub
        </h1>
        <p className="text-gray-400 text-sm md:text-base max-w-2xl">
          Convert technical documentations, reports, or arbitrary text into high-fidelity read-along sessions with sentence and word highlighting.
        </p>
      </div>

      {/* 2. Audio Control Deck (Source selector tabs) */}
      <div className="bg-[#1a1a1a]/80 border border-[#272727] rounded-xl p-5 md:p-6 shadow-xl backdrop-blur-md">
        
        {/* Source Mode Selectors */}
        <div className="flex gap-2 border-b border-[#272727] pb-4 mb-5">
          <button
            onClick={() => setActiveTab('presets')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'presets' 
                ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30' 
                : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <Sparkles size={16} />
            Special Presets
          </button>
          
          <button
            onClick={() => setActiveTab('docs')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'docs' 
                ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30' 
                : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <BookOpen size={16} />
            Library Topics
          </button>

          <button
            onClick={() => setActiveTab('custom')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'custom' 
                ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30' 
                : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <Clipboard size={16} />
            Custom Paste
          </button>
        </div>

        {/* Tab Contents */}
        {activeTab === 'presets' && (
          <div className="space-y-4">
            <label className="block text-xs uppercase tracking-wider text-gray-500 font-bold">Select Special Preset Report</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {PRESET_REPORTS.map((preset) => (
                <div
                  key={preset.id}
                  onClick={() => {
                    setSelectedPresetId(preset.id);
                    loadPreset(preset.id);
                  }}
                  className={`p-4 rounded-xl cursor-pointer border transition-all text-left flex flex-col justify-between h-28 ${
                    selectedPresetId === preset.id
                      ? 'bg-cyan-500/10 border-cyan-500/40 shadow-inner'
                      : 'bg-[#151515] border-[#272727] hover:border-[#333] hover:bg-[#1a1a1a]'
                  }`}
                >
                  <span className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">
                    {preset.category}
                  </span>
                  <span className="text-sm font-semibold text-gray-200 mt-2 line-clamp-2">
                    {preset.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'docs' && (
          <div className="space-y-4">
            <label className="block text-xs uppercase tracking-wider text-gray-500 font-bold">Select Module from Library</label>
            <div className="flex flex-col sm:flex-row gap-4">
              <select
                value={selectedDocSlug}
                onChange={(e) => setSelectedDocSlug(e.target.value)}
                className="flex-1 bg-[#151515] border border-[#272727] text-gray-200 rounded-lg px-4 py-3 text-sm focus:border-cyan-500 outline-none transition-colors"
              >
                <option value="" disabled>Choose a documentation topic...</option>
                {topics.map((t) => (
                  <option key={t.slug} value={t.slug}>
                    [{t.category}] {t.title}
                  </option>
                ))}
              </select>

              <button
                onClick={() => loadDoc(selectedDocSlug)}
                disabled={isLoadingDoc || !selectedDocSlug}
                className="px-6 py-3 bg-[#222] border border-[#333] hover:bg-cyan-500 hover:text-black hover:border-cyan-400 font-medium rounded-lg text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 justify-center shrink-0"
              >
                {isLoadingDoc ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <FileText size={16} />
                )}
                Load Document
              </button>
            </div>
          </div>
        )}

        {activeTab === 'custom' && (
          <div className="space-y-4">
            <label className="block text-xs uppercase tracking-wider text-gray-500 font-bold">Paste Custom Content</label>
            <textarea
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="Paste or write your text paragraphs here to start synthesis..."
              className="w-full h-32 bg-[#151515] border border-[#272727] rounded-xl p-4 text-gray-200 text-sm outline-none focus:border-cyan-500 resize-none transition-colors"
            />
            <div className="flex justify-end">
              <button
                onClick={loadCustomText}
                disabled={!customText.trim()}
                className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Load Custom Text
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 3. Render the Premium Reader Component */}
      <div className="flex-1">
        <AudioTextReader 
          text={readerText} 
          title={readerTitle} 
          category={readerCategory} 
        />
      </div>
    </div>
  );
}
