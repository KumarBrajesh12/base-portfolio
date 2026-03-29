'use client';

import { useState, useEffect } from 'react';
import { Save, Plus, Trash2, FileText } from 'lucide-react';

export interface Note {
  id: string;
  title: string;
  content: string;
  date: number;
}

export default function NotesEditor() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('my_personal_notes_v2');
      if (stored) {
        const parsed = JSON.parse(stored);
        setNotes(parsed);
        if (parsed.length > 0) setActiveNoteId(parsed[0].id);
      } else {
        createNewNote();
      }
    } catch {
      createNewNote();
    }
  }, []);

  const saveNotesToStorage = (newNotes: Note[]) => {
    localStorage.setItem('my_personal_notes_v2', JSON.stringify(newNotes));
    setNotes(newNotes);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const createNewNote = () => {
    const newNote: Note = {
      id: Math.random().toString(36).substring(7),
      title: 'Untitled Note',
      content: '',
      date: Date.now()
    };
    const updated = [newNote, ...notes];
    saveNotesToStorage(updated);
    setActiveNoteId(newNote.id);
  };

  const updateActiveNote = (updates: Partial<Note>) => {
    setSaved(false);
    setNotes(current => current.map(n => 
      n.id === activeNoteId ? { ...n, ...updates, date: Date.now() } : n
    ));
  };

  const manualSave = () => {
    saveNotesToStorage(notes);
  };

  const deleteNote = (id: string) => {
    const updated = notes.filter(n => n.id !== id);
    if (updated.length === 0) {
      localStorage.setItem('my_personal_notes_v2', JSON.stringify([]));
      setNotes([]);
      createNewNote();
    } else {
      saveNotesToStorage(updated);
      if (activeNoteId === id) {
        setActiveNoteId(updated[0].id);
      }
    }
  };

  const activeNote = notes.find(n => n.id === activeNoteId) || null;

  return (
    <div className="flex h-[calc(100vh-80px)] mt-4">
      {/* Sidebar for Notes List */}
      <div className="w-1/3 max-w-sm bg-[#121212] border border-[#272727] rounded-l-xl flex flex-col overflow-hidden">
        <div className="p-4 border-b border-[#272727] flex justify-between items-center bg-[#1a1a1a]">
          <h2 className="font-bold text-gray-200">Notes History</h2>
          <button 
            onClick={createNewNote}
            className="p-1.5 bg-[#272727] hover:bg-[#3f3f3f] rounded-lg transition-colors text-gray-300"
            title="New Note"
          >
            <Plus size={18} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {notes.map(note => (
            <div 
              key={note.id}
              onClick={() => setActiveNoteId(note.id)}
              className={`p-3 rounded-lg cursor-pointer group flex justify-between items-start transition-colors ${
                activeNoteId === note.id ? 'bg-[#272727] ring-1 ring-[#3f3f3f]' : 'hover:bg-[#1a1a1a]'
              }`}
            >
              <div className="flex gap-3 overflow-hidden">
                <FileText size={18} className="text-gray-500 mt-1 flex-shrink-0" />
                <div className="overflow-hidden">
                  <div className="text-sm font-medium text-gray-200 truncate pr-2">{note.title || 'Untitled Note'}</div>
                  <div className="text-xs text-gray-500 mt-1">
                    {new Date(note.date).toLocaleDateString()}
                  </div>
                </div>
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); deleteNote(note.id); }}
                className={`text-gray-500 hover:text-red-400 p-1 opacity-0 group-hover:opacity-100 transition-opacity ${activeNoteId === note.id ? 'opacity-100' : ''}`}
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Main Editor Area */}
      <div className="flex-1 bg-[#1a1a1a] border-y border-r border-[#272727] rounded-r-xl flex flex-col overflow-hidden">
        {activeNote ? (
          <>
            <div className="p-4 border-b border-[#272727] flex justify-between items-center bg-[#1a1a1a]">
              <input 
                type="text"
                value={activeNote.title}
                onChange={(e) => updateActiveNote({ title: e.target.value })}
                placeholder="Note Title"
                className="bg-transparent text-xl font-bold text-white outline-none w-full"
              />
              <button
                onClick={manualSave}
                className="flex items-center gap-2 bg-[#272727] hover:bg-[#3f3f3f] text-white px-4 py-1.5 rounded-lg transition-colors border border-[#3f3f3f] whitespace-nowrap ml-4"
              >
                <Save size={16} />
                {saved ? 'Saved!' : 'Save'}
              </button>
            </div>
            <textarea
              value={activeNote.content}
              onChange={(e) => updateActiveNote({ content: e.target.value })}
              placeholder="Start writing..."
              className="w-full flex-1 bg-transparent p-6 text-gray-200 outline-none resize-none"
              spellCheck="false"
            />
          </>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500">
            Select or create a note.
          </div>
        )}
      </div>
    </div>
  );
}
