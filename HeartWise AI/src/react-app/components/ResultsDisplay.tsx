import { CheckCircle, AlertTriangle, Heart, TrendingUp, Activity } from 'lucide-react';
import { PredictionResult } from '@/shared/types';

interface ResultsDisplayProps {
  result: PredictionResult;
}

export default function ResultsDisplay({ result }: ResultsDisplayProps) {
  const isHighRisk = result.prediction === 1;
  const riskColor = isHighRisk ? 'red' : 'green';
  const RiskIcon = isHighRisk ? AlertTriangle : CheckCircle;

  return (
    <div className="space-y-6">
      {/* Risk Score Card */}
      <div className={`bg-gradient-to-r ${isHighRisk ? 'from-red-500 to-red-600' : 'from-green-500 to-emerald-600'} rounded-2xl p-6 text-white shadow-xl`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 p-3 rounded-xl">
              <RiskIcon className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">{result.riskLevel}</h3>
              <p className="text-white/80">مستوى المخاطر</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold">{result.riskScore}</div>
            <div className="text-white/80">من 100</div>
          </div>
        </div>
      </div>

      {/* Risk Score Gauge */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
        <div className="flex items-center gap-3 mb-4">
          <Heart className={`w-6 h-6 text-${riskColor}-500`} />
          <h4 className="text-lg font-semibold text-gray-800">مؤشر المخاطر</h4>
        </div>
        
        <div className="relative">
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div 
              className={`h-4 rounded-full bg-gradient-to-r ${
                result.riskScore < 30 
                  ? 'from-green-400 to-green-500' 
                  : result.riskScore < 70 
                    ? 'from-yellow-400 to-orange-500' 
                    : 'from-red-400 to-red-500'
              } transition-all duration-1000 ease-out`}
              style={{ width: `${result.riskScore}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-2">
            <span>منخفض</span>
            <span>متوسط</span>
            <span>مرتفع</span>
          </div>
        </div>
      </div>

      {/* Risk Factors */}
      {result.riskFactors.length > 0 && (
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="w-6 h-6 text-orange-500" />
            <h4 className="text-lg font-semibold text-gray-800">عوامل الخطر المحددة</h4>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {result.riskFactors.map((factor, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-orange-50 rounded-xl border-l-4 border-orange-400">
                <AlertTriangle className="w-5 h-5 text-orange-500 flex-shrink-0" />
                <span className="text-gray-700">{factor}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recommendations */}
      {result.recommendations.length > 0 && (
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <Activity className="w-6 h-6 text-blue-500" />
            <h4 className="text-lg font-semibold text-gray-800">التوصيات الطبية</h4>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {result.recommendations.map((recommendation, index) => (
              <div key={index} className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl border-l-4 border-blue-400">
                <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">{recommendation}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Medical Disclaimer */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-yellow-800">
            <p className="font-semibold mb-1">تنبيه طبي مهم</p>
            <p>هذا التقييم هو أداة مساعدة فقط ولا يغني عن الاستشارة الطبية المتخصصة. يُرجى مراجعة طبيب القلب للحصول على تشخيص دقيق وخطة علاج مناسبة.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
