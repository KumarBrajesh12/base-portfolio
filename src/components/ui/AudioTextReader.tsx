'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Play, 
  Pause, 
  Square, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  VolumeX, 
  Sliders, 
  Sparkles, 
  HelpCircle
} from 'lucide-react';

// Types
export interface WordToken {
  id: string;
  text: string;
  start: number;
  end: number;
  isWord: boolean;
}

export interface SentenceToken {
  id: string;
  text: string;
  start: number;
  end: number;
  words: WordToken[];
}

interface AudioTextReaderProps {
  text: string;
  title?: string;
  category?: string;
}

// Tokenizer & Parser Function
function parseText(text: string): SentenceToken[] {
  if (!text) return [];
  const sentenceRegex = /[^.!?\n]+(?:[.!?\n]+)?\s*/g;
  const sentences: SentenceToken[] = [];
  let sId = 0; 
  let wId = 0;
  let match;

  while ((match = sentenceRegex.exec(text)) !== null) {
    const sText = match[0];
    const sStart = match.index;
    const sEnd = sStart + sText.length;
    if (!sText.trim()) continue;
    
    const words: WordToken[] = [];
    const wordRegex = /([a-zA-Z0-9'’]+|[^a-zA-Z0-9'’\s]+|\s+)/g;
    let wMatch;
    
    while ((wMatch = wordRegex.exec(sText)) !== null) {
      const wText = wMatch[0];
      const wStart = sStart + wMatch.index;
      const wEnd = wStart + wText.length;
      words.push({
        id: `w-${wId++}`,
        text: wText,
        start: wStart,
        end: wEnd,
        isWord: /[a-zA-Z0-9'’]/.test(wText)
      });
    }
    
    sentences.push({
      id: `s-${sId++}`,
      text: sText,
      start: sStart,
      end: sEnd,
      words
    });
  }
  return sentences;
}

export default function AudioTextReader({ text, title = "Audio Reader", category = "System Hub" }: AudioTextReaderProps) {
  // Mounting Guard for SSR Safety
  const [mounted, setMounted] = useState(false);
  
  // Playback States
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [globalCharIndex, setGlobalCharIndex] = useState(0);
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
  const [activeWordId, setActiveWordId] = useState<string | null>(null);

  // Configuration Parameters
  const [rate, setRate] = useState(1.0);
  const [pitch, setPitch] = useState(1.0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);

  // Voice Profiles
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceName, setSelectedVoiceName] = useState<string>('');

  // UI Panels
  const [showConfig, setShowConfig] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);

  // Tokenized Text State
  const [sentences, setSentences] = useState<SentenceToken[]>([]);

  // Refs for tracking active SpeechUtterance and boundaries
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const activeOffsetRef = useRef<number>(0);
  const textContainerRef = useRef<HTMLDivElement>(null);

  // Tokenize text when input content changes
  useEffect(() => {
    setSentences(parseText(text));
    setGlobalCharIndex(0);
    setCurrentSentenceIndex(0);
    setActiveWordId(null);
  }, [text]);

  // Set mounted and load available speech synthesis voices
  useEffect(() => {
    setMounted(true);
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      setVoices(availableVoices);
      
      // Select a default voice: prefer English local, US, or first available
      if (availableVoices.length > 0) {
        const defaultVoice = 
          availableVoices.find(v => v.lang.startsWith('en-US') && v.name.includes('Google')) ||
          availableVoices.find(v => v.lang.startsWith('en')) ||
          availableVoices[0];
        
        setSelectedVoiceName(prev => prev || defaultVoice.name);
      }
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  // Speak function executing utterance logic (Sentence-by-Sentence architecture)
  const speakSentence = useCallback((sentenceIdx: number, startCharOffsetInSentence: number = 0, overrideVoiceName?: string) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    // Reset synthesis engine queue to clear any blocked speech
    window.speechSynthesis.cancel();
    window.speechSynthesis.resume();

    const sentence = sentences[sentenceIdx];
    if (!sentence) {
      setIsPlaying(false);
      setIsPaused(false);
      return;
    }

    // Capture substring relative to current sentence block
    const sentenceTextToSpeak = sentence.text.substring(startCharOffsetInSentence);
    if (!sentenceTextToSpeak.trim()) {
      // Skip empty spacing blocks
      if (sentenceIdx < sentences.length - 1) {
        speakSentence(sentenceIdx + 1, 0);
      } else {
        setIsPlaying(false);
        setIsPaused(false);
      }
      return;
    }

    const utterance = new SpeechSynthesisUtterance(sentenceTextToSpeak);
    // Bind current reference immediately to detect and ignore obsolete callbacks
    utteranceRef.current = utterance;

    // Apply voice settings
    const voiceName = overrideVoiceName || selectedVoiceName;
    let selectedVoice = null;
    if (voiceName) {
      selectedVoice = voices.find(x => x.name === voiceName);
    }
    // Fallback binder
    if (!selectedVoice && voices.length > 0) {
      selectedVoice = 
        voices.find(v => v.lang.startsWith('en-US')) || 
        voices.find(v => v.lang.startsWith('en')) || 
        voices[0];
    }
    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    // Apply metrics
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.volume = isMuted ? 0 : volume;

    // Global positioning start offset
    activeOffsetRef.current = sentence.start + startCharOffsetInSentence;

    // Real-time boundary highlighting
    utterance.onboundary = (event) => {
      // Race-Condition protection: only accept events from the active utterance
      if (utterance !== utteranceRef.current) return;

      if (event.name === 'word') {
        const globalIdx = activeOffsetRef.current + event.charIndex;
        setGlobalCharIndex(globalIdx);

        // Find matching word token
        const word = sentence.words.find(w => globalIdx >= w.start && globalIdx < w.end);
        if (word && word.isWord) {
          setActiveWordId(word.id);
        } else {
          setActiveWordId(null);
        }
      }
    };

    // Callback on sentence ending
    utterance.onend = () => {
      // Ignore obsolete handlers
      if (utterance !== utteranceRef.current) return;

      if (sentenceIdx < sentences.length - 1) {
        const nextIdx = sentenceIdx + 1;
        setCurrentSentenceIndex(nextIdx);
        setGlobalCharIndex(sentences[nextIdx].start);
        setActiveWordId(null);

        // Chain next sentence playback asynchronously
        setTimeout(() => {
          speakSentence(nextIdx, 0);
        }, 50);
      } else {
        // Stop playback at absolute end of text
        setIsPlaying(false);
        setIsPaused(false);
        setGlobalCharIndex(0);
        setCurrentSentenceIndex(0);
        setActiveWordId(null);
      }
    };

    utterance.onerror = (e) => {
      if (utterance !== utteranceRef.current) return;
      if (e.error !== 'interrupted') {
        console.error('Speech Utterance error:', e);
        setIsPlaying(false);
        setIsPaused(false);
      }
    };

    window.speechSynthesis.speak(utterance);
    setIsPlaying(true);
    setIsPaused(false);
  }, [sentences, selectedVoiceName, rate, pitch, volume, isMuted, voices]);

  // Main Controls
  const handlePlayPause = useCallback(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    if (isPlaying) {
      if (isPaused) {
        window.speechSynthesis.resume();
        setIsPaused(false);
      } else {
        window.speechSynthesis.pause();
        setIsPaused(true);
      }
    } else {
      // Calculate index relative to the current sentence start
      const sentence = sentences[currentSentenceIndex];
      let offset = 0;
      if (sentence && globalCharIndex >= sentence.start && globalCharIndex < sentence.end) {
        offset = globalCharIndex - sentence.start;
      }
      speakSentence(currentSentenceIndex, offset);
    }
  }, [isPlaying, isPaused, currentSentenceIndex, globalCharIndex, sentences, speakSentence]);

  const handleStop = useCallback(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    
    // Clear active utterance ref to cancel subsequent chains
    utteranceRef.current = null;
    window.speechSynthesis.cancel();
    window.speechSynthesis.resume(); // Ensure engine is reset

    setGlobalCharIndex(0);
    setCurrentSentenceIndex(0);
    setActiveWordId(null);
    setIsPlaying(false);
    setIsPaused(false);
  }, []);

  const handleSkipForward = useCallback(() => {
    if (currentSentenceIndex < sentences.length - 1) {
      const nextIdx = currentSentenceIndex + 1;
      setCurrentSentenceIndex(nextIdx);
      const targetStart = sentences[nextIdx].start;
      setGlobalCharIndex(targetStart);
      setActiveWordId(null);
      
      if (isPlaying) {
        speakSentence(nextIdx, 0);
      } else {
        window.speechSynthesis.cancel();
      }
    }
  }, [currentSentenceIndex, sentences, isPlaying, speakSentence]);

  const handleSkipBackward = useCallback(() => {
    if (currentSentenceIndex > 0) {
      const prevIdx = currentSentenceIndex - 1;
      setCurrentSentenceIndex(prevIdx);
      const targetStart = sentences[prevIdx].start;
      setGlobalCharIndex(targetStart);
      setActiveWordId(null);

      if (isPlaying) {
        speakSentence(prevIdx, 0);
      } else {
        window.speechSynthesis.cancel();
      }
    }
  }, [currentSentenceIndex, sentences, isPlaying, speakSentence]);

  // Click-to-Seek Word
  const handleWordClick = (word: WordToken, sentenceIdx: number) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    setGlobalCharIndex(word.start);
    setCurrentSentenceIndex(sentenceIdx);
    setActiveWordId(word.id);

    const offset = word.start - sentences[sentenceIdx].start;
    if (isPlaying) {
      speakSentence(sentenceIdx, offset);
    } else {
      window.speechSynthesis.cancel();
    }
  };

  // Click-to-Seek Sentence
  const handleSentenceClick = (sentence: SentenceToken, idx: number) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    setGlobalCharIndex(sentence.start);
    setCurrentSentenceIndex(idx);
    setActiveWordId(null);

    if (isPlaying) {
      speakSentence(idx, 0);
    } else {
      window.speechSynthesis.cancel();
    }
  };

  // Scrubber Drag Handlers
  const handleScrubberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    setGlobalCharIndex(val);

    // Track closest sentence matching index
    let closestIdx = 0;
    let minDiff = Infinity;
    for (let i = 0; i < sentences.length; i++) {
      const diff = Math.abs(sentences[i].start - val);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = i;
      }
    }
    setCurrentSentenceIndex(closestIdx);
  };

  const handleScrubberStart = () => {
    utteranceRef.current = null;
    window.speechSynthesis.cancel();
  };

  const handleScrubberEnd = () => {
    const targetStart = sentences[currentSentenceIndex]?.start || 0;
    setGlobalCharIndex(targetStart);
    if (isPlaying) {
      speakSentence(currentSentenceIndex, 0);
    }
  };

  // Voice Selection Handler
  const handleVoiceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextVoice = e.target.value;
    setSelectedVoiceName(nextVoice);
    if (isPlaying) {
      setTimeout(() => {
        const sentence = sentences[currentSentenceIndex];
        let offset = 0;
        if (sentence && globalCharIndex >= sentence.start && globalCharIndex < sentence.end) {
          offset = globalCharIndex - sentence.start;
        }
        speakSentence(currentSentenceIndex, offset, nextVoice);
      }, 50);
    }
  };

  // Dynamic Parameter Apply
  const applyParameters = () => {
    if (isPlaying) {
      setTimeout(() => {
        const sentence = sentences[currentSentenceIndex];
        let offset = 0;
        if (sentence && globalCharIndex >= sentence.start && globalCharIndex < sentence.end) {
          offset = globalCharIndex - sentence.start;
        }
        speakSentence(currentSentenceIndex, offset);
      }, 50);
    }
  };

  // Auto-scroll logic
  useEffect(() => {
    if (currentSentenceIndex !== null && sentences[currentSentenceIndex]) {
      const activeEl = document.getElementById(`sentence-ref-${sentences[currentSentenceIndex].id}`);
      if (activeEl && textContainerRef.current) {
        activeEl.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest'
        });
      }
    }
  }, [currentSentenceIndex, sentences]);

  // Keep references updated for key listeners
  const controlsRef = useRef({ handlePlayPause, handleStop });
  useEffect(() => {
    controlsRef.current = { handlePlayPause, handleStop };
  }, [handlePlayPause, handleStop]);

  // Keyboard Event Handlers
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      ) {
        return;
      }

      if (e.key === ' ') {
        e.preventDefault();
        controlsRef.current.handlePlayPause();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        controlsRef.current.handleStop();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full bg-[#121212] border border-[#272727] rounded-2xl p-8 flex flex-col justify-center items-center h-80 animate-pulse">
        <Sparkles className="text-cyan-500 animate-spin mb-4" size={32} />
        <p className="text-sm text-gray-500 uppercase tracking-widest font-semibold">Initializing Premium Synthesis Engine...</p>
      </div>
    );
  }

  // Wave Visualizer Animation Styles
  const waveVisualizerStyles = `
    @keyframes waveScale {
      0%, 100% {
        transform: scaleY(0.15);
      }
      50% {
        transform: scaleY(1);
      }
    }
    .wave-bar {
      display: inline-block;
      width: 3px;
      height: 18px;
      background: linear-gradient(to top, #06b6d4, #a855f7);
      border-radius: 4px;
      transform-origin: bottom;
      transition: transform 0.15s ease-in-out;
    }
  `;

  return (
    <div className="w-full flex flex-col h-full bg-[#121212]/90 border border-[#272727] rounded-2xl shadow-2xl relative overflow-hidden backdrop-blur-xl">
      <style>{waveVisualizerStyles}</style>

      {/* 1. Header Information Panel */}
      <div className="p-4 md:p-6 border-b border-[#272727] flex justify-between items-center bg-[#171717]/80 backdrop-blur-md">
        <div>
          <span className="text-[10px] tracking-widest font-bold uppercase text-cyan-500 bg-cyan-500/10 px-2.5 py-1 rounded-md">
            {category}
          </span>
          <h2 className="text-lg md:text-xl font-bold text-white mt-2 tracking-tight truncate max-w-md">
            {title}
          </h2>
        </div>

        {/* Header Tools */}
        <div className="flex gap-2">
          <button 
            onClick={() => setShowShortcuts(!showShortcuts)}
            className={`p-2 rounded-lg border transition-all ${
              showShortcuts 
                ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-400' 
                : 'bg-[#272727] border-transparent text-gray-400 hover:text-white hover:bg-[#323232]'
            }`}
            title="Keyboard Shortcuts"
          >
            <HelpCircle size={18} />
          </button>
          <button 
            onClick={() => setShowConfig(!showConfig)}
            className={`p-2 rounded-lg border transition-all ${
              showConfig 
                ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-400' 
                : 'bg-[#272727] border-transparent text-gray-400 hover:text-white hover:bg-[#323232]'
            }`}
            title="Deck Configurations"
          >
            <Sliders size={18} />
          </button>
        </div>
      </div>

      {/* 2. Interactive Text Reader Board */}
      <div className="flex-1 relative flex flex-col min-h-0 bg-[#0c0c0c]/80 p-6 md:p-8">
        
        {/* Help Panel */}
        {showShortcuts && (
          <div className="mb-6 p-4 rounded-xl bg-cyan-500/5 border border-cyan-500/10 text-xs text-gray-400 flex flex-col gap-2 animate-in fade-in slide-in-from-top-1 duration-200">
            <span className="font-bold text-cyan-400 uppercase tracking-widest text-[9px] mb-1">Keyboard Shortcuts Deck</span>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex justify-between border-b border-white/5 pb-1">
                <span>Play / Pause</span>
                <kbd className="bg-[#272727] text-white px-2 py-0.5 rounded font-mono font-bold">Spacebar</kbd>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-1">
                <span>Stop Synthesis</span>
                <kbd className="bg-[#272727] text-white px-2 py-0.5 rounded font-mono font-bold">ESC</kbd>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-1 col-span-2 md:col-span-1">
                <span>Interactive Seek</span>
                <span className="text-cyan-400 font-medium">Left-Click on Word/Sentence</span>
              </div>
            </div>
          </div>
        )}

        {/* Scrollable Container with Word & Sentence Highlighting */}
        <div 
          ref={textContainerRef}
          className="flex-1 overflow-y-auto pr-2 custom-scrollbar text-justify space-y-4 max-h-[45vh] min-h-[160px]"
        >
          {sentences.map((sentence, sIdx) => {
            const isActiveSentence = sIdx === currentSentenceIndex;
            return (
              <span
                key={sentence.id}
                id={`sentence-ref-${sentence.id}`}
                onClick={() => handleSentenceClick(sentence, sIdx)}
                className={`inline-block transition-all duration-300 rounded-lg py-1 px-2 cursor-pointer leading-relaxed ${
                  isActiveSentence 
                    ? 'bg-cyan-500/10 border-l-2 border-cyan-500 ring-1 ring-cyan-500/5 shadow-[0_0_15px_rgba(6,182,212,0.05)] text-white' 
                    : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
                }`}
              >
                {sentence.words.map((word) => {
                  const isActiveWord = isActiveSentence && word.id === activeWordId;
                  
                  if (!word.isWord) {
                    return (
                      <span key={word.id} className="text-gray-500 select-none">
                        {word.text}
                      </span>
                    );
                  }

                  return (
                    <span
                      key={word.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleWordClick(word, sIdx);
                      }}
                      className={`inline-block transition-all duration-150 px-0.5 rounded cursor-pointer ${
                        isActiveWord 
                          ? 'bg-amber-400 text-slate-950 font-bold scale-105 shadow-[0_0_12px_rgba(251,191,36,0.6)] transform translate-y-[-1px]' 
                          : 'hover:bg-amber-400/20 hover:text-amber-300'
                      }`}
                    >
                      {word.text}
                    </span>
                  );
                })}
              </span>
            );
          })}
        </div>
      </div>

      {/* 3. Sliding Deck Configurations */}
      {showConfig && (
        <div className="px-6 py-4 bg-[#141414] border-t border-[#272727] grid grid-cols-1 sm:grid-cols-3 gap-6 animate-in slide-in-from-bottom-2 duration-300">
          {/* Rate Control */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center text-xs text-gray-400">
              <span className="font-semibold uppercase tracking-wider text-[10px]">Speed (Rate)</span>
              <span className="text-cyan-400 font-mono font-bold">{rate.toFixed(2)}x</span>
            </div>
            <input 
              type="range"
              min="0.5"
              max="2.0"
              step="0.1"
              value={rate}
              onChange={(e) => setRate(parseFloat(e.target.value))}
              onMouseUp={applyParameters}
              onTouchEnd={applyParameters}
              className="accent-cyan-500 h-1.5 rounded-lg bg-[#272727] cursor-pointer"
            />
          </div>

          {/* Pitch Control */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center text-xs text-gray-400">
              <span className="font-semibold uppercase tracking-wider text-[10px]">Voice Pitch</span>
              <span className="text-purple-400 font-mono font-bold">{pitch.toFixed(2)}</span>
            </div>
            <input 
              type="range"
              min="0.5"
              max="2.0"
              step="0.1"
              value={pitch}
              onChange={(e) => setPitch(parseFloat(e.target.value))}
              onMouseUp={applyParameters}
              onTouchEnd={applyParameters}
              className="accent-purple-500 h-1.5 rounded-lg bg-[#272727] cursor-pointer"
            />
          </div>

          {/* Voice Engine Select */}
          <div className="flex flex-col gap-2">
            <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider text-[10px]">Voice Engine Profile</span>
            <select
              value={selectedVoiceName}
              onChange={handleVoiceChange}
              className="w-full bg-[#222] border border-[#333] text-gray-200 text-xs rounded-lg p-2.5 outline-none focus:border-cyan-500 transition-colors"
            >
              {voices.map(voice => (
                <option key={voice.name} value={voice.name}>
                  {voice.name} ({voice.lang}) {voice.localService ? '[Local]' : ''}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* 4. Spotify-Inspired Premium Bottom Control Bar */}
      <div className="p-4 md:p-6 bg-[#171717] border-t border-[#272727] flex flex-col md:flex-row gap-4 items-center justify-between">
        
        {/* Left Side: Active Status & Waves */}
        <div className="flex items-center gap-4 w-full md:w-1/3 min-w-0">
          <div className="flex flex-col shrink-0">
            <div className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Playback Position</div>
            <div className="text-xs text-gray-300 font-mono font-semibold mt-1">
              Sentence: <span className="text-cyan-400 font-bold">{currentSentenceIndex + 1}</span> / {sentences.length}
            </div>
          </div>

          {/* Glowing Animated Wave Visualizer */}
          <div className="flex gap-0.5 items-end h-5 px-3 border-l border-white/5 shrink-0">
            {Array.from({ length: 12 }).map((_, i) => {
              const active = isPlaying && !isPaused;
              const delayVal = `${(i * 0.15).toFixed(2)}s`;
              const durationVal = `${(0.7 + Math.random() * 0.6).toFixed(2)}s`;
              return (
                <span 
                  key={i} 
                  className="wave-bar" 
                  style={{
                    animation: active ? 'waveScale' : 'none',
                    animationDuration: active ? durationVal : '0s',
                    animationDelay: active ? delayVal : '0s',
                    animationIterationCount: 'infinite',
                    animationTimingFunction: 'ease-in-out',
                    transform: active ? undefined : 'scaleY(0.15)'
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Center: Primary Playback Console Deck */}
        <div className="flex flex-col items-center gap-2.5 w-full md:w-1/3">
          {/* Controls Buttons */}
          <div className="flex items-center gap-4">
            <button 
              onClick={handleSkipBackward}
              disabled={currentSentenceIndex === 0}
              className="p-2 text-gray-400 hover:text-white disabled:text-gray-600 disabled:cursor-not-allowed hover:bg-white/5 rounded-full transition-all"
              title="Previous Sentence"
            >
              <SkipBack size={20} />
            </button>

            <button 
              onClick={handleStop}
              className="p-2.5 text-red-500 hover:text-red-400 bg-red-500/10 border border-red-500/20 hover:border-red-500/40 rounded-full transition-all hover:scale-105 active:scale-95"
              title="Stop Speech"
            >
              <Square size={16} fill="currentColor" />
            </button>

            {/* Play/Pause Button with neon outer glow */}
            <button 
              onClick={handlePlayPause}
              className="p-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-full transition-all hover:scale-110 active:scale-90 shadow-[0_0_20px_rgba(6,182,212,0.4)] border border-cyan-400"
              title={isPlaying && !isPaused ? 'Pause' : 'Play'}
            >
              {isPlaying && !isPaused ? (
                <Pause size={22} fill="currentColor" />
              ) : (
                <Play size={22} fill="currentColor" className="translate-x-[1px]" />
              )}
            </button>

            <button 
              onClick={handleSkipForward}
              disabled={currentSentenceIndex === sentences.length - 1}
              className="p-2 text-gray-400 hover:text-white disabled:text-gray-600 disabled:cursor-not-allowed hover:bg-white/5 rounded-full transition-all"
              title="Next Sentence"
            >
              <SkipForward size={20} />
            </button>
          </div>

          {/* Custom Horizontal Progress Bar Scrubber */}
          <div className="flex items-center gap-2 w-full">
            <span className="text-[10px] text-gray-500 font-mono font-bold w-8 text-right shrink-0">
              {globalCharIndex}
            </span>
            <input 
              type="range"
              min="0"
              max={text.length || 100}
              value={globalCharIndex}
              onChange={handleScrubberChange}
              onMouseDown={handleScrubberStart}
              onMouseUp={handleScrubberEnd}
              onTouchStart={handleScrubberStart}
              onTouchEnd={handleScrubberEnd}
              className="w-full h-1 bg-[#272727] accent-cyan-500 rounded-lg cursor-pointer hover:accent-cyan-400 transition-colors"
            />
            <span className="text-[10px] text-gray-500 font-mono font-bold w-8 text-left shrink-0">
              {text.length}
            </span>
          </div>
        </div>

        {/* Right Side: Quick Volume Adjustments */}
        <div className="flex items-center gap-3 w-full md:w-1/3 justify-end">
          <button 
            onClick={() => {
              setIsMuted(prev => !prev);
              if (isPlaying) {
                setTimeout(() => {
                  const sentence = sentences[currentSentenceIndex];
                  let offset = 0;
                  if (sentence && globalCharIndex >= sentence.start && globalCharIndex < sentence.end) {
                    offset = globalCharIndex - sentence.start;
                  }
                  speakSentence(currentSentenceIndex, offset);
                }, 50);
              }
            }}
            className="text-gray-400 hover:text-white transition-colors"
            title={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
          
          <input 
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              setVolume(val);
              if (isMuted) setIsMuted(false);
            }}
            onMouseUp={applyParameters}
            onTouchEnd={applyParameters}
            className="w-20 md:w-24 accent-cyan-500 h-1 bg-[#272727] rounded-lg cursor-pointer"
            title="Volume"
          />
        </div>
      </div>
    </div>
  );
}
