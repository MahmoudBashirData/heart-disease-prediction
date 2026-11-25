import { useState, useEffect } from 'react';
import { History, Heart, Calendar, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';

export default function HistoryPage() {
  const [patients, setPatients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      // ✅ استخدام مسار نسبي لضمان الاتصال بقاعدة البيانات الصحيحة
      const response = await fetch('/api/patients');
      if (response.ok) {
        const data = await response.json();
        setPatients(Array.isArray(data) ? data : []);
      } else {
        console.error("فشل جلب البيانات من السيرفر");
      }
    } catch (error) {
      console.error('Error fetching patients:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "تاريخ غير معروف";
    return new Date(dateString).toLocaleDateString('ar-EG', {
      year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin"><Heart className="w-12 h-12 text-red-500" /></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto">
        <Link to="/" className="flex items-center gap-2 text-red-600 mb-6 hover:underline font-bold">
          <ArrowLeft size={20} /> الرجوع للرئيسية
        </Link>

        <div className="bg-white rounded-2xl shadow-sm p-6 mb-8 flex items-center gap-4 border border-gray-100">
          <div className="bg-red-100 p-3 rounded-xl"><History className="w-8 h-8 text-red-600" /></div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">سجل المرضى</h1>
            <p className="text-gray-600">عرض الفحوصات المخزنة في قاعدة بيانات SQLite</p>
          </div>
        </div>

        {patients.length === 0 ? (
          <div className="bg-white rounded-2xl p-20 text-center border border-dashed border-gray-300">
            <Heart className="w-16 h-16 text-gray-200 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">لا توجد سجلات حالياً.</p>
            <p className="text-sm text-gray-400">تأكد من عمل فحص جديد أولاً.</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-right">
                <thead className="bg-gray-50 text-gray-500 text-sm">
                  <tr>
                    <th className="p-4">رقم الحالة</th>
                    <th className="p-4">البيانات الأساسية</th>
                    <th className="p-4 text-center">النتيجة</th>
                    <th className="p-4">التاريخ والوقت</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {patients.map((p) => (
                    <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                      <td className="p-4 font-bold text-gray-700"># {p.id}</td>
                      <td className="p-4 text-gray-600">
                        {p.age} سنة / {p.sex === 1 ? 'ذكر' : 'أنثى'}
                      </td>
                      <td className="p-4 text-center">
                        <span className={`px-4 py-1 rounded-full text-xs font-bold ${p.prediction === 1 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                          }`}>
                          {p.prediction === 1 ? 'مخاطر عالية' : 'مخاطر منخفضة'}
                        </span>
                        <div className="text-[10px] text-gray-400 mt-1">النسبة: {p.risk_score}%</div>
                      </td>
                      <td className="p-4 text-gray-400 text-sm flex items-center gap-1 justify-end">
                        <Calendar size={14} /> {formatDate(p.created_at)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
