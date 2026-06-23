import React, { useState } from 'react';
import { useLearningOS } from '../context/LearningOSContext';
import { Book, CategoryType } from '../types';
import { motion } from 'motion/react';
import { 
  BookOpen, Plus, Bookmark, Star, HelpCircle, 
  Trash2, Landmark, Tag, Check, ChevronUp, ChevronDown, ListPlus, Flame, Play 
} from 'lucide-react';

export const BooksView: React.FC = () => {
  const { 
    books, addBook, updateBookPage, addBookHighlight, addBookTakeaway, updateBook, logStudySession 
  } = useLearningOS();

  const [showAddForm, setShowAddForm] = useState(false);
  const [bookTitle, setBookTitle] = useState('');
  const [bookAuthor, setBookAuthor] = useState('');
  const [bookCover, setBookCover] = useState('');
  const [bookPages, setBookPages] = useState<number>(300);
  const [bookCategory, setBookCategory] = useState<CategoryType>('Programming');
  const [bookNotes, setBookNotes] = useState('');

  // Selected book parameters for dialog review
  const [reviewBookId, setReviewBookId] = useState<string | null>(null);
  const [newHighlight, setNewHighlight] = useState('');
  const [newTakeaway, setNewTakeaway] = useState('');

  const handleShelfBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookTitle.trim()) return;

    addBook({
      title: bookTitle,
      author: bookAuthor || 'Unknown Author',
      coverUrl: bookCover || 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400',
      totalPages: bookPages,
      status: 'Plan to Read',
      category: bookCategory,
      notes: bookNotes
    });

    setBookTitle('');
    setBookAuthor('');
    setBookCover('');
    setBookPages(300);
    setBookCategory('Programming');
    setBookNotes('');
    setShowAddForm(false);
  };

  const handleAddHighlightSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewBookId || !newHighlight.trim()) return;
    addHighlight(reviewBookId, newHighlight);
  };

  const handleAddTakeawaySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewBookId || !newTakeaway.trim()) return;
    addTakeaway(reviewBookId, newTakeaway);
  };

  const addHighlight = (bookId: string, text: string) => {
    addBookHighlight(bookId, text);
    setNewHighlight('');
  };

  const addTakeaway = (bookId: string, text: string) => {
    addBookTakeaway(bookId, text);
    setNewTakeaway('');
  };

  const activeBookReviewObj = books.find(b => b.id === reviewBookId);

  return (
    <div className="space-y-6">
      
      {/* 1. Header Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-amber-400 uppercase font-bold font-mono">Literature Hub</span>
          <h2 className="text-2xl font-black font-sans text-slate-100 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-amber-400" /> Wisdom Shelf & Logs
          </h2>
          <p className="text-xs text-slate-400 mt-1">Acquire deep systematic knowledge, capture highlighted quotes, and catalogue actionable takeaways.</p>
        </div>

        <button
          onClick={() => setShowAddForm(true)}
          className="py-2.5 px-4 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs transition-all flex items-center gap-2 shadow-lg shadow-teal-500/10"
        >
          <Plus className="w-4 h-4" /> Stack New Volume
        </button>
      </div>

      {/* 2. Visual Shelving Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Currently reading shelf */}
        <div className="lg:col-span-2 space-y-4">
          <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded-full">ACTIVE READS</span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {books.filter(b => b.status === 'Reading').map((book) => (
              <div 
                key={book.id}
                className="bg-slate-900/40 p-4 rounded-2xl border border-slate-950 flex gap-4 hover:bg-slate-900/60 transition-all cursor-pointer group"
                onClick={() => setReviewBookId(book.id)}
              >
                <div className="w-20 h-28 bg-slate-950 rounded-xl overflow-hidden shadow-lg border border-slate-800 flex-shrink-0 relative">
                  <img src={book.coverUrl} className="w-full h-full object-cover" referrerPolicy="no-referrer" alt="" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <ListPlus className="w-5 h-5 text-amber-400" />
                  </div>
                </div>

                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <span className="text-[9px] font-mono text-slate-500 uppercase">{book.category}</span>
                    <h4 className="text-sm font-bold text-slate-200 truncate mt-0.5 group-hover:text-amber-400 transition-all">{book.title}</h4>
                    <p className="text-[10px] text-slate-500 font-mono italic truncate">by {book.author}</p>
                  </div>

                  <div className="space-y-1.5 mt-3">
                    <div className="flex justify-between items-center text-[10px] mb-1">
                      <span className="text-slate-400 font-mono">{book.currentPage} / {book.totalPages} pgs</span>
                      <span className="font-mono text-teal-400 font-bold">{book.progress}%</span>
                    </div>
                    {/* Dynamic Progress Indicator */}
                    <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-amber-500 h-full rounded-full" style={{ width: `${book.progress}%` }} />
                    </div>
                  </div>

                  <div className="flex gap-1.5 justify-end mt-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        const next = prompt(`Logging a focus/study chunk for "${book.title}". How many minutes did you study today?`, '30');
                        if (next && !isNaN(Number(next))) {
                          logStudySession('Book', book.title, Number(next));
                          const pgs = prompt(`How many pages did you cover? Current page: ${book.currentPage}`, (book.currentPage + 12).toString());
                          if (pgs && !isNaN(Number(pgs))) {
                            updateBookPage(book.id, Number(pgs));
                          }
                        }
                      }}
                      className="p-1 px-2.5 rounded-lg border border-slate-800 bg-slate-950 text-[10px] font-bold text-slate-300 hover:border-slate-700 transition-all"
                    >
                      Log Focus
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {books.filter(b => b.status === 'Reading').length === 0 && (
              <p className="col-span-2 p-8 text-center text-xs text-slate-500 bg-slate-900/20 border border-slate-900 rounded-2xl">
                No active volumes selected. Tap on backlogs below to elevate books to active reads.
              </p>
            )}
          </div>
        </div>

        {/* Dynamic completed books/stats */}
        <div className="space-y-4">
          <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-[#10B981] bg-[#10B981]/10 px-2.5 py-1 rounded-full">COMPLETED SHELF ({books.filter(b => b.status === 'Completed').length})</span>
          <div className="bg-slate-900/30 border border-slate-950 rounded-2xl p-4 max-h-[160px] overflow-y-auto space-y-2">
            {books.filter(b => b.status === 'Completed').map((book) => (
              <div 
                key={book.id}
                className="p-2.5 bg-slate-950/40 rounded-xl border border-slate-800/40 flex justify-between items-center text-xs hover:bg-slate-900/60 transition-all cursor-pointer"
                onClick={() => setReviewBookId(book.id)}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Bookmark className="w-3.5 h-3.5 text-emerald-400 f-shrink-0" />
                  <span className="text-slate-200 font-medium truncate max-w-[140px]">{book.title}</span>
                </div>
                
                <div className="flex items-center gap-1">
                  {[...Array(book.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 text-amber-400 fill-amber-400" />
                  ))}
                </div>
              </div>
            ))}

            {books.filter(b => b.status === 'Completed').length === 0 && (
              <p className="p-6 text-center text-xs text-slate-500">Conclude volumes to verify master notes.</p>
            )}
          </div>
        </div>

      </div>

      {/* 3. Backlog bookshelf rack */}
      <div className="space-y-4">
        <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-slate-500">PLAN TO READ / BACKLOGS</span>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {books.filter(b => b.status === 'Plan to Read').map((book) => (
            <div 
              key={book.id}
              className="bg-slate-900/30 hover:bg-slate-900/60 p-3 rounded-2xl border border-slate-950 flex flex-col justify-between hover:-translate-y-1 hover:border-slate-800 transition-all group cursor-pointer"
              onClick={() => setReviewBookId(book.id)}
            >
              <div>
                <div className="aspect-[3/4] w-full bg-slate-950 rounded-xl overflow-hidden shadow-md border border-slate-800/80">
                  <img src={book.coverUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform" referrerPolicy="no-referrer" alt="" />
                </div>
                <h4 className="text-xs font-bold text-slate-300 mt-2.5 truncate">{book.title}</h4>
                <p className="text-[10px] text-slate-500 font-mono italic truncate mt-0.5">{book.author}</p>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  updateBook({ ...book, status: 'Reading' });
                }}
                className="mt-3 w-full py-1.5 rounded-lg bg-teal-500/10 text-teal-400 hover:bg-teal-500 hover:text-slate-950 font-bold text-[10px] transition-all flex items-center justify-center gap-1"
              >
                <Bookmark className="w-3 h-3" /> Start Reading
              </button>
            </div>
          ))}

          {books.filter(b => b.status === 'Plan to Read').length === 0 && (
            <p className="col-span-full p-6 text-center text-xs text-slate-500">Backlog fully exhausted.</p>
          )}
        </div>
      </div>

      {/* 4. Book Note Highlight manager overlay drawer */}
      {reviewBookId && activeBookReviewObj && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-lg overflow-hidden relative shadow-2xl my-8 max-h-[85vh] flex flex-col justify-between"
          >
            {/* Header */}
            <div className="p-5 border-b border-slate-850 flex justify-between items-start bg-slate-950/25">
              <div className="flex gap-3">
                <div className="w-12 h-16 bg-slate-900 rounded-lg overflow-hidden border border-slate-850 flex-shrink-0">
                  <img src={activeBookReviewObj.coverUrl} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <span className="text-[9px] font-mono uppercase bg-amber-400/10 text-amber-400 px-2 rounded-full border border-amber-500/20 font-bold">{activeBookReviewObj.category}</span>
                  <h4 className="font-bold text-slate-100 text-sm mt-1">{activeBookReviewObj.title}</h4>
                  <p className="text-xs text-slate-500">by {activeBookReviewObj.author}</p>
                </div>
              </div>
              <button 
                onClick={() => setReviewBookId(null)} 
                className="text-slate-400 hover:text-slate-100 p-1 bg-slate-950/40 rounded-lg border border-slate-800"
              >
                close
              </button>
            </div>

            {/* Scrolling info */}
            <div className="p-5 overflow-y-auto space-y-5 flex-1">
              
              {/* Dynamic page updates */}
              <div className="bg-slate-950/40 p-4 border border-slate-850 rounded-2xl space-y-3">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest font-bold">Progress indicator and rating</span>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-slate-400 font-mono">Page log:</span>
                    <input 
                      type="number"
                      value={activeBookReviewObj.currentPage}
                      onChange={(e) => updateBookPage(activeBookReviewObj.id, Number(e.target.value))}
                      className="w-16 bg-slate-900 border border-slate-800 p-1 text-center font-mono text-xs rounded text-slate-200 focus:outline-none"
                    />
                    <span className="text-slate-500 font-mono text-xs">/ {activeBookReviewObj.totalPages}</span>
                  </div>
                  
                  {/* Rating updates */}
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => updateBook({ ...activeBookReviewObj, rating: star })}
                        className="p-0.5 text-amber-400 focus:outline-none"
                      >
                        <Star className={`w-4 h-4 ${star <= (activeBookReviewObj.rating || 0) ? 'fill-amber-400 text-amber-400' : 'text-slate-600'}`} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Highlights stack */}
              <div className="space-y-3">
                <div className="flex justify-between items-center border-b border-slate-800/40 pb-2">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold">Captured Highlights ({activeBookReviewObj.highlights.length})</span>
                </div>
                <div className="space-y-2.5 max-h-40 overflow-y-auto">
                  {activeBookReviewObj.highlights.map((highlight, index) => (
                    <p key={index} className="p-3 bg-slate-950/45 text-xs text-slate-300 italic border-l-3 border-amber-500 rounded-r-xl leading-relaxed">
                      "{highlight}"
                    </p>
                  ))}
                  {activeBookReviewObj.highlights.length === 0 && (
                    <p className="text-[11px] text-slate-500 text-center italic py-2">No quotes logged. Capture key passages below.</p>
                  )}
                </div>

                <form onSubmit={handleAddHighlightSubmit} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Log book quotes or passages..."
                    value={newHighlight}
                    onChange={(e) => setNewHighlight(e.target.value)}
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-amber-500"
                  />
                  <button 
                    type="submit"
                    className="py-2 px-3 rounded-xl bg-amber-500 text-slate-950 text-xs font-bold font-sans"
                  >
                    Keep Highlight
                  </button>
                </form>
              </div>

              {/* Takeaways stack */}
              <div className="space-y-3 pt-3 border-t border-slate-800/40">
                <div className="flex justify-between items-center border-b border-slate-800/40 pb-2">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold">Key takeaway notes ({activeBookReviewObj.takeaways.length})</span>
                </div>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {activeBookReviewObj.takeaways.map((task, index) => (
                    <p key={index} className="flex items-start gap-2 p-2 px-3 bg-slate-950/20 text-xs text-slate-300 rounded-xl border border-slate-800/40">
                      <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>{task}</span>
                    </p>
                  ))}
                  {activeBookReviewObj.takeaways.length === 0 && (
                    <p className="text-[11px] text-slate-500 text-center italic py-2">No takeaway notes written. Document systematic goals.</p>
                  )}
                </div>

                <form onSubmit={handleAddTakeawaySubmit} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Log systematic conclusions..."
                    value={newTakeaway}
                    onChange={(e) => setNewTakeaway(e.target.value)}
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-amber-500"
                  />
                  <button 
                    type="submit"
                    className="py-2 px-3 rounded-xl bg-amber-500 text-slate-950 text-xs font-bold font-sans"
                  >
                    Log Takeaway
                  </button>
                </form>
              </div>

            </div>
          </motion.div>
        </div>
      )}

      {/* 5. Overlay Registration form */}
      {showAddForm && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-md overflow-hidden relative shadow-2xl"
          >
            <div className="p-5 border-b border-slate-805 flex justify-between items-center bg-slate-950/30">
              <h4 className="font-bold text-slate-100 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-amber-400" /> Shelf new literature volume
              </h4>
              <button 
                onClick={() => setShowAddForm(false)} 
                className="text-slate-400 hover:text-slate-100 p-1"
              >
                close
              </button>
            </div>

            <form onSubmit={handleShelfBook} className="p-5 space-y-4">
              <div>
                <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Book Title name</label>
                <input
                  type="text"
                  placeholder="e.g. Clean Code, Atomic Habits..."
                  value={bookTitle}
                  onChange={(e) => setBookTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Author</label>
                <input
                  type="text"
                  placeholder="e.g. Robert C. Martin..."
                  value={bookAuthor}
                  onChange={(e) => setBookAuthor(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Cover Image URL (Optional)</label>
                <input
                  type="text"
                  placeholder="Unsplash thumbnail picture address..."
                  value={bookCover}
                  onChange={(e) => setBookCover(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Page Count</label>
                  <input
                    type="number"
                    value={bookPages}
                    onChange={(e) => setBookPages(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Domain Category</label>
                  <select
                    value={bookCategory}
                    onChange={(e) => setBookCategory(e.target.value as CategoryType)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none"
                  >
                    <option value="Programming">Programming</option>
                    <option value="Design">Design</option>
                    <option value="Business">Business</option>
                    <option value="Languages">Languages</option>
                    <option value="Personal Development">Personal Dev</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Short initial summary goals</label>
                <textarea
                  placeholder="Focusing on patterns, SSTables review loops..."
                  value={bookNotes}
                  onChange={(e) => setBookNotes(e.target.value)}
                  rows={2}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none"
                />
              </div>

              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-800 hover:bg-slate-800 text-slate-300 text-xs font-semibold transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold transition-all"
                >
                  Shelf Book
                </button>
              </div>

            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
};
