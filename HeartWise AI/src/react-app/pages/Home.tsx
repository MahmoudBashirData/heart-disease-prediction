import { useState } from 'react';
import { Heart, History } from 'lucide-react';
import { Link } from 'react-router';
import PatientForm from '../components/PatientForm';
import type { PatientData, PredictionResult } from '../../shared/types';

export default function Home() {
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const handlePrediction = async (data: PatientData) => {
    setLoading(true);
    try {
      // 1. الحصول على التنبؤ من Flask (سيرفر الذكاء الاصطناعي)
      console.log("جاري الإرسال إلى Flask:", data);
      const flaskRes = await fetch('http://127.0.0.1:5000/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify([data]),
      });

      if (!flaskRes.ok) {
        const errorData = await flaskRes.json();
        throw new Error(`مشكلة في Flask: ${errorData.error || flaskRes.statusText}`);
      }

      const flaskData = await flaskRes.json();
      const prediction = flaskData[0];
      console.log("نتيجة التنبؤ من Flask:", prediction);

      // 2. حفظ النتيجة في الـ Worker (استخدام مسار نسبي لضمان عمل السجل)
      console.log("جاري الحفظ في قاعدة البيانات (Worker)...");
      const workerRes = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          prediction: prediction.prediction,
          riskScore: Math.round(prediction.probability * 100)
        }),
      });

      if (!workerRes.ok) {
        console.warn("تنبيه: تم التنبؤ بنجاح ولكن فشل الحفظ في السجل.");
      }

      setResult(prediction);
    } catch (error: any) {
      console.error("تفاصيل الخطأ:", error);
      alert(`خطأ: ${error.message || 'تأكد من تشغيل Flask (5000) وفتح الموقع من الرابط http://localhost:8787'}`);
    } finally {
      setLoading(false);
    }
  };

  if (showForm && !result) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <button onClick={() => setShowForm(false)} className="text-red-600 mb-4">← رجوع</button>
        <PatientForm onSubmit={handlePrediction} loading={loading} />
      </div>
    );
  }

  if (result) {
    const isAtRisk = result.prediction === 1;
    return (
      <div className={`min-h-screen flex flex-col items-center justify-center text-white ${isAtRisk ? 'bg-red-600' : 'bg-green-600'}`}>
        <Heart className="w-20 h-20 mb-4 animate-pulse" />
        <h2 className="text-3xl font-bold mb-2">{isAtRisk ? 'احتمالية إصابة مرتفعة' : 'القلب سليم'}</h2>
        <p className="mb-6 text-xl">النسبة: {(result.probability * 100).toFixed(1)}%</p>
        <div className="flex gap-4">
          <button onClick={() => { setResult(null); setShowForm(false); }} className="bg-white text-gray-800 px-6 py-2 rounded-lg">تقييم جديد</button>
          <Link to="/history" className="bg-black/20 px-6 py-2 rounded-lg border border-white/50">عرض السجل</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-red-500 text-white">
      <Heart className="w-16 h-16 mb-4" />
      <h1 className="text-4xl font-bold mb-2">HeartWise AI</h1>
      <p className="mb-8">نظام ذكي لتقييم مخاطر القلب</p>
      <button onClick={() => setShowForm(true)} className="bg-white text-red-600 px-10 py-3 rounded-xl font-bold shadow-lg">ابدأ الآن</button>
      <Link to="/history" className="mt-6 flex items-center gap-2 underline text-red-100"><History size={18} /> السجلات السابقة</Link>
    </div>
  );
}
