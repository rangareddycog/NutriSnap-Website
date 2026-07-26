import React, { useState } from 'react';
import {
  UtensilsCrossed,
  Search,
  Plus,
  Sparkles,
  Camera,
  Trash2,
  CheckCircle2,
  AlertCircle,
  BookOpen,
} from 'lucide-react';
import { FoodItem, FoodLogEntry } from '../../types';
import { HEALTHY_FOOD_DATABASE, NUTRITION_HABITS } from '../../data/nutrition';

interface NutritionGuideProps {
  foodLogs: FoodLogEntry[];
  onAddFoodLog: (entry: FoodLogEntry) => void;
  onDeleteFoodLog: (id: string) => void;
}

export const NutritionGuide: React.FC<NutritionGuideProps> = ({
  foodLogs,
  onAddFoodLog,
  onDeleteFoodLog,
}) => {
  const [activeTab, setActiveTab] = useState<'logger' | 'recipes' | 'ai_snap'>('logger');
  const [searchTerm, setSearchTerm] = useState('');

  // AI Meal Analysis States
  const [aiTextQuery, setAiTextQuery] = useState('');
  const [aiImageBase64, setAiImageBase64] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState<any>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  // Custom Quick Add Form States
  const [customName, setCustomName] = useState('');
  const [customCalories, setCustomCalories] = useState<number>(350);
  const [customProtein, setCustomProtein] = useState<number>(30);
  const [customCarbs, setCustomCarbs] = useState<number>(35);
  const [customFat, setCustomFat] = useState<number>(10);
  const [mealType, setMealType] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack'>('lunch');

  // Filter preset food items
  const filteredFoods = HEALTHY_FOOD_DATABASE.filter(
    (f) =>
      f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleQuickAddFood = (food: FoodItem) => {
    const newEntry: FoodLogEntry = {
      id: `food_${Date.now()}`,
      foodId: food.id,
      name: food.name,
      calories: food.calories,
      protein: food.protein,
      carbs: food.carbs,
      fat: food.fat,
      mealType,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      date: new Date().toISOString().split('T')[0],
    };
    onAddFoodLog(newEntry);
  };

  const handleCustomAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;

    const newEntry: FoodLogEntry = {
      id: `food_${Date.now()}`,
      name: customName,
      calories: Number(customCalories),
      protein: Number(customProtein),
      carbs: Number(customCarbs),
      fat: Number(customFat),
      mealType,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      date: new Date().toISOString().split('T')[0],
    };

    onAddFoodLog(newEntry);
    setCustomName('');
  };

  // Image upload handler
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAiImageBase64(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Run AI Analysis via backend API
  const handleRunAiAnalyze = async () => {
    if (!aiTextQuery && !aiImageBase64) return;
    setIsAiLoading(true);
    setAiError(null);
    setAiResult(null);

    try {
      const res = await fetch('/api/ai/analyze-food', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          foodQuery: aiTextQuery,
          imageBase64: aiImageBase64,
        }),
      });

      const json = await res.json();
      if (!json.success) {
        throw new Error(json.error || 'Failed to analyze food.');
      }
      setAiResult(json.data);
    } catch (err: any) {
      console.error(err);
      setAiError(err.message || 'Error communicating with AI server.');
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleAddAiResultToLog = () => {
    if (!aiResult) return;
    const newEntry: FoodLogEntry = {
      id: `food_${Date.now()}`,
      name: aiResult.name || 'AI Analyzed Meal',
      calories: Number(aiResult.calories) || 400,
      protein: Number(aiResult.protein) || 30,
      carbs: Number(aiResult.carbs) || 35,
      fat: Number(aiResult.fat) || 12,
      mealType,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      date: new Date().toISOString().split('T')[0],
    };
    onAddFoodLog(newEntry);
    setAiResult(null);
    setAiTextQuery('');
    setAiImageBase64(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-[#0f172a] border border-gray-800 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest">
              <UtensilsCrossed className="w-3.5 h-3.5" />
              Adult Nutrition Guide & Food Logger
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Nutrition Guide & <span className="text-emerald-400">Calorie Logger</span>
            </h1>
            <p className="text-xs text-gray-400 max-w-xl">
              Track your daily macros, explore high-protein meal suggestions, or scan food with Gemini AI.
            </p>
          </div>

          {/* Nav Tabs */}
          <div className="flex items-center gap-1 bg-[#182234] p-1.5 rounded-2xl border border-gray-800 text-xs font-bold">
            <button
              onClick={() => setActiveTab('logger')}
              className={`px-3.5 py-2 rounded-xl transition-all ${
                activeTab === 'logger' ? 'bg-emerald-500 text-black shadow-md' : 'text-gray-400 hover:text-white'
              }`}
            >
              Food Logger
            </button>
            <button
              onClick={() => setActiveTab('ai_snap')}
              className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
                activeTab === 'ai_snap' ? 'bg-emerald-500 text-black shadow-md' : 'text-emerald-400 hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-lime-400" />
              AI Food Snap
            </button>
            <button
              onClick={() => setActiveTab('recipes')}
              className={`px-3.5 py-2 rounded-xl transition-all ${
                activeTab === 'recipes' ? 'bg-emerald-500 text-black shadow-md' : 'text-gray-400 hover:text-white'
              }`}
            >
              Healthy Habits
            </button>
          </div>
        </div>
      </div>

      {/* TAB 1: FOOD LOGGER */}
      {activeTab === 'logger' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Custom & Search Add Column */}
          <div className="space-y-6 lg:col-span-1">
            {/* Custom Log Form */}
            <div className="bg-[#0f172a] border border-gray-800 rounded-2xl p-5 shadow-xl space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Plus className="w-4 h-4 text-emerald-400" />
                Custom Meal Logger
              </h3>

              <form onSubmit={handleCustomAddSubmit} className="space-y-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-gray-400 mb-1">Meal Type</label>
                  <select
                    value={mealType}
                    onChange={(e: any) => setMealType(e.target.value)}
                    className="w-full px-3 py-2 bg-[#182234] border border-gray-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="breakfast">Breakfast</option>
                    <option value="lunch">Lunch</option>
                    <option value="dinner">Dinner</option>
                    <option value="snack">Snack</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-gray-400 mb-1">Food Name</label>
                  <input
                    type="text"
                    required
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    placeholder="e.g. Salmon with Rice & Asparagus"
                    className="w-full px-3 py-2 bg-[#182234] border border-gray-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-gray-400 mb-1">Calories (kcal)</label>
                    <input
                      type="number"
                      required
                      value={customCalories}
                      onChange={(e) => setCustomCalories(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-[#182234] border border-gray-800 rounded-xl text-xs font-mono font-bold text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-gray-400 mb-1">Protein (g)</label>
                    <input
                      type="number"
                      required
                      value={customProtein}
                      onChange={(e) => setCustomProtein(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-[#182234] border border-gray-800 rounded-xl text-xs font-mono font-bold text-emerald-400 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-gray-400 mb-1">Carbs (g)</label>
                    <input
                      type="number"
                      required
                      value={customCarbs}
                      onChange={(e) => setCustomCarbs(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-[#182234] border border-gray-800 rounded-xl text-xs font-mono font-bold text-lime-400 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-gray-400 mb-1">Fat (g)</label>
                    <input
                      type="number"
                      required
                      value={customFat}
                      onChange={(e) => setCustomFat(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-[#182234] border border-gray-800 rounded-xl text-xs font-mono font-bold text-amber-400 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs transition-all shadow-md shadow-emerald-500/20"
                >
                  Log Custom Food
                </button>
              </form>
            </div>

            {/* Food Database Quick Picker */}
            <div className="bg-[#0f172a] border border-gray-800 rounded-2xl p-5 shadow-xl space-y-3">
              <h3 className="text-sm font-bold text-white">Quick Food Database</h3>
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search database foods..."
                  className="w-full pl-9 pr-3 py-2 bg-[#182234] border border-gray-800 rounded-xl text-xs text-white focus:outline-none"
                />
              </div>

              <div className="max-h-64 overflow-y-auto space-y-2 pr-1">
                {filteredFoods.map((f) => (
                  <div
                    key={f.id}
                    onClick={() => handleQuickAddFood(f)}
                    className="p-3 rounded-xl bg-[#182234] hover:bg-gray-800 border border-gray-800 cursor-pointer transition-colors flex items-center justify-between"
                  >
                    <div>
                      <h4 className="text-xs font-bold text-white">{f.name}</h4>
                      <p className="text-[10px] text-gray-400">
                        {f.calories} kcal • P: {f.protein}g C: {f.carbs}g F: {f.fat}g
                      </p>
                    </div>
                    <Plus className="w-4 h-4 text-emerald-400 shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Today's Logged Meals Column */}
          <div className="bg-[#0f172a] border border-gray-800 rounded-2xl p-6 shadow-xl lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <h3 className="text-base font-bold text-white">Today's Meal Log ({foodLogs.length})</h3>
              <span className="text-xs font-mono font-bold text-emerald-400">
                Total: {foodLogs.reduce((acc, f) => acc + f.calories, 0)} kcal
              </span>
            </div>

            {foodLogs.length === 0 ? (
              <div className="text-center py-16 border border-dashed border-gray-800 rounded-2xl p-6">
                <UtensilsCrossed className="w-10 h-10 text-gray-600 mx-auto mb-2" />
                <p className="text-sm font-semibold text-gray-300">No meals logged for today.</p>
                <p className="text-xs text-gray-500 mt-1">Use custom logger or AI Food Snap to record your meals.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {foodLogs.map((log) => (
                  <div
                    key={log.id}
                    className="p-4 rounded-xl bg-[#182234] border border-gray-800 flex items-center justify-between hover:border-gray-700 transition-colors"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          {log.mealType}
                        </span>
                        <h4 className="text-xs font-bold text-white">{log.name}</h4>
                      </div>
                      <p className="text-[11px] text-gray-400 font-mono">
                        P: <span className="text-emerald-400">{log.protein}g</span> | C:{' '}
                        <span className="text-lime-400">{log.carbs}g</span> | F:{' '}
                        <span className="text-amber-400">{log.fat}g</span> ({log.timestamp})
                      </p>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="text-sm font-extrabold text-white font-mono">{log.calories} kcal</span>
                      <button
                        onClick={() => onDeleteFoodLog(log.id)}
                        className="p-2 text-gray-500 hover:text-red-400 rounded-lg hover:bg-gray-800 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: AI FOOD SNAP & SCANNER */}
      {activeTab === 'ai_snap' && (
        <div className="bg-[#0f172a] border border-gray-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex items-start gap-3 border-b border-gray-800 pb-4">
            <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              <Sparkles className="w-6 h-6 text-lime-400 animate-pulse" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-white">Gemini AI Food Analyzer</h2>
              <p className="text-xs text-gray-400">
                Snap a meal photo or describe your plate to calculate exact calories, macro breakdown, and health rating.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Input Options */}
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-gray-300 mb-1.5">
                  Option 1: Upload Meal Photo
                </label>
                <div className="relative border-2 border-dashed border-gray-700 hover:border-emerald-500 rounded-2xl p-6 text-center transition-colors bg-[#182234]">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  {aiImageBase64 ? (
                    <div className="space-y-2">
                      <img
                        src={aiImageBase64}
                        alt="Uploaded meal"
                        className="w-32 h-32 object-cover rounded-xl mx-auto border border-emerald-400"
                      />
                      <p className="text-xs text-emerald-400 font-bold">Image Ready for Gemini AI</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Camera className="w-8 h-8 text-emerald-400 mx-auto" />
                      <p className="text-xs font-semibold text-gray-300">Click or Drag & Drop Meal Photo</p>
                      <p className="text-[10px] text-gray-500">Supports JPG, PNG, WEBP</p>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-300 mb-1.5">
                  Option 2: Describe Meal in Plain Words
                </label>
                <textarea
                  rows={3}
                  value={aiTextQuery}
                  onChange={(e) => setAiTextQuery(e.target.value)}
                  placeholder="e.g. 200g grilled salmon, 1 cup brown rice, and steamed broccoli with olive oil"
                  className="w-full p-3.5 bg-[#182234] border border-gray-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <button
                onClick={handleRunAiAnalyze}
                disabled={isAiLoading || (!aiTextQuery && !aiImageBase64)}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-lime-400 hover:opacity-95 text-black font-extrabold text-xs transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isAiLoading ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-spin text-black" />
                    Analyzing with Gemini AI...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-black" />
                    Analyze Food & Estimate Macros
                  </>
                )}
              </button>

              {aiError && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{aiError}</span>
                </div>
              )}
            </div>

            {/* AI Output Result Box */}
            <div className="bg-[#182234] border border-gray-800 rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Gemini AI Nutrition Report
                </h3>

                {aiResult ? (
                  <div className="space-y-4 animate-fade-in">
                    <div>
                      <h4 className="text-lg font-bold text-emerald-400">{aiResult.name}</h4>
                      <p className="text-xs text-gray-400">Serving size: {aiResult.servingSize || 'Standard plate'}</p>
                    </div>

                    <div className="grid grid-cols-4 gap-2 text-center">
                      <div className="bg-[#0f172a] p-2.5 rounded-xl border border-gray-800">
                        <span className="text-[10px] text-gray-400 uppercase block">Calories</span>
                        <span className="text-sm font-bold text-white font-mono">{aiResult.calories}</span>
                      </div>
                      <div className="bg-[#0f172a] p-2.5 rounded-xl border border-gray-800">
                        <span className="text-[10px] text-gray-400 uppercase block">Protein</span>
                        <span className="text-sm font-bold text-emerald-400 font-mono">{aiResult.protein}g</span>
                      </div>
                      <div className="bg-[#0f172a] p-2.5 rounded-xl border border-gray-800">
                        <span className="text-[10px] text-gray-400 uppercase block">Carbs</span>
                        <span className="text-sm font-bold text-lime-400 font-mono">{aiResult.carbs}g</span>
                      </div>
                      <div className="bg-[#0f172a] p-2.5 rounded-xl border border-gray-800">
                        <span className="text-[10px] text-gray-400 uppercase block">Fat</span>
                        <span className="text-sm font-bold text-amber-400 font-mono">{aiResult.fat}g</span>
                      </div>
                    </div>

                    <p className="text-xs text-gray-300 leading-relaxed bg-[#0f172a] p-3 rounded-xl border border-gray-800">
                      {aiResult.summary}
                    </p>

                    <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 font-medium">
                      💡 <strong>Pro Tip:</strong> {aiResult.macroTip}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-16 text-gray-500 space-y-2">
                    <Sparkles className="w-10 h-10 mx-auto text-gray-600" />
                    <p className="text-xs">Upload a meal photo or enter a text description to view AI analysis.</p>
                  </div>
                )}
              </div>

              {aiResult && (
                <button
                  onClick={handleAddAiResultToLog}
                  className="mt-6 w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs transition-all"
                >
                  Confirm & Add to Today's Food Log
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: HEALTHY HABITS */}
      {activeTab === 'recipes' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {NUTRITION_HABITS.map((habit, idx) => (
            <div
              key={idx}
              className="bg-[#0f172a] border border-gray-800 rounded-2xl p-6 shadow-xl flex items-start gap-4"
            >
              <div className="text-3xl p-3 bg-[#182234] rounded-2xl border border-gray-800 shrink-0">
                {habit.icon}
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-white">{habit.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{habit.desc}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
