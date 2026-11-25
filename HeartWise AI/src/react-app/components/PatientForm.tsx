import React from "react";
import { useState } from 'react';
import { Heart, User, Activity, TrendingUp } from 'lucide-react';
import { PatientData } from '@/shared/types';

interface PatientFormProps {
  onSubmit: (data: PatientData) => Promise<void>;
  loading: boolean;
}

export default function PatientForm({ onSubmit, loading }: PatientFormProps) {
  const [formData, setFormData] = useState<PatientData>({
    age: 50,
    sex: 1,
    chestPainType: 0,
    restingBloodPressure: 120,
    cholesterol: 200,
    fastingBloodSugar: 0,
    restingECG: 0,
    maxHeartRate: 150,
    exerciseAngina: 0,
    stDepression: 0,
    stSlope: 1,
    ca: 0,
    thal: 2
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(formData);
  };

  const handleChange = (field: keyof PatientData, value: number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      <div className="bg-gradient-to-r from-red-500 to-pink-600 p-6">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-3 rounded-xl">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">تقييم مخاطر القلب</h2>
            <p className="text-red-100">أدخل البيانات الطبية للمريض</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Demographics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="age-input" className="flex items-center gap-2 text-sm font-medium text-gray-700">
              <User className="w-4 h-4" />
              العمر (Age)
            </label>
            <input
              id="age-input"
              type="number"
              min="1"
              max="120"
              value={formData.age}
              onChange={(e) => handleChange('age', parseInt(e.target.value))}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-4 focus:ring-red-100 transition-all"
              title="العمر (Age)"
              placeholder="أدخل العمر"
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="sex-select" className="flex items-center gap-2 text-sm font-medium text-gray-700">
              <User className="w-4 h-4" />
              الجنس (Sex)
            </label>
            <select
              id="sex-select"
              value={formData.sex}
              onChange={(e) => handleChange('sex', parseInt(e.target.value))}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-4 focus:ring-red-100 transition-all"
            >
              <option value={0}>أنثى (Female)</option>
              <option value={1}>ذكر (Male)</option>
            </select>
          </div>
        </div>

        {/* Cardiovascular Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="bp-input" className="flex items-center gap-2 text-sm font-medium text-gray-700">
              <Activity className="w-4 h-4" />
              ضغط الدم أثناء الراحة (mmHg)
            </label>
            <input
              id="bp-input"
              type="number"
              min="50"
              max="300"
              value={formData.restingBloodPressure}
              onChange={(e) => handleChange('restingBloodPressure', parseInt(e.target.value))}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-4 focus:ring-red-100 transition-all"
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="chol-input" className="flex items-center gap-2 text-sm font-medium text-gray-700">
              <TrendingUp className="w-4 h-4" />
              الكولسترول (mg/dl)
            </label>
            <input
              id="chol-input"
              type="number"
              min="100"
              max="600"
              value={formData.cholesterol}
              onChange={(e) => handleChange('cholesterol', parseInt(e.target.value))}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-4 focus:ring-red-100 transition-all"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="heart-rate-input" className="flex items-center gap-2 text-sm font-medium text-gray-700">
              <Heart className="w-4 h-4" />
              أقصى معدل ضربات القلب (bpm)
            </label>
            <input
              id="heart-rate-input"
              type="number"
              min="50"
              max="250"
              value={formData.maxHeartRate}
              onChange={(e) => handleChange('maxHeartRate', parseInt(e.target.value))}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-4 focus:ring-red-100 transition-all"
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="chest-pain-select" className="text-sm font-medium text-gray-700">نوع ألم الصدر</label>
            <select
              id="chest-pain-select"
              value={formData.chestPainType}
              onChange={(e) => handleChange('chestPainType', parseInt(e.target.value))}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-4 focus:ring-red-100 transition-all"
            >
              <option value={0}>ذبحة صدرية نموذجية</option>
              <option value={1}>ذبحة صدرية غير نموذجية</option>
              <option value={2}>ألم غير متعلق بالذبحة</option>
              <option value={3}>بدون أعراض</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label htmlFor="fasting-sugar-select" className="text-sm font-medium text-gray-700">سكر الدم الصائم</label>
            <select
              id="fasting-sugar-select"
              value={formData.fastingBloodSugar}
              onChange={(e) => handleChange('fastingBloodSugar', parseInt(e.target.value))}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-4 focus:ring-red-100 transition-all"
            >
              <option value={0}>≤ 120 mg/dl</option>
              <option value={1}>&gt; 120 mg/dl</option>
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="ecg-select" className="text-sm font-medium text-gray-700">تخطيط القلب أثناء الراحة</label>
            <select
              id="ecg-select"
              value={formData.restingECG}
              onChange={(e) => handleChange('restingECG', parseInt(e.target.value))}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-4 focus:ring-red-100 transition-all"
            >
              <option value={0}>طبيعي</option>
              <option value={1}>اضطراب ST-T</option>
              <option value={2}>تضخم البطين الأيسر</option>
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="exercise-angina-select" className="text-sm font-medium text-gray-700">ذبحة صدرية بالمجهود</label>
            <select
              id="exercise-angina-select"
              value={formData.exerciseAngina}
              onChange={(e) => handleChange('exerciseAngina', parseInt(e.target.value))}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-4 focus:ring-red-100 transition-all"
            >
              <option value={0}>لا</option>
              <option value={1}>نعم</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="st-depression-input" className="text-sm font-medium text-gray-700">انخفاض ST</label>
            <input
              id="st-depression-input"
              type="number"
              min="0"
              max="10"
              step="0.1"
              value={formData.stDepression}
              onChange={(e) => handleChange('stDepression', parseFloat(e.target.value))}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-4 focus:ring-red-100 transition-all"
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="st-slope-select" className="text-sm font-medium text-gray-700">ميل ST</label>
            <select
              id="st-slope-select"
              value={formData.stSlope}
              onChange={(e) => handleChange('stSlope', parseInt(e.target.value))}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-4 focus:ring-red-100 transition-all"
            >
              <option value={0}>صاعد</option>
              <option value={1}>مسطح</option>
              <option value={2}>هابط</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="space-y-2">
            <label htmlFor="ca-select" className="text-sm font-medium text-gray-700">
              عدد الأوعية الدموية الرئيسية
            </label>

            <select
              id="ca-select"
              aria-label="عدد الأوعية الدموية الرئيسية"
              value={formData.ca}
              onChange={(e) => handleChange('ca', parseInt(e.target.value))}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-4 focus:ring-red-100 transition-all"
            >
              <option value={0}>0 - لا توجد شرايين متأثرة</option>
              <option value={1}>1 - شريان واحد متأثر</option>
              <option value={2}>2 - شريانان متأثران</option>
              <option value={3}>3 - ثلاثة شرايين متأثرة</option>
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="thal-select" className="text-sm font-medium text-gray-700">
              نتيجة فحص تروية عضلة القلب (Thal)
            </label>

            <select
              id="thal-select"
              aria-label="نتيجة فحص تروية عضلة القلب"
              value={formData.thal}
              onChange={(e) => handleChange('thal', parseInt(e.target.value))}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 focus:ring-4 focus:ring-red-100 transition-all"
            >
              <option value={0}>
                0 - طبيعي (Normal)
              </option>

              <option value={1}>
                1 - خلل ثابت (Fixed Defect)
              </option>

              <option value={2}>
                2 - خلل قابل للعكس ويظهر مع المجهود (Reversible Defect)
              </option>

              <option value={3}>
                3 - غير معروف أو قيمة أخرى
              </option>
            </select>
          </div>

        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
        >
          {loading ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              جاري التحليل...
            </div>



          ) : (
            'تحليل مخاطر القلب'
          )}
        </button>
      </form>
    </div>
  );
}
