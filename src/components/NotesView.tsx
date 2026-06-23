import React, { useState } from 'react';
import { useLearningOS } from '../context/LearningOSContext';
import { Note } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, Plus, Pin, Search, Trash2, Edit3, 
  Eye, BookOpen, GraduationCap, Code2, Tag, Calendar, ExternalLink, Link2, CheckCircle, Info 
} from 'lucide-react';

export const NotesView: React.FC = () => {
  const { 
    notes, addNote, updateNote, deleteNote, books, courses, projects, skills 
  } = useLearningOS();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(notes[0]?.id || null);
  const [editMode, setEditMode] = useState<boolean>(false);

  // Form states for creating new note
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newTags, setNewTags] = useState('');
  const [newEntityType, setNewEntityType] = useState<'book' | 'course' | 'project' | 'skill' | ''>('');
  const [newEntityId, setNewEntityId] = useState('');

  // Editing parameters
  const selectedNote = notes.find(n => n.id === selectedNoteId);

  const handleCreateNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const parsedTags = newTags
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0);

    // Dynamic extraction of mapped entity name
    let relatedEntity = undefined;
    if (newEntityType && newEntityId) {
      let name = '';
      if (newEntityType === 'book') name = books.find(b => b.id === newEntityId)?.title || '';
      if (newEntityType === 'course') name = courses.find(c => c.id === newEntityId)?.title || '';
      if (newEntityType === 'project') name = projects.find(p => p.id === newEntityId)?.title || '';
      if (newEntityType === 'skill') name = skills.find(s => s.id === newEntityId)?.name || '';

      relatedEntity = {
        type: newEntityType,
        id: newEntityId,
        name
      };
    }

    addNote({
      title: newTitle,
      content: newContent,
      tags: parsedTags,
      isPinned: false,
      relatedEntity
    });

    setNewTitle('');
    setNewContent('');
    setNewTags('');
    setNewEntityType('');
    setNewEntityId('');
    setShowAddForm(false);
  };

  const handleUpdateNoteContent = (content: string) => {
    if (!selectedNote) return;
    updateNote({
      ...selectedNote,
      content
    });
  };

  const handleTogglePin = (note: Note) => {
    updateNote({
      ...note,
      isPinned: !note.isPinned
    });
  };

  // Simple Markdown Parser returning beautiful visual tags
  const renderMarkdown = (text: string) => {
    if (!text) return null;
    const lines = text.split('\n');
    let insideCodeBlock = false;
    let codeContent: string[] = [];

    return lines.map((line, idx) => {
      // Code blocks handler
      if (line.trim().startsWith('```')) {
        if (insideCodeBlock) {
          insideCodeBlock = false;
          const content = codeContent.join('\n');
          codeContent = [];
          return (
            <pre key={idx} className="p-4 bg-slate-950 border border-slate-800 rounded-xl font-mono text-xs text-teal-400 overflow-x-auto my-3">
              <code>{content}</code>
            </pre>
          );
        } else {
          insideCodeBlock = true;
          return null;
        }
      }

      if (insideCodeBlock) {
        codeContent.push(line);
        return null;
      }

      // Title header #
      if (line.trim().startsWith('# ')) {
        return <h1 key={idx} className="text-xl font-black font-sans text-slate-100 mt-4 mb-2 tracking-tight">{line.replace('# ', '')}</h1>;
      }
      if (line.trim().startsWith('## ')) {
        return <h2 key={idx} className="text-lg font-bold font-sans text-slate-200 mt-4 mb-2 tracking-tight border-b border-slate-800 pb-1">{line.replace('## ', '')}</h2>;
      }
      if (line.trim().startsWith('### ')) {
        return <h3 key={idx} className="text-sm font-bold font-sans text-slate-300 mt-3 mb-1.5">{line.replace('### ', '')}</h3>;
      }

      // Lists
      if (line.trim().startsWith('* ') || line.trim().startsWith('- ')) {
        return (
          <li key={idx} className="ml-4 list-disc text-xs text-slate-300 leading-relaxed my-1">
            {line.replace(/^[\*\-]\s/, '')}
          </li>
        );
      }

      // Default paragraphs
      if (line.trim() === '') return <div key={idx} className="h-2.5" />;
      return <p key={idx} className="text-xs text-slate-300 leading-relaxed my-1.5">{line}</p>;
    });
  };

  const filteredNotes = notes.filter(n => {
    const q = searchQuery.toLowerCase();
    return n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q) || n.tags.some(t => t.toLowerCase().includes(q));
  });

  return (
    <div className="space-y-6">
      
      {/* 1. Header banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-indigo-400 uppercase font-black">Personal Second Brain</span>
          <h2 className="text-2xl font-black font-sans text-slate-100 flex items-center gap-2">
            <FileText className="w-6 h-6 text-indigo-400" /> Obsidian Logs Workspace
          </h2>
          <p className="text-xs text-slate-400 mt-1">Capture technical blueprints, map entities together, and build notes into an interconnected knowledge web.</p>
        </div>

        <button
          onClick={() => setShowAddForm(true)}
          className="py-2.5 px-4 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs transition-all flex items-center gap-2 shadow-lg shadow-teal-500/10"
        >
          <Plus className="w-4 h-4" /> Draft New Note
        </button>
      </div>

      {/* 2. Dual Column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start h-[520px]">
        
        {/* Left column: searchable logs index list */}
        <div className="lg:col-span-4 bg-slate-900/40 border border-slate-950/80 rounded-3xl p-4 flex flex-col justify-between h-full">
          <div className="space-y-4 flex-1 overflow-hidden flex flex-col">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Search notes indexing, tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950 border border-slate-850 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-400 focus:outline-none"
              />
            </div>

            {/* Scrolling logs checklist */}
            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {filteredNotes.map((note) => {
                const isSelected = note.id === selectedNoteId;
                return (
                  <div
                    key={note.id}
                    onClick={() => {
                      setSelectedNoteId(note.id);
                      setEditMode(false);
                    }}
                    className={`p-3.5 rounded-2xl border text-xs cursor-pointer transition-all ${
                      isSelected 
                        ? 'bg-slate-800/80 border-slate-700/60' 
                        : 'bg-slate-950/40 border-slate-800/40 hover:bg-slate-800/20'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-slate-200 truncate pr-4">{note.title}</h4>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleTogglePin(note);
                        }}
                        className={`hover:text-slate-200 p-0.5 ${note.isPinned ? 'text-amber-400' : 'text-slate-600'}`}
                      >
                        <Pin className="w-3.5 h-3.5 fill-current" />
                      </button>
                    </div>

                    <p className="text-[11px] text-slate-400 truncate mt-1 leading-relaxed">{note.content.replace('#', '')}</p>
                    
                    {/* Tags footprint */}
                    <div className="flex items-center justify-between mt-3 text-[10px]">
                      <span className="text-slate-500 flex items-center gap-1 font-mono font-medium">
                        <Calendar className="w-3 h-3" /> {new Date(note.createdAt).toLocaleDateString()}
                      </span>
                      {note.relatedEntity && (
                        <span className="text-[9px] font-mono font-bold text-teal-400 bg-teal-500/10 px-2 rounded">
                          {note.relatedEntity.type}:{note.relatedEntity.name.split(' ')[0]}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}

              {filteredNotes.length === 0 && (
                <p className="p-8 text-center text-xs text-slate-500 italic">No nodes matches search query.</p>
              )}
            </div>
          </div>
          
          <div className="p-3 border-t border-slate-800/60 text-[10px] text-slate-500 flex justify-between mt-3 font-mono">
            <span>Cumulative notes: {notes.length}</span>
            <span>Synapse indexes active</span>
          </div>
        </div>

        {/* Right column: Obsidian Render view or editor config */}
        <div className="lg:col-span-8 bg-slate-900/40 border border-slate-950/80 rounded-3xl h-full flex flex-col justify-between overflow-hidden relative">
          {selectedNote ? (
            <div className="flex-1 flex flex-col justify-between h-full">
              
              {/* Note viewport header */}
              <div className="p-5 border-b border-slate-950 bg-slate-950/20 flex justify-between items-center flex-shrink-0">
                <div>
                  <h3 className="font-bold text-slate-200 text-sm">{selectedNote.title}</h3>
                  <div className="flex items-center gap-3 mt-1 text-[10px] text-slate-400">
                    <span className="font-mono">Created: {new Date(selectedNote.createdAt).toLocaleDateString()}</span>
                    {selectedNote.relatedEntity && (
                      <span className="text-teal-400 font-mono font-bold flex items-center gap-1">
                        <Link2 className="w-3 h-3" /> Mapped entity: {selectedNote.relatedEntity.name}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setEditMode(!editMode)}
                    className="py-1.5 px-3.5 rounded-xl border border-slate-800 bg-slate-950 hover:bg-slate-800 text-xs text-slate-300 font-semibold transition-all flex items-center gap-1.5"
                  >
                    {editMode ? <Eye className="w-3.5 h-3.5" /> : <Edit3 className="w-3.5 h-3.5" />}
                    <span>{editMode ? 'Obsidian View' : 'Edit Note Content'}</span>
                  </button>
                  <button
                    onClick={() => {
                      if (confirm("Delete this markdown note page?")) {
                        deleteNote(selectedNote.id);
                        setSelectedNoteId(notes[0]?.id || null);
                      }
                    }}
                    className="p-1 px-2.5 rounded-xl border border-red-500/20 bg-red-500/10 hover:bg-red-505/20 text-red-400 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Viewport content area */}
              <div className="flex-1 p-6 overflow-y-auto">
                {editMode ? (
                  <textarea
                    value={selectedNote.content}
                    onChange={(e) => handleUpdateNoteContent(e.target.value)}
                    rows={12}
                    className="w-full h-full bg-slate-950/80 border border-slate-850 rounded-2xl p-4 text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500 leading-relaxed"
                  />
                ) : (
                  <div className="space-y-1.5 max-w-none prose prose-invert font-sans">
                    {renderMarkdown(selectedNote.content)}
                  </div>
                )}
              </div>

              {/* Viewport footer */}
              <div className="p-4 bg-slate-950/40 border-t border-slate-950 flex items-center justify-between text-[10px] text-slate-500 flex-shrink-0">
                <div className="flex gap-1">
                  {selectedNote.tags.map((t, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-slate-950 font-mono text-slate-400 border border-slate-800/80">{t}</span>
                  ))}
                </div>
                <span>Second brain file format: MD</span>
              </div>

            </div>
          ) : (
            <p className="p-16 text-center text-xs text-slate-500 flex-1 flex flex-col justify-center items-center">
              <FileText className="w-12 h-12 text-slate-600 mb-3 animate-pulse" />
              Draft a second brain note page on left core column to initiate.
            </p>
          )}
        </div>

      </div>

      {/* 3. Overlay drafting Drawer form */}
      {showAddForm && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-lg overflow-hidden relative shadow-2xl"
          >
            <div className="p-5 border-b border-slate-805 flex justify-between items-center bg-slate-950/25">
              <h4 className="font-bold text-slate-100 flex items-center gap-2">
                <FileText className="w-4 h-4 text-indigo-400" /> Start second brain notebook log
              </h4>
              <button 
                onClick={() => setShowAddForm(false)} 
                className="text-slate-400 hover:text-slate-100 p-1"
              >
                close
              </button>
            </div>

            <form onSubmit={handleCreateNote} className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
              <div>
                <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Note Title</label>
                <input
                  type="text"
                  placeholder="e.g. Docker Port mapping instructions..."
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Note content body (Markdown format supported)</label>
                <textarea
                  placeholder="## Headers&#10;Write markdown paragraphs here...&#10;* Lists item&#10;```ts&#10;const codeBlocks = true;&#10;```"
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  rows={6}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 font-mono"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Workspace Tags (comma separated)</label>
                  <input
                    type="text"
                    placeholder="e.g. Design, Micro-Patterns..."
                    value={newTags}
                    onChange={(e) => setNewTags(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Obsidian connection node type</label>
                  <select
                    value={newEntityType}
                    onChange={(e) => {
                      setNewEntityType(e.target.value as any);
                      setNewEntityId('');
                    }}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none"
                  >
                    <option value="">None</option>
                    <option value="book">Link to active Book</option>
                    <option value="course">Link to active Course</option>
                    <option value="project">Link to active Project</option>
                    <option value="skill">Link to active Skill</option>
                  </select>
                </div>
              </div>

              {/* Linked Entity list selection */}
              {newEntityType && (
                <div>
                  <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Connect specific folder index item</label>
                  <select
                    value={newEntityId}
                    onChange={(e) => setNewEntityId(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none"
                    required
                  >
                    <option value="">Select index item...</option>
                    {newEntityType === 'book' && books.map(b => (
                      <option key={b.id} value={b.id}>{b.title}</option>
                    ))}
                    {newEntityType === 'course' && courses.map(c => (
                      <option key={c.id} value={c.id}>{c.title}</option>
                    ))}
                    {newEntityType === 'project' && projects.map(p => (
                      <option key={p.id} value={p.id}>{p.title}</option>
                    ))}
                    {newEntityType === 'skill' && skills.map(s => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>
              )}

              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-800 hover:bg-slate-800 text-slate-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold"
                >
                  Add Synapse Note
                </button>
              </div>

            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
};
