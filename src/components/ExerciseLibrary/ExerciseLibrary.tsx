import React, { useState } from 'react';
import {
  Search,
  Dumbbell,
  Zap,
  Flame,
  Star,
  ChevronDown,
  ChevronUp,
  Check,
  Plus,
  Bookmark,
} from 'lucide-react';
import { ExerciseItem } from '../../types';
import { EXERCISE_LIBRARY } from '../../data/exercises';

interface ExerciseLibraryProps {
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onLogExerciseToToday: (exercise: ExerciseItem, durationMinutes: number) => void;
}

export const ExerciseLibrary: React.FC<ExerciseLibraryProps> = ({
  favorites,
  onToggleFavorite,
  onLogExerciseToToday,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<string | null>(EXERCISE_LIBRARY[0].id);
  const [durationInputMap, setDurationInputMap] = useState<Record<string, number>>({});
  const [loggedStatusMap, setLoggedStatusMap] = useState<Record<string, boolean>>({});

  const filteredExercises = EXERCISE_LIBRARY.filter((ex) => {
    const matchesSearch =
      ex.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ex.muscleGroups.some((m) => m.toLowerCase().includes(searchTerm.toLowerCase())) ||
      ex.fatBurningTip.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || ex.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleLogClick = (ex: ExerciseItem) => {
    const dur = durationInputMap[ex.id] || 30;
    onLogExerciseToToday(ex, dur);
    setLoggedStatusMap((prev) => ({ ...prev, [ex.id]: true }));
    setTimeout(() => {
      setLoggedStatusMap((prev) => ({ ...prev, [ex.id]: false }));
    }, 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-[#0f172a] border border-gray-800 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest">
              <Dumbbell className="w-3.5 h-3.5" />
              Verified Exercise Engine
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Exercise Library & <span className="text-emerald-400">Fat Burning Tips</span>
            </h1>
            <p className="text-xs text-gray-400 max-w-xl">
              Step-by-step instructions, MET metabolic intensity ratings, targeted muscle groups, and science-backed fat loss callouts.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono font-bold bg-[#182234] px-4 py-2 rounded-xl border border-gray-800">
            <Bookmark className="w-4 h-4 text-emerald-400" />
            <span className="text-gray-300">{favorites.length} Saved Favorites</span>
          </div>
        </div>

        {/* Search & Category Filter */}
        <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search exercise, muscle (Quads, Lats, Core) or fat burning tip..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#182234] border border-gray-800 rounded-xl text-xs text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {['all', 'strength', 'cardio', 'hiit', 'core', 'mobility'].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  categoryFilter === cat
                    ? 'bg-emerald-500 text-black shadow-md shadow-emerald-500/20'
                    : 'bg-[#182234] text-gray-400 border border-gray-800 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Exercise Cards Grid */}
      <div className="space-y-4">
        {filteredExercises.length === 0 ? (
          <div className="text-center py-12 bg-[#0f172a] border border-dashed border-gray-800 rounded-3xl p-8">
            <Dumbbell className="w-12 h-12 text-gray-600 mx-auto mb-3" />
            <p className="text-base font-bold text-gray-300">No exercises found matching "{searchTerm}"</p>
            <p className="text-xs text-gray-500 mt-1">Try searching for alternative keywords like HIIT, Deadlift, or Core.</p>
          </div>
        ) : (
          filteredExercises.map((ex) => {
            const isFav = favorites.includes(ex.id);
            const isExpanded = expandedId === ex.id;
            const currentDur = durationInputMap[ex.id] || 30;
            const isJustLogged = loggedStatusMap[ex.id];

            return (
              <div
                key={ex.id}
                className={`bg-[#0f172a] border rounded-2xl transition-all overflow-hidden ${
                  isExpanded ? 'border-emerald-500/50 shadow-xl' : 'border-gray-800 hover:border-gray-700'
                }`}
              >
                {/* Header Row */}
                <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    {/* Favorite Star */}
                    <button
                      onClick={() => onToggleFavorite(ex.id)}
                      className={`p-2 rounded-xl border transition-colors ${
                        isFav
                          ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                          : 'bg-[#182234] text-gray-500 border-gray-800 hover:text-amber-400'
                      }`}
                      title={isFav ? 'Remove from favorites' : 'Add to favorites'}
                    >
                      <Star className={`w-4 h-4 ${isFav ? 'fill-amber-400' : ''}`} />
                    </button>

                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-base font-bold text-white">{ex.title}</h3>
                        <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                          {ex.met} MET
                        </span>
                        <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-gray-800 text-gray-300">
                          {ex.difficulty}
                        </span>
                      </div>

                      {/* Muscle Group Badges */}
                      <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                        {ex.muscleGroups.map((m) => (
                          <span
                            key={m}
                            className="text-[10px] font-semibold text-gray-400 bg-[#182234] px-2 py-0.5 rounded-md border border-gray-800"
                          >
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions Right */}
                  <div className="flex items-center gap-3">
                    {/* Quick Duration Input */}
                    <div className="flex items-center gap-1 bg-[#182234] px-2 py-1 rounded-xl border border-gray-800 text-xs font-mono">
                      <input
                        type="number"
                        min="5"
                        max="180"
                        value={currentDur}
                        onChange={(e) =>
                          setDurationInputMap((prev) => ({ ...prev, [ex.id]: Number(e.target.value) }))
                        }
                        className="w-12 bg-transparent text-center font-bold text-emerald-400 focus:outline-none"
                      />
                      <span className="text-gray-400 text-[10px]">min</span>
                    </div>

                    {/* Log Activity Button */}
                    <button
                      onClick={() => handleLogClick(ex)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                        isJustLogged
                          ? 'bg-emerald-400 text-black'
                          : 'bg-emerald-500 hover:bg-emerald-400 text-black shadow-md shadow-emerald-500/10'
                      }`}
                    >
                      {isJustLogged ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Logged!
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          Log Workout
                        </>
                      )}
                    </button>

                    {/* Toggle Expand */}
                    <button
                      onClick={() => setExpandedId(isExpanded ? null : ex.id)}
                      className="p-2 text-gray-400 hover:text-white rounded-xl hover:bg-gray-800 transition-colors"
                    >
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="px-5 pb-6 pt-2 border-t border-gray-800/60 bg-[#0b1322]/50 space-y-4">
                    {/* FAT BURNING TIP CALLOUT BOX */}
                    <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-[#102a1c]/60 to-emerald-950/40 border border-emerald-500/30 flex items-start gap-3 shadow-inner">
                      <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 shrink-0">
                        <Flame className="w-5 h-5 fill-emerald-400/20" />
                      </div>
                      <div>
                        <h4 className="text-xs font-extrabold text-emerald-400 uppercase tracking-widest flex items-center gap-1">
                          Fat Burning Tip
                        </h4>
                        <p className="text-xs text-gray-200 mt-1 leading-relaxed">{ex.fatBurningTip}</p>
                      </div>
                    </div>

                    {/* Instructions */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-gray-300 uppercase tracking-wider">Step-by-Step Execution</h4>
                      <ol className="space-y-1.5 list-decimal list-inside text-xs text-gray-300 pl-1">
                        {ex.instructions.map((stepText, idx) => (
                          <li key={idx} className="leading-relaxed">
                            <span className="text-gray-300">{stepText}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-gray-500 pt-2">
                      <span>Equipment Required: <strong className="text-gray-300">{ex.equipment}</strong></span>
                      <span>Target Category: <strong className="text-emerald-400 capitalize">{ex.category}</strong></span>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
