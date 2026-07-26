import React, { useState } from 'react';
import {
  X,
  ArrowRight,
  ArrowLeft,
  Flame,
  Activity,
  Target,
  UserCheck,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { UserProfile, Gender, ActivityLevel, FitnessGoal } from '../types';
import { calculateBMR, calculateTDEE, ACTIVITY_LABELS, GOAL_LABELS, GOAL_OFFSETS } from '../utils/calculations';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveProfile: (updatedProfile: Partial<UserProfile>) => void;
  currentProfile: UserProfile;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  onClose,
  onSaveProfile,
  currentProfile,
}) => {
  const [step, setStep] = useState<number>(1);

  // Form State
  const [name, setName] = useState(currentProfile.name || 'Alex Vance');
  const [age, setAge] = useState<number>(currentProfile.age || 28);
  const [gender, setGender] = useState<Gender>(currentProfile.gender || 'male');
  const [weightKg, setWeightKg] = useState<number>(currentProfile.weightKg || 75);
  const [heightCm, setHeightCm] = useState<number>(currentProfile.heightCm || 178);
  const [activityLevel, setActivityLevel] = useState<ActivityLevel>(currentProfile.activityLevel || 'moderately');
  const [goal, setGoal] = useState<FitnessGoal>(currentProfile.goal || 'fat_loss');
  const [githubUsername, setGithubUsername] = useState<string>(currentProfile.githubUsername || '');

  if (!isOpen) return null;

  // Real-time calculation previews
  const bmr = Math.round(calculateBMR(weightKg, heightCm, age, gender));
  const tdee = calculateTDEE(bmr, activityLevel);
  const targetCal = Math.max(1200, tdee + GOAL_OFFSETS[goal]);

  const handleFinish = () => {
    onSaveProfile({
      name,
      age,
      gender,
      weightKg,
      heightCm,
      activityLevel,
      goal,
      githubUsername: githubUsername.trim() || undefined,
      isSyncedWithGithub: Boolean(githubUsername.trim()),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-xl bg-[#0f172a] border border-emerald-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl text-white overflow-hidden">
        {/* Top Glow Accent */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-gray-400 hover:text-white rounded-xl hover:bg-gray-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Wizard Header Progress */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
              <Flame className="w-4 h-4 fill-emerald-400/30" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-white">NutriSnap BMR Engine</h2>
              <p className="text-[11px] text-gray-400">Step {step} of 3 • Mifflin-St Jeor Precision</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-2 rounded-full transition-all ${
                  s === step ? 'w-8 bg-emerald-400' : s < step ? 'w-2 bg-emerald-700' : 'w-2 bg-gray-800'
                }`}
              />
            ))}
          </div>
        </div>

        {/* STEP 1: Body Metrics */}
        {step === 1 && (
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-emerald-400" />
                Personal Biometrics
              </h3>
              <p className="text-xs text-gray-400">
                We use your exact age, height, and weight to run the Mifflin-St Jeor Basal Metabolic Rate formula.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase text-gray-400 mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#182234] border border-gray-800 rounded-xl text-sm font-semibold text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-gray-400 mb-1">Biological Gender</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setGender('male')}
                    className={`py-2.5 rounded-xl text-xs font-bold transition-all border ${
                      gender === 'male'
                        ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500'
                        : 'bg-[#182234] text-gray-400 border-gray-800 hover:text-white'
                    }`}
                  >
                    Male (+5)
                  </button>
                  <button
                    type="button"
                    onClick={() => setGender('female')}
                    className={`py-2.5 rounded-xl text-xs font-bold transition-all border ${
                      gender === 'female'
                        ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500'
                        : 'bg-[#182234] text-gray-400 border-gray-800 hover:text-white'
                    }`}
                  >
                    Female (-161)
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-gray-400 mb-1">Age (Years)</label>
                <input
                  type="number"
                  min="16"
                  max="99"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full px-4 py-2.5 bg-[#182234] border border-gray-800 rounded-xl text-sm font-semibold text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-gray-400 mb-1">Weight (kg)</label>
                <input
                  type="number"
                  step="0.5"
                  min="30"
                  max="250"
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  className="w-full px-4 py-2.5 bg-[#182234] border border-gray-800 rounded-xl text-sm font-semibold text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold uppercase text-gray-400 mb-1">Height (cm)</label>
                <input
                  type="number"
                  min="120"
                  max="230"
                  value={heightCm}
                  onChange={(e) => setHeightCm(Number(e.target.value))}
                  className="w-full px-4 py-2.5 bg-[#182234] border border-gray-800 rounded-xl text-sm font-semibold text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Activity Level */}
        {step === 2 && (
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-emerald-400" />
                Select Activity Level
              </h3>
              <p className="text-xs text-gray-400">
                Your activity factor multiplies your BMR to establish your total energy expenditure (TDEE).
              </p>
            </div>

            <div className="space-y-2.5">
              {(Object.keys(ACTIVITY_LABELS) as ActivityLevel[]).map((actKey) => {
                const info = ACTIVITY_LABELS[actKey];
                const isSelected = activityLevel === actKey;
                return (
                  <div
                    key={actKey}
                    onClick={() => setActivityLevel(actKey)}
                    className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-emerald-500/10 border-emerald-500 shadow-md shadow-emerald-500/10'
                        : 'bg-[#182234] border-gray-800 hover:border-gray-700'
                    }`}
                  >
                    <div>
                      <h4 className="text-xs font-bold text-white">{info.name}</h4>
                      <p className="text-[11px] text-gray-400 mt-0.5">{info.desc}</p>
                    </div>
                    {isSelected && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 3: Fitness Goal & GitHub */}
        {step === 3 && (
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Target className="w-5 h-5 text-emerald-400" />
                Fitness Goals & Target
              </h3>
              <p className="text-xs text-gray-400">
                Select your body transformation goal to adjust your daily target calories.
              </p>
            </div>

            <div className="space-y-2.5">
              {(Object.keys(GOAL_LABELS) as FitnessGoal[]).map((gKey) => {
                const gInfo = GOAL_LABELS[gKey];
                const isSelected = goal === gKey;
                return (
                  <div
                    key={gKey}
                    onClick={() => setGoal(gKey)}
                    className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-emerald-500/10 border-emerald-500 shadow-md shadow-emerald-500/10'
                        : 'bg-[#182234] border-gray-800 hover:border-gray-700'
                    }`}
                  >
                    <div>
                      <h4 className="text-xs font-bold text-white">{gInfo.title}</h4>
                      <p className="text-[11px] text-gray-400 mt-0.5">{gInfo.desc}</p>
                    </div>
                    {isSelected && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
                  </div>
                );
              })}
            </div>

            {/* Optional GitHub Sync Link */}
            <div className="bg-[#182234] p-4 rounded-2xl border border-gray-800 space-y-2">
              <label className="block text-[11px] font-bold text-gray-300 uppercase">
                GitHub Repository Username (Optional Sync)
              </label>
              <input
                type="text"
                value={githubUsername}
                onChange={(e) => setGithubUsername(e.target.value)}
                placeholder="e.g. alexvance-fit"
                className="w-full px-3.5 py-2 bg-[#0f172a] border border-gray-700 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
              />
              <p className="text-[10px] text-gray-400">
                Syncs profile logs and exercise favorites directly with your GitHub storage vault.
              </p>
            </div>
          </div>
        )}

        {/* Live Calculation Output Card */}
        <div className="mt-6 p-4 rounded-2xl bg-[#111927] border border-emerald-500/20 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
              Mifflin-St Jeor Results
            </span>
            <div className="flex items-center gap-3 mt-1">
              <div>
                <span className="text-xs text-gray-400">BMR: </span>
                <span className="text-sm font-extrabold text-white">{bmr}</span>
                <span className="text-[10px] text-gray-400"> kcal</span>
              </div>
              <div className="w-px h-3 bg-gray-700" />
              <div>
                <span className="text-xs text-gray-400">TDEE: </span>
                <span className="text-sm font-extrabold text-white">{tdee}</span>
                <span className="text-[10px] text-gray-400"> kcal</span>
              </div>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1 justify-end">
              <Sparkles className="w-3 h-3" />
              Daily Intake Goal
            </span>
            <span className="text-xl font-extrabold text-emerald-400 font-mono">{targetCal}</span>
            <span className="text-xs text-gray-400"> kcal/day</span>
          </div>
        </div>

        {/* Wizard Footer Navigation */}
        <div className="flex items-center justify-between mt-8 pt-4 border-t border-gray-800">
          {step > 1 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-200 text-xs font-bold transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
          ) : (
            <div />
          )}

          {step < 3 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold transition-all shadow-md shadow-emerald-500/20 ml-auto"
            >
              Next Step
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleFinish}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-lime-400 hover:opacity-95 text-black text-xs font-extrabold transition-all shadow-lg shadow-emerald-500/20 ml-auto"
            >
              Save Profile & Launch
              <CheckCircle2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
