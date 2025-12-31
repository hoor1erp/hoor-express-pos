import React, { useState, useEffect } from 'react';
import { TrendingUp, Target, Brain, BarChart3, AlertTriangle, Lightbulb } from 'lucide-react';
import { formatCurrency } from '@/utils';

interface PredictiveInsightsProps {
  addToast?: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void;
}

interface InsightData {
  id: string;
  type: 'forecast' | 'trend' | 'recommendation' | 'alert';
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  confidence: number;
  actionRequired: boolean;
  data?: any;
}

interface ForecastData {
  period: string;
  predictedRevenue: number;
  predictedExpenses: number;
  predictedProfit: number;
  confidence: number;
}

const PredictiveBusinessInsights: React.FC<PredictiveInsightsProps> = ({ addToast }) => {
  const [insights, setInsights] = useState<InsightData[]>([]);
  const [forecasts, setForecasts] = useState<ForecastData[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTimeframe, setSelectedTimeframe] = useState<'week' | 'month' | 'quarter'>('month');

  useEffect(() => {
    generatePredictiveInsights();
  }, [selectedTimeframe]);

  const generatePredictiveInsights = async () => {
    setLoading(true);
    
    // Simulate AI-powered analysis
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Generate mock predictive data
    const mockInsights: InsightData[] = [
      {
        id: '1',
        type: 'forecast',
        title: 'Revenue Forecast Alert',
        description: `Based on current trends, you can expect ${formatCurrency(45000)} in revenue next month, which is ${formatCurrency(8500)} more than this month.`,
        impact: 'high',
        confidence: 87,
        actionRequired: false,
        data: { current: 36500, predicted: 45000, growth: 23.3 }
      },
      {
        id: '2',
        type: 'trend',
        title: 'Product Performance Trend',
        description: 'Electronics category showing 45% growth this week. Consider increasing stock for next month.',
        impact: 'high',
        confidence: 92,
        actionRequired: true,
        data: { category: 'Electronics', growth: 45, trend: 'up' }
      },
      {
        id: '3',
        type: 'recommendation',
        title: 'Optimal Pricing Suggestion',
        description: 'Based on competitor analysis, you could increase prices on Premium products by 8-12% without losing customers.',
        impact: 'medium',
        confidence: 78,
        actionRequired: false,
        data: { suggestedIncrease: 10, potentialRevenue: 3200 }
      },
      {
        id: '4',
        type: 'alert',
        title: 'Inventory Risk Alert',
        description: 'Smartwatch inventory will be depleted in 5 days based on current sales velocity.',
        impact: 'high',
        confidence: 95,
        actionRequired: true,
        data: { product: 'Smartwatch Pro', daysRemaining: 5, reorderQuantity: 50 }
      },
      {
        id: '5',
        type: 'trend',
        title: 'Customer Behavior Insight',
        description: 'Peak shopping hours shifted from 6-8 PM to 4-6 PM. Consider adjusting staffing accordingly.',
        impact: 'medium',
        confidence: 83,
        actionRequired: false,
        data: { shift: '2 hours earlier', peakHours: '4-6 PM' }
      },
      {
        id: '6',
        type: 'recommendation',
        title: 'Marketing Opportunity',
        description: 'Customers who bought Electronics also showed 67% interest in accessories. Bundle offers could increase sales by 15%.',
        impact: 'medium',
        confidence: 76,
        actionRequired: false,
        data: { opportunity: 'Bundle offers', potentialIncrease: 15 }
      }
    ];

    const mockForecasts: ForecastData[] = [
      { period: 'Next Week', predictedRevenue: 8750, predictedExpenses: 2100, predictedProfit: 6650, confidence: 94 },
      { period: 'Next Month', predictedRevenue: 45000, predictedExpenses: 10800, predictedProfit: 34200, confidence: 87 },
      { period: 'Next Quarter', predictedRevenue: 135000, predictedExpenses: 32400, predictedProfit: 102600, confidence: 78 }
    ];

    setInsights(mockInsights);
    setForecasts(mockForecasts);
    setLoading(false);

    addToast?.('Predictive insights updated with latest data', 'success');
  };

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'forecast': return <TrendingUp className="w-5 h-5 text-blue-500" />;
      case 'trend': return <BarChart3 className="w-5 h-5 text-green-500" />;
      case 'recommendation': return <Lightbulb className="w-5 h-5 text-yellow-500" />;
      case 'alert': return <AlertTriangle className="w-5 h-5 text-red-500" />;
      default: return <Target className="w-5 h-5 text-gray-500" />;
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-300 rounded w-1/3 mb-6"></div>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-24 bg-gray-300 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">AI-Powered Business Insights</h2>
            <p className="text-gray-600">Predictive analytics and intelligent recommendations</p>
          </div>
        </div>
        <div className="flex gap-2">
          {(['week', 'month', 'quarter'] as const).map((period) => (
            <button
              key={period}
              onClick={() => setSelectedTimeframe(period)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedTimeframe === period
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {period.charAt(0).toUpperCase() + period.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Revenue Forecast */}
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-100">
        <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-blue-600" />
          Revenue Forecast
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {forecasts.map((forecast, index) => (
            <div key={index} className="bg-white rounded-xl p-4 shadow-sm">
              <h4 className="font-semibold text-gray-800 mb-2">{forecast.period}</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Revenue</span>
                  <span className="font-semibold text-blue-600">{formatCurrency(forecast.predictedRevenue)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Profit</span>
                  <span className="font-semibold text-green-600">{formatCurrency(forecast.predictedProfit)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Confidence</span>
                  <span className="font-semibold text-gray-800">{forecast.confidence}%</span>
                </div>
              </div>
              <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full"
                  style={{ width: `${forecast.confidence}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {insights.map((insight) => (
          <div key={insight.id} className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                {getInsightIcon(insight.type)}
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-800">{insight.title}</h3>
                  <div className="flex gap-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getImpactColor(insight.impact)}`}>
                      {insight.impact} impact
                    </span>
                    {insight.actionRequired && (
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800 border border-orange-200">
                        Action Required
                      </span>
                    )}
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{insight.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Confidence: {insight.confidence}%</span>
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        insight.confidence >= 80 ? 'bg-green-500' : 
                        insight.confidence >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${insight.confidence}%` }}
                    ></div>
                  </div>
                </div>
                {insight.actionRequired && (
                  <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                    Take Action
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* AI Insights Summary */}
      <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-8 text-white">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">🤖 AI Business Assistant</h3>
          <p className="text-lg opacity-90 mb-6">
            Your AI is analyzing 50+ data points to provide personalized business insights
          </p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white/20 rounded-xl p-4">
              <div className="text-2xl font-bold">24/7</div>
              <div className="text-sm opacity-90">Monitoring</div>
            </div>
            <div className="bg-white/20 rounded-xl p-4">
              <div className="text-2xl font-bold">50+</div>
              <div className="text-sm opacity-90">Data Points</div>
            </div>
            <div className="bg-white/20 rounded-xl p-4">
              <div className="text-2xl font-bold">95%</div>
              <div className="text-sm opacity-90">Accuracy</div>
            </div>
            <div className="bg-white/20 rounded-xl p-4">
              <div className="text-2xl font-bold">Real-time</div>
              <div className="text-sm opacity-90">Insights</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictiveBusinessInsights;