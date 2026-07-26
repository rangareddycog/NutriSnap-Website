import React, { useState } from 'react';
import { X, Sparkles, Send, Dumbbell, Flame, CheckCircle2, AlertCircle } from 'lucide-react';
import { UserProfile, CalculatedMetrics } from '../types';

interface AICoachModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  metrics: CalculatedMetrics;
}

export const AICoachModal: React.FC<AICoachModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  metrics,
}) => {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [adviceText, setAdviceText] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleAskCoach = async (presetQuery?: string) => {
    const qToUse = presetQuery || query;
    if (!qToUse.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/ai/fitness-advice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userProfile: {
            age: userProfile.age,
            weightKg: userProfile.weightKg,
            heightCm: userProfile.heightCm,
            gender: userProfile.gender,
            goal: userProfile.goal,
            bmr: metrics.bmr,
            tdee: metrics.tdee,
            targetCalories: metrics.targetCalories,
          },
          query: qToUse,
        }),
      });

      const json = await res.json();
      if (!json.success) throw new Error(json.error || 'Failed to fetch AI coach advice.');
      setAdviceText(json.advice);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Error communicating with AI coach.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-[#0f172a] border border-emerald-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl text-white space-y-6">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-gray-400 hover:text-white rounded-xl hover:bg-gray-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 border-b border-gray-800 pb-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-lime-400 p-[2px] shadow-lg shadow-emerald-500/20">
            <div className="w-full h-full bg-[#0b1322] rounded-[14px] flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-lime-400 animate-spin-slow" />
            </div>
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-white">NutriSnap AI Performance Coach</h2>
            <p className="text-xs text-gray-400">
              Personalized sports nutrition & MET workout advice tailored to your {metrics.targetCalories} kcal goal.
            </p>
          </div>
        </div>

        {/* Preset Prompt Chips */}
        <div className="space-y-2">
          <span className="text-[10px] font-bold uppercase text-gray-400 tracking-wider">Suggested Questions:</span>
          <div className="flex items-center gap-2 flex-wrap">
            {[
              'Optimal pre-workout meal timing for fat loss',
              'How to break a weight loss plateau',
              'Best high-MET exercises for 30 min home workout',
              'Macro split for lean muscle retention',
            ].map((chip) => (
              <button
                key={chip}
                onClick={() => {
                  setQuery(chip);
                  handleAskCoach(chip);
                }}
                className="text-[11px] font-medium px-3 py-1.5 rounded-xl bg-[#182234] hover:bg-emerald-500/20 hover:text-emerald-300 text-gray-300 border border-gray-800 transition-colors"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAskCoach()}
            placeholder="Ask AI Coach anything about your nutrition, MET burn, or workout routine..."
            className="flex-1 px-4 py-3 bg-[#182234] border border-gray-800 rounded-xl text-xs text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500"
          />
          <button
            onClick={() => handleAskCoach()}
            disabled={isLoading || !query.trim()}
            className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs transition-all shadow-md shadow-emerald-500/20 flex items-center gap-2 disabled:opacity-50"
          >
            {isLoading ? <Sparkles className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            Ask
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Advice Output Box */}
        {adviceText && (
          <div className="p-5 rounded-2xl bg-[#182234] border border-emerald-500/30 space-y-3 max-h-72 overflow-y-auto">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
              <CheckCircle2 className="w-4 h-4" />
              <span>Coach Guidance</span>
            </div>
            <div className="text-xs text-gray-200 leading-relaxed whitespace-pre-line font-sans">
              {adviceText}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
