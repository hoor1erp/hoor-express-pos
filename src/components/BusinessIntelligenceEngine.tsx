import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Target, BarChart3, DollarSign, Users, Package, Lightbulb, Brain, Zap, Activity, Eye, Trophy } from 'lucide-react';
// import { formatCurrency } from '@/utils';

interface BusinessIntelligenceProps {
  addToast?: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void;
}

interface KPI {
  id: string;
  name: string;
  current: number;
  previous: number;
  target: number;
  trend: 'up' | 'down' | 'stable';
  unit: string;
  icon: React.ReactNode;
  color: string;
}

interface AutomatedInsight {
  id: string;
  category: 'revenue' | 'inventory' | 'customer' | 'profit' | 'efficiency';
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  urgency: 'immediate' | 'this_week' | 'this_month';
  recommendation: string;
  expectedBenefit: string;
  confidence: number;
  data: any;
}

interface MarketAnalysis {
  marketTrend: 'growing' | 'stable' | 'declining';
  competitivePosition: 'leader' | 'strong' | 'moderate' | 'weak';
  growthOpportunity: string;
  threats: string[];
  recommendations: string[];
}

const BusinessIntelligenceEngine: React.FC<BusinessIntelligenceProps> = ({ addToast }) => {
  const [activeDashboard, setActiveDashboard] = useState<'overview' | 'performance' | 'predictions' | 'competitive'>('overview');
  const [kpis, setKpis] = useState<KPI[]>([]);
  const [insights, setInsights] = useState<AutomatedInsight[]>([]);
  const [marketAnalysis, setMarketAnalysis] = useState<MarketAnalysis | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'quarter' | 'year'>('month');

  useEffect(() => {
    generateBusinessIntelligence();
  }, [selectedPeriod]);

  const generateBusinessIntelligence = async () => {
    setLoading(true);
    
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 2000));

    const mockKpis: KPI[] = [
      {
        id: '1',
        name: 'Monthly Revenue',
        current: 45000,
        previous: 36500,
        target: 50000,
        trend: 'up',
        unit: 'OMR',
        icon: <DollarSign className="w-6 h-6" />,
        color: 'text-green-600'
      },
      {
        id: '2',
        name: 'Profit Margin',
        current: 23.5,
        previous: 21.2,
        target: 25.0,
        trend: 'up',
        unit: '%',
        icon: <TrendingUp className="w-6 h-6" />,
        color: 'text-blue-600'
      },
      {
        id: '3',
        name: 'Customer Satisfaction',
        current: 94.7,
        previous: 92.1,
        target: 95.0,
        trend: 'up',
        unit: '%',
        icon: <Users className="w-6 h-6" />,
        color: 'text-purple-600'
      },
      {
        id: '4',
        name: 'Inventory Turnover',
        current: 8.2,
        previous: 7.1,
        target: 9.0,
        trend: 'up',
        unit: 'x',
        icon: <Package className="w-6 h-6" />,
        color: 'text-orange-600'
      },
      {
        id: '5',
        name: 'Average Transaction',
        current: 125.50,
        previous: 118.75,
        target: 130.00,
        trend: 'up',
        unit: 'OMR',
        icon: <BarChart3 className="w-6 h-6" />,
        color: 'text-teal-600'
      },
      {
        id: '6',
        name: 'Staff Efficiency',
        current: 87.3,
        previous: 84.1,
        target: 90.0,
        trend: 'up',
        unit: '%',
        icon: <Activity className="w-6 h-6" />,
        color: 'text-indigo-600'
      }
    ];

    const mockInsights: AutomatedInsight[] = [
      {
        id: '1',
        category: 'revenue',
        title: 'Revenue Growth Acceleration',
        description: 'Your revenue growth has accelerated by 23.3% this month, exceeding industry average by 15%.',
        impact: 'high',
        urgency: 'immediate',
        recommendation: 'Increase marketing spend by 20% to capitalize on momentum',
        expectedBenefit: 'Potential additional revenue of ₹8,500 next month',
        confidence: 89,
        data: { growth: 23.3, industry: 8.2 }
      },
      {
        id: '2',
        category: 'inventory',
        title: 'Inventory Optimization Opportunity',
        description: 'Electronics category shows 45% higher profit margin than industry average.',
        impact: 'high',
        urgency: 'this_week',
        recommendation: 'Increase electronics inventory by 30% and reduce slow-moving items',
        expectedBenefit: 'Expected profit increase of ₹5,200 per month',
        confidence: 92,
        data: { category: 'Electronics', margin: 45 }
      },
      {
        id: '3',
        category: 'customer',
        title: 'Customer Retention Pattern',
        description: 'Customers who make 3+ visits per month have 3.2x higher lifetime value.',
        impact: 'medium',
        urgency: 'this_month',
        recommendation: 'Implement loyalty program with visit frequency rewards',
        expectedBenefit: 'Expected retention increase of 25%',
        confidence: 85,
        data: { retention: 3.2, frequency: 3 }
      },
      {
        id: '4',
        category: 'profit',
        title: 'Pricing Optimization',
        description: 'Analysis shows room for 8-12% price increase without impacting sales volume.',
        impact: 'high',
        urgency: 'immediate',
        recommendation: 'Gradual price increase on premium products over next quarter',
        expectedBenefit: 'Expected profit increase of ₹12,000 per month',
        confidence: 78,
        data: { priceIncrease: 10, impact: 'minimal' }
      },
      {
        id: '5',
        category: 'efficiency',
        title: 'Staff Productivity Insight',
        description: 'Peak hours (4-6 PM) show 40% higher sales per staff member.',
        impact: 'medium',
        urgency: 'this_week',
        recommendation: 'Optimize staff scheduling to match peak hours',
        expectedBenefit: 'Expected efficiency increase of 15%',
        confidence: 91,
        data: { peakHours: '4-6 PM', increase: 40 }
      },
      {
        id: '6',
        category: 'customer',
        title: 'Market Expansion Opportunity',
        description: 'Oman e-commerce market growing 35% annually with low competition in your area.',
        impact: 'high',
        urgency: 'this_month',
        recommendation: 'Launch online store and delivery service',
        expectedBenefit: 'Potential revenue increase of 50% within 6 months',
        confidence: 72,
        data: { growth: 35, competition: 'low' }
      }
    ];

    const mockMarketAnalysis: MarketAnalysis = {
      marketTrend: 'growing',
      competitivePosition: 'strong',
      growthOpportunity: 'Oman retail market growing at 12% annually, with electronics and premium products showing highest growth rates',
      threats: ['International online retailers', 'Rising operational costs', 'Supply chain disruptions'],
      recommendations: [
        'Focus on premium customer experience',
        'Expand product range in high-growth categories',
        'Develop loyalty programs to retain customers',
        'Invest in digital transformation',
        'Consider franchise opportunities'
      ]
    };

    setKpis(mockKpis);
    setInsights(mockInsights);
    setMarketAnalysis(mockMarketAnalysis);
    setLoading(false);

    addToast?.('Business intelligence updated with latest insights', 'success');
  };

  const getInsightIcon = (category: string) => {
    switch (category) {
      case 'revenue': return <TrendingUp className="w-5 h-5 text-green-500" />;
      case 'inventory': return <Package className="w-5 h-5 text-blue-500" />;
      case 'customer': return <Users className="w-5 h-5 text-purple-500" />;
      case 'profit': return <DollarSign className="w-5 h-5 text-yellow-500" />;
      case 'efficiency': return <Activity className="w-5 h-5 text-orange-500" />;
      default: return <Lightbulb className="w-5 h-5 text-gray-500" />;
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-green-500" />;
      case 'down': return <TrendingDown className="w-4 h-4 text-red-500" />;
      default: return <span className="w-4 h-4 bg-gray-400 rounded-full"></span>;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up': return 'text-green-600';
      case 'down': return 'text-red-600';
      default: return 'text-gray-600';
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

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'immediate': return 'bg-red-100 text-red-800 border-red-200';
      case 'this_week': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'this_month': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const calculateGrowth = (current: number, previous: number) => {
    return ((current - previous) / previous * 100).toFixed(1);
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-300 rounded w-1/3 mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-32 bg-gray-300 rounded"></div>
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
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Business Intelligence Engine</h2>
            <p className="text-gray-600">AI-powered insights and automated recommendations</p>
          </div>
        </div>
        <div className="flex gap-2">
          {(['week', 'month', 'quarter', 'year'] as const).map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedPeriod === period
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {period.charAt(0).toUpperCase() + period.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'overview', label: 'Overview', icon: <Eye className="w-4 h-4" /> },
          { id: 'performance', label: 'Performance', icon: <BarChart3 className="w-4 h-4" /> },
          { id: 'predictions', label: 'Predictions', icon: <TrendingUp className="w-4 h-4" /> },
          { id: 'competitive', label: 'Competitive Analysis', icon: <Target className="w-4 h-4" /> }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveDashboard(tab.id as any)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              activeDashboard === tab.id
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* KPI Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {kpis.map((kpi) => (
          <div key={kpi.id} className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${kpi.color.replace('text', 'bg').replace('600', '100')}`}>
                {kpi.icon}
              </div>
              {getTrendIcon(kpi.trend)}
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">{kpi.name}</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-gray-800">
                  {kpi.current.toLocaleString()}
                  <span className="text-lg font-normal text-gray-600 ml-1">{kpi.unit}</span>
                </span>
                <span className={`font-medium ${getTrendColor(kpi.trend)}`}>
                  {kpi.trend === 'up' ? '+' : kpi.trend === 'down' ? '-' : ''}{calculateGrowth(kpi.current, kpi.previous)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${
                    kpi.current >= kpi.target ? 'bg-green-500' : 
                    kpi.current >= kpi.target * 0.8 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${Math.min((kpi.current / kpi.target) * 100, 100)}%` }}
                ></div>
              </div>
              <div className="text-sm text-gray-600">
                Target: {kpi.target.toLocaleString()}{kpi.unit}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Automated Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-500" />
            AI-Powered Insights
          </h3>
          <div className="space-y-4">
            {insights.map((insight) => (
              <div key={insight.id} className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    {getInsightIcon(insight.category)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-gray-800">{insight.title}</h4>
                      <div className="flex gap-1">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getImpactColor(insight.impact)}`}>
                          {insight.impact}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getUrgencyColor(insight.urgency)}`}>
                          {insight.urgency.replace('_', ' ')}
                        </span>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm mb-3">{insight.description}</p>
                    <div className="bg-white rounded-lg p-3 border border-gray-200">
                      <p className="text-sm font-medium text-gray-800 mb-1">💡 Recommendation:</p>
                      <p className="text-sm text-gray-600 mb-2">{insight.recommendation}</p>
                      <p className="text-sm font-medium text-green-600">✨ Expected Benefit: {insight.expectedBenefit}</p>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-xs text-gray-500">Confidence: {insight.confidence}%</span>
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
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-blue-500" />
            Market Analysis
          </h3>
          {marketAnalysis && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-green-50 rounded-xl">
                  <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <h4 className="font-semibold text-gray-800">Market Trend</h4>
                  <p className="text-green-600 capitalize">{marketAnalysis.marketTrend}</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <Trophy className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <h4 className="font-semibold text-gray-800">Your Position</h4>
                  <p className="text-blue-600 capitalize">{marketAnalysis.competitivePosition}</p>
                </div>
              </div>
              
              <div className="bg-yellow-50 rounded-xl p-4 border border-yellow-200">
                <h4 className="font-semibold text-gray-800 mb-2">🚀 Growth Opportunity</h4>
                <p className="text-gray-700 text-sm">{marketAnalysis.growthOpportunity}</p>
              </div>
              
              <div className="bg-red-50 rounded-xl p-4 border border-red-200">
                <h4 className="font-semibold text-gray-800 mb-2">⚠️ Market Threats</h4>
                <ul className="space-y-1">
                  {marketAnalysis.threats.map((threat, index) => (
                    <li key={index} className="text-red-700 text-sm">• {threat}</li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-green-50 rounded-xl p-4 border border-green-200">
                <h4 className="font-semibold text-gray-800 mb-2">💡 Strategic Recommendations</h4>
                <ul className="space-y-1">
                  {marketAnalysis.recommendations.map((rec, index) => (
                    <li key={index} className="text-green-700 text-sm">• {rec}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* AI Business Coach */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-white">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">🤖 AI Business Coach</h3>
          <p className="text-lg opacity-90 mb-6">
            Your AI business advisor is working 24/7 to optimize your operations and maximize profits
          </p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white/20 rounded-xl p-4">
              <div className="text-2xl font-bold">12</div>
              <div className="text-sm opacity-90">Insights Analyzed</div>
            </div>
            <div className="bg-white/20 rounded-xl p-4">
              <div className="text-2xl font-bold">89%</div>
              <div className="text-sm opacity-90">Recommendation Accuracy</div>
            </div>
            <div className="bg-white/20 rounded-xl p-4">
              <div className="text-2xl font-bold">₹15,200</div>
              <div className="text-sm opacity-90">Potential Monthly Gain</div>
            </div>
            <div className="bg-white/20 rounded-xl p-4">
              <div className="text-2xl font-bold">24/7</div>
              <div className="text-sm opacity-90">Monitoring</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessIntelligenceEngine;