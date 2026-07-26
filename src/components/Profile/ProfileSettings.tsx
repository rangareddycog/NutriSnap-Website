import React, { useState } from 'react';
import {
  User,
  Github,
  Download,
  Upload,
  RefreshCw,
  ShieldCheck,
  CheckCircle2,
  Trash2,
  Flame,
} from 'lucide-react';
import { UserProfile, DailyLog, CalculatedMetrics } from '../../types';
import { syncToGitHubRepo, exportUserDataJSON } from '../../utils/storage';

interface ProfileSettingsProps {
  userProfile: UserProfile;
  metrics: CalculatedMetrics;
  dailyLogs: Record<string, DailyLog>;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
  onImportData: (importedProfile: UserProfile, importedLogs: Record<string, DailyLog>) => void;
  onResetData: () => void;
}

export const ProfileSettings: React.FC<ProfileSettingsProps> = ({
  userProfile,
  metrics,
  dailyLogs,
  onUpdateProfile,
  onImportData,
  onResetData,
}) => {
  const [isSyncingGithub, setIsSyncingGithub] = useState(false);
  const [githubSyncMessage, setGithubSyncMessage] = useState<string | null>(null);
  const [githubInput, setGithubInput] = useState(userProfile.githubUsername || '');

  const handleGitHubSync = async () => {
    if (!githubInput.trim()) return;
    setIsSyncingGithub(true);
    setGithubSyncMessage(null);

    const res = await syncToGitHubRepo(githubInput.trim(), userProfile, dailyLogs);
    setIsSyncingGithub(false);
    if (res.success) {
      onUpdateProfile({
        githubUsername: githubInput.trim(),
        isSyncedWithGithub: true,
      });
      setGithubSyncMessage(`Successfully synced profile & logs with ${res.repoUrl}`);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target?.result as string);
          if (parsed.profile && parsed.dailyLogs) {
            onImportData(parsed.profile, parsed.dailyLogs);
            alert('Backup data successfully imported into NutriSnap!');
          } else {
            alert('Invalid backup JSON format.');
          }
        } catch (err) {
          alert('Error parsing JSON backup file.');
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-[#0f172a] border border-gray-800 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={userProfile.avatarUrl}
              alt={userProfile.name}
              className="w-16 h-16 rounded-2xl object-cover ring-2 ring-emerald-500/30"
            />
            <div>
              <h1 className="text-2xl font-extrabold text-white">{userProfile.name}</h1>
              <p className="text-xs text-gray-400 font-mono mt-0.5">{userProfile.email}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {userProfile.gender} • {userProfile.age} yrs
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-gray-800 text-gray-300">
                  {userProfile.weightKg} kg / {userProfile.heightCm} cm
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => exportUserDataJSON(userProfile, dailyLogs)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-extrabold transition-all shadow-md"
          >
            <Download className="w-4 h-4" />
            Export JSON Backup
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* BMR / TDEE Math Card */}
        <div className="bg-[#0f172a] border border-gray-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Flame className="w-5 h-5 text-emerald-400" />
            Mifflin-St Jeor Biometric Engine
          </h3>

          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-[#182234] border border-gray-800 flex justify-between items-center">
              <div>
                <span className="text-gray-400 block font-bold">Basal Metabolic Rate (BMR)</span>
                <span className="text-[10px] text-gray-500">Calories burned at complete rest</span>
              </div>
              <span className="text-lg font-extrabold text-white font-mono">{metrics.bmr} kcal</span>
            </div>

            <div className="p-3 rounded-xl bg-[#182234] border border-gray-800 flex justify-between items-center">
              <div>
                <span className="text-gray-400 block font-bold">TDEE Total Expenditure</span>
                <span className="text-[10px] text-gray-500">Activity Multiplier Applied</span>
              </div>
              <span className="text-lg font-extrabold text-emerald-400 font-mono">{metrics.tdee} kcal</span>
            </div>

            <div className="p-3 rounded-xl bg-[#182234] border border-gray-800 flex justify-between items-center">
              <div>
                <span className="text-gray-400 block font-bold">Target Intake Goal</span>
                <span className="text-[10px] text-gray-500">Modified by goal offset</span>
              </div>
              <span className="text-lg font-extrabold text-lime-400 font-mono">{metrics.targetCalories} kcal</span>
            </div>
          </div>
        </div>

        {/* GitHub Repository Sync Card */}
        <div className="bg-[#0f172a] border border-gray-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Github className="w-5 h-5 text-white" />
            GitHub Data Persistence Sync
          </h3>

          <p className="text-xs text-gray-400 leading-relaxed">
            Link your GitHub account to sync profile preferences, food logs, and custom exercise favorites across instances.
          </p>

          <div className="space-y-3">
            <div>
              <label className="block text-[10px] font-bold uppercase text-gray-400 mb-1">GitHub Username</label>
              <input
                type="text"
                value={githubInput}
                onChange={(e) => setGithubInput(e.target.value)}
                placeholder="e.g. alexvance-fit"
                className="w-full px-3.5 py-2.5 bg-[#182234] border border-gray-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <button
              onClick={handleGitHubSync}
              disabled={isSyncingGithub || !githubInput.trim()}
              className="w-full py-2.5 rounded-xl bg-gray-800 hover:bg-gray-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all border border-gray-700 disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncingGithub ? 'animate-spin text-emerald-400' : ''}`} />
              {isSyncingGithub ? 'Syncing with GitHub...' : 'Sync Profile & Logs to GitHub'}
            </button>

            {githubSyncMessage && (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400 font-mono flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{githubSyncMessage}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Backup Import & Reset Section */}
      <div className="bg-[#0f172a] border border-gray-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-gray-800 text-gray-300">
            <Upload className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">Import Backup File</h4>
            <p className="text-xs text-gray-400">Restore your historical logs from a previous NutriSnap JSON export.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <label className="cursor-pointer px-4 py-2.5 rounded-xl bg-gray-800 hover:bg-gray-700 text-white text-xs font-bold transition-all border border-gray-700 inline-flex items-center gap-2">
            <Upload className="w-4 h-4 text-emerald-400" />
            Upload JSON
            <input type="file" accept="application/json" onChange={handleFileUpload} className="hidden" />
          </label>

          <button
            onClick={() => {
              if (confirm('Are you sure you want to reset all profile data and daily logs?')) {
                onResetData();
              }
            }}
            className="px-4 py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 text-xs font-bold transition-all flex items-center gap-1.5"
          >
            <Trash2 className="w-4 h-4" />
            Reset All
          </button>
        </div>
      </div>
    </div>
  );
};
