import React, { useState } from 'react';
import { BarChart3, Star, Scan, CreditCard, MessageCircle, Package, TrendingUp, Plus, Brain, Heart, Target } from 'lucide-react';

import AnalyticsDashboard from './AnalyticsDashboard';
import LoyaltyProgramManagement from './LoyaltyProgramManagement';
import BarcodeScanner from './BarcodeScanner';
import MultiPaymentProcessor from './MultiPaymentProcessor';
import WhatsAppBusinessIntegration from './WhatsAppBusinessIntegration';
import AdvancedInventoryManagement from './AdvancedInventoryManagement';
import PredictiveBusinessInsights from './PredictiveBusinessInsights';
import AdvancedCustomerExperience from './AdvancedCustomerExperience';
import BusinessIntelligenceEngine from './BusinessIntelligenceEngine';

interface AdvancedFeaturesModalProps {
  onClose: () => void;
}

const AdvancedFeaturesModal: React.FC<AdvancedFeaturesModalProps> = ({ onClose }) => {
  const [activeFeature, setActiveFeature] = useState<string | null>(null);
  const [showScanner, setShowScanner] = useState(false);
  const [showPaymentProcessor, setShowPaymentProcessor] = useState(false);

  const advancedFeatures = [
    {
      id: 'analytics',
      name: 'Business Analytics',
      description: 'Comprehensive dashboard with sales trends, customer insights, and performance metrics',
      icon: BarChart3,
      color: 'from-blue-500 to-purple-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600',
      features: ['Sales trends & forecasting', 'Customer segmentation', 'Product performance', 'Profit margin analysis', 'Inventory turnover', 'Real-time KPIs'],
      demo: { customers: 1247, sales: 'OMR 45.2K', growth: '+12.5%' }
    },
    {
      id: 'loyalty',
      name: 'Loyalty Program',
      description: 'Customer retention system with points, tiers, rewards, and targeted campaigns',
      icon: Star,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600',
      features: ['Customer tiers (Bronze/Silver/Gold/Platinum)', 'Points system with automatic tracking', 'Reward catalog & redemption', 'Birthday campaigns', 'VIP customer management', 'Loyalty analytics'],
      demo: { members: 1247, active: 892, points: '245,680' }
    },
    {
      id: 'barcode',
      name: 'Smart Scanner',
      description: 'Multi-mode barcode scanning with camera, USB, and manual entry options',
      icon: Scan,
      color: 'from-green-500 to-teal-500',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600',
      features: ['Camera barcode scanning', 'USB scanner integration', 'Manual barcode entry', 'Product database lookup', 'Batch scanning mode', 'Inventory sync'],
      demo: { scanned: '1,247', accuracy: '98.5%', speed: '0.3s' }
    },
    {
      id: 'payments',
      name: 'Multi-Payment System',
      description: 'Advanced payment processing with split payments, tips, and multiple methods',
      icon: CreditCard,
      color: 'from-indigo-500 to-purple-500',
      bgColor: 'bg-indigo-50',
      textColor: 'text-indigo-600',
      features: ['Split payment across multiple methods', 'Digital wallets (Apple/Google Pay)', 'Local Omani payment systems', 'Tip calculation & management', 'Buy-now-pay-later options', 'Payment reconciliation'],
      demo: { methods: 6, fees: '0.1-1.5%', processing: 'Instant' }
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp Business',
      description: 'Customer communication via WhatsApp for receipts, promotions, and updates',
      icon: MessageCircle,
      color: 'from-green-600 to-blue-500',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600',
      features: ['Automatic receipt delivery', 'Promotional campaigns', 'Customer segmentation', 'Message templates', 'Delivery tracking', 'WhatsApp Business API'],
      demo: { sent: '1,247', delivery: '98.5%', response: '76%' }
    },
    {
      id: 'inventory',
      name: 'Smart Inventory',
      description: 'Advanced inventory management with supplier integration and stock optimization',
      icon: Package,
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-600',
      features: ['Real-time stock tracking', 'Supplier management & orders', 'Low stock alerts', 'Expiry date monitoring', 'Turnover analysis', 'Automated reordering'],
      demo: { products: 1247, alerts: 12, value: 'OMR 45.2K' }
    },
    {
      id: 'predictive',
      name: 'AI Predictive Insights',
      description: 'AI-powered business forecasting and intelligent recommendations',
      icon: Brain,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600',
      features: ['Revenue forecasting', 'Trend analysis', 'Market predictions', 'Risk assessment', 'Growth opportunities', 'Automated insights'],
      demo: { accuracy: '89%', forecasts: 12, insights: 'Daily' }
    },
    {
      id: 'customer-exp',
      name: 'Customer Experience',
      description: 'Advanced customer engagement with loyalty, feedback, and personalization',
      icon: Heart,
      color: 'from-pink-500 to-red-500',
      bgColor: 'bg-pink-50',
      textColor: 'text-pink-600',
      features: ['Satisfaction tracking', 'Customer journey mapping', 'Personalized offers', 'Feedback collection', 'Referral programs', 'Loyalty rewards'],
      demo: { satisfaction: '94.7%', customers: 1247, retention: '89%' }
    },
    {
      id: 'intelligence',
      name: 'Business Intelligence',
      description: 'Comprehensive BI engine with competitive analysis and strategic recommendations',
      icon: Target,
      color: 'from-blue-500 to-indigo-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600',
      features: ['Performance KPIs', 'Competitive analysis', 'Market trends', 'Strategic planning', 'Automated reports', 'Business coaching'],
      demo: { kpis: 6, insights: 12, growth: '+15%' }
    }
  ];

  const handleFeatureSelect = (featureId: string) => {
    switch (featureId) {
      case 'analytics':
        setActiveFeature('analytics');
        break;
      case 'loyalty':
        setActiveFeature('loyalty');
        break;
      case 'barcode':
        setShowScanner(true);
        break;
      case 'payments':
        setShowPaymentProcessor(true);
        break;
      case 'whatsapp':
        setActiveFeature('whatsapp');
        break;
      case 'inventory':
        setActiveFeature('inventory');
        break;
      case 'predictive':
        setActiveFeature('predictive');
        break;
      case 'customer-exp':
        setActiveFeature('customer-exp');
        break;
      case 'intelligence':
        setActiveFeature('intelligence');
        break;
      default:
        break;
    }
  };

  // const getFeatureMetrics = (featureId: string) => {
  //   const feature = advancedFeatures.find(f => f.id === featureId);
  //   return feature?.demo || {};
  // };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-7xl h-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2 flex items-center">
                <Plus className="h-6 w-6 mr-3" />
                Advanced Business Features
              </h2>
              <p className="text-indigo-100">
                Enhance your POS system with enterprise-grade features for HOOR ONE HYPERMARKET
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-300 text-2xl font-bold"
            >
              ×
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="p-6 border-b bg-gray-50">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-600">9</div>
              <div className="text-sm text-gray-600">Advanced Features</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">1,247</div>
              <div className="text-sm text-gray-600">Loyalty Members</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">98.5%</div>
              <div className="text-sm text-gray-600">Scan Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">6</div>
              <div className="text-sm text-gray-600">Payment Methods</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">76%</div>
              <div className="text-sm text-gray-600">WhatsApp Response</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">12</div>
              <div className="text-sm text-gray-600">Stock Alerts</div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto h-full">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {advancedFeatures.map((feature) => {
              const IconComponent = feature.icon;
              return (
                <div
                  key={feature.id}
                  onClick={() => handleFeatureSelect(feature.id)}
                  className={`${feature.bgColor} border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-all duration-200 cursor-pointer hover:scale-105`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${feature.color} text-white`}>
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <TrendingUp className="h-4 w-4 text-green-500" />
                  </div>
                  
                  <h3 className="font-bold text-gray-900 mb-2">{feature.name}</h3>
                  <p className="text-sm text-gray-600 mb-4">{feature.description}</p>
                  
                  <div className="space-y-2 mb-4">
                    {feature.features.slice(0, 3).map((item, index) => (
                      <div key={index} className="flex items-center text-xs text-gray-600">
                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-2"></div>
                        {item}
                      </div>
                    ))}
                    {feature.features.length > 3 && (
                      <div className="text-xs text-gray-500">
                        +{feature.features.length - 3} more features...
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex gap-3 text-xs text-gray-600">
                      {Object.entries(feature.demo).map(([key, value]) => (
                        <div key={key} className="text-center">
                          <div className="font-bold text-gray-900">{value}</div>
                          <div className="text-gray-500 capitalize">{key}</div>
                        </div>
                      ))}
                    </div>
                    <button className={`px-3 py-1 ${feature.textColor} border border-current rounded text-sm font-medium hover:bg-current hover:text-white transition-colors`}>
                      Launch
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Feature Highlights */}
          <div className="mt-12 bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-lg p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Star className="h-5 w-5 mr-2 text-yellow-500" />
              Why These Features Matter for HOOR ONE HYPERMARKET
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <h4 className="font-bold text-gray-900 mb-2">🏆 Competitive Advantage</h4>
                <p className="text-sm text-gray-600">
                  9 enterprise features including AI insights and customer experience that compete with international POS systems while meeting local Oman business requirements
                </p>
              </div>
              
              <div>
                <h4 className="font-bold text-gray-900 mb-2">📈 Business Growth</h4>
                <p className="text-sm text-gray-600">
                  Data-driven insights and customer loyalty programs to increase retention and average transaction value
                </p>
              </div>
              
              <div>
                <h4 className="font-bold text-gray-900 mb-2">🔧 Operational Efficiency</h4>
                <p className="text-sm text-gray-600">
                  Automated processes reduce manual work, minimize errors, and streamline daily operations
                </p>
              </div>
              
              <div>
                <h4 className="font-bold text-gray-900 mb-2">🤝 Customer Experience</h4>
                <p className="text-sm text-gray-600">
                  Multiple payment options, loyalty rewards, and WhatsApp integration enhance customer satisfaction
                </p>
              </div>
              
              <div>
                <h4 className="font-bold text-gray-900 mb-2">💰 Cost Savings</h4>
                <p className="text-sm text-gray-600">
                  Smart inventory management and supplier integration reduce waste and optimize purchasing
                </p>
              </div>
              
              <div>
                <h4 className="font-bold text-gray-900 mb-2">📱 Modern Technology</h4>
                <p className="text-sm text-gray-600">
                  Barcode scanning, mobile payments, and digital communication keep pace with customer expectations
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Modals */}
      {activeFeature === 'analytics' && (
        <AnalyticsDashboard onClose={() => setActiveFeature(null)} />
      )}
      
      {activeFeature === 'loyalty' && (
        <LoyaltyProgramManagement onClose={() => setActiveFeature(null)} />
      )}
      
      {activeFeature === 'whatsapp' && (
        <WhatsAppBusinessIntegration onClose={() => setActiveFeature(null)} />
      )}
      
      {activeFeature === 'inventory' && (
        <AdvancedInventoryManagement onClose={() => setActiveFeature(null)} />
      )}

      {activeFeature === 'predictive' && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl h-[80vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b bg-gradient-to-r from-purple-500 to-pink-500 text-white">
              <h2 className="text-2xl font-bold">AI Predictive Business Insights</h2>
              <button
                onClick={() => setActiveFeature(null)}
                className="text-white hover:text-gray-300 text-2xl font-bold"
              >
                ×
              </button>
            </div>
            <div className="p-6 h-full overflow-y-auto">
              <PredictiveBusinessInsights />
            </div>
          </div>
        </div>
      )}

      {activeFeature === 'customer-exp' && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl h-[80vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b bg-gradient-to-r from-pink-500 to-red-500 text-white">
              <h2 className="text-2xl font-bold">Advanced Customer Experience</h2>
              <button
                onClick={() => setActiveFeature(null)}
                className="text-white hover:text-gray-300 text-2xl font-bold"
              >
                ×
              </button>
            </div>
            <div className="p-6 h-full overflow-y-auto">
              <AdvancedCustomerExperience />
            </div>
          </div>
        </div>
      )}

      {activeFeature === 'intelligence' && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl h-[80vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b bg-gradient-to-r from-blue-500 to-indigo-500 text-white">
              <h2 className="text-2xl font-bold">Business Intelligence Engine</h2>
              <button
                onClick={() => setActiveFeature(null)}
                className="text-white hover:text-gray-300 text-2xl font-bold"
              >
                ×
              </button>
            </div>
            <div className="p-6 h-full overflow-y-auto">
              <BusinessIntelligenceEngine />
            </div>
          </div>
        </div>
      )}

      {/* Scanner and Payment Processor */}
      {showScanner && (
        <BarcodeScanner
          onProductFound={(product) => {
            console.log('Product found:', product);
            setShowScanner(false);
          }}
          onClose={() => setShowScanner(false)}
          isVisible={true}
        />
      )}

      {showPaymentProcessor && (
        <MultiPaymentProcessor
          totalAmount={25.500}
          onPaymentComplete={(payments) => {
            console.log('Payment completed:', payments);
            setShowPaymentProcessor(false);
          }}
          onClose={() => setShowPaymentProcessor(false)}
        />
      )}
    </div>
  );
};

export default AdvancedFeaturesModal;