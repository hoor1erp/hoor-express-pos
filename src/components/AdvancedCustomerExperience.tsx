import React, { useState, useEffect } from 'react';
import { Heart, Star, Users, Gift, MessageCircle, Camera, QrCode, Zap, Trophy, Sparkles, ThumbsUp, Eye } from 'lucide-react';
import { formatCurrency } from '@/utils';

interface CustomerExperienceProps {
  addToast?: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void;
}

interface CustomerProfile {
  id: string;
  name: string;
  avatar: string;
  loyaltyTier: 'bronze' | 'silver' | 'gold' | 'platinum';
  totalSpent: number;
  visits: number;
  lastVisit: string;
  preferences: string[];
  satisfaction: number;
  favoriteProducts: string[];
}

interface ExperienceAction {
  id: string;
  type: 'reward' | 'feedback' | 'referral' | 'personalization' | 'feedback_survey';
  title: string;
  description: string;
  reward?: string;
  points?: number;
  urgency: 'high' | 'medium' | 'low';
  customer?: CustomerProfile;
}

const AdvancedCustomerExperience: React.FC<CustomerExperienceProps> = ({ addToast }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'loyalty' | 'feedback' | 'referrals' | 'personalization'>('overview');
  const [customers, setCustomers] = useState<CustomerProfile[]>([]);
  const [experienceActions, setExperienceActions] = useState<ExperienceAction[]>([]);
  const [satisfactionScore, setSatisfactionScore] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCustomerData();
  }, []);

  const loadCustomerData = async () => {
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    const mockCustomers: CustomerProfile[] = [
      {
        id: '1',
        name: 'Ahmed Al-Rashdi',
        avatar: '👨‍💼',
        loyaltyTier: 'platinum',
        totalSpent: 25000,
        visits: 156,
        lastVisit: '2025-11-15',
        preferences: ['Electronics', 'Premium Products'],
        satisfaction: 98,
        favoriteProducts: ['Smartwatch Pro', 'Wireless Earbuds']
      },
      {
        id: '2',
        name: 'Fatima Al-Mahmoud',
        avatar: '👩‍🎨',
        loyaltyTier: 'gold',
        totalSpent: 18500,
        visits: 89,
        lastVisit: '2025-11-14',
        preferences: ['Beauty', 'Fashion'],
        satisfaction: 95,
        favoriteProducts: ['Organic Skincare', 'Designer Handbag']
      },
      {
        id: '3',
        name: 'Khalid Al-Zahra',
        avatar: '👨‍💻',
        loyaltyTier: 'silver',
        totalSpent: 8900,
        visits: 34,
        lastVisit: '2025-11-13',
        preferences: ['Tech', 'Gaming'],
        satisfaction: 92,
        favoriteProducts: ['Gaming Laptop', 'Mechanical Keyboard']
      }
    ];

    const mockActions: ExperienceAction[] = [
      {
        id: '1',
        type: 'reward',
        title: 'Birthday Reward Available',
        description: 'Send special birthday discount to Ahmed Al-Rashdi',
        reward: '20% Off + Free Gift',
        points: 500,
        urgency: 'high',
        customer: mockCustomers[0]
      },
      {
        id: '2',
        type: 'feedback_survey',
        title: 'Customer Feedback Request',
        description: 'Request feedback from Fatima Al-Mahmoud about recent purchase',
        points: 50,
        urgency: 'medium',
        customer: mockCustomers[1]
      },
      {
        id: '3',
        type: 'referral',
        title: 'Referral Opportunity',
        description: 'Khalid referred 3 new customers - reward them!',
        reward: '₹1,500 Store Credit',
        points: 300,
        urgency: 'high',
        customer: mockCustomers[2]
      },
      {
        id: '4',
        type: 'personalization',
        title: 'Personalized Offer',
        description: 'Create customized offer based on Fatima\'s preferences',
        reward: '15% Off Beauty Products',
        points: 200,
        urgency: 'low',
        customer: mockCustomers[1]
      }
    ];

    setCustomers(mockCustomers);
    setExperienceActions(mockActions);
    setSatisfactionScore(94.7);
    setLoading(false);

    addToast?.('Customer experience data loaded', 'success');
  };

  const getLoyaltyIcon = (tier: string) => {
    switch (tier) {
      case 'platinum': return '💎';
      case 'gold': return '🥇';
      case 'silver': return '🥈';
      case 'bronze': return '🥉';
      default: return '⭐';
    }
  };

  // const getLoyaltyColor = (tier: string) => {
  //   switch (tier) {
  //     case 'platinum': return 'from-purple-400 to-pink-400';
  //     case 'gold': return 'from-yellow-400 to-orange-400';
  //     case 'silver': return 'from-gray-400 to-gray-500';
  //     case 'bronze': return 'from-amber-400 to-orange-500';
  //     default: return 'from-blue-400 to-blue-500';
  //   }
  // };

  const getActionIcon = (type: string) => {
    switch (type) {
      case 'reward': return <Gift className="w-5 h-5" />;
      case 'feedback': return <MessageCircle className="w-5 h-5" />;
      case 'referral': return <Users className="w-5 h-5" />;
      case 'personalization': return <Sparkles className="w-5 h-5" />;
      case 'feedback_survey': return <ThumbsUp className="w-5 h-5" />;
      default: return <Heart className="w-5 h-5" />;
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleAction = (actionId: string) => {
    const action = experienceActions.find(a => a.id === actionId);
    if (action) {
      addToast?.(`${action.title} sent successfully to ${action.customer?.name}!`, 'success');
      setExperienceActions(prev => prev.filter(a => a.id !== actionId));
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
          <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-500 rounded-xl flex items-center justify-center">
            <Heart className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Customer Experience Hub</h2>
            <p className="text-gray-600">AI-powered customer engagement and loyalty management</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-pink-600">{satisfactionScore}%</div>
          <div className="text-sm text-gray-600">Satisfaction Score</div>
        </div>
      </div>

      {/* Satisfaction Overview */}
      <div className="bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl p-8 text-white">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold">{customers.length}</div>
            <div className="text-pink-100">Active Customers</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold">89%</div>
            <div className="text-pink-100">Return Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold">4.8</div>
            <div className="text-pink-100">Avg Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold">156</div>
            <div className="text-pink-100">Total Reviews</div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'overview', label: 'Overview', icon: <Eye className="w-4 h-4" /> },
          { id: 'loyalty', label: 'Loyalty Program', icon: <Trophy className="w-4 h-4" /> },
          { id: 'feedback', label: 'Feedback & Reviews', icon: <MessageCircle className="w-4 h-4" /> },
          { id: 'referrals', label: 'Referral Program', icon: <Users className="w-4 h-4" /> },
          { id: 'personalization', label: 'Personalization', icon: <Sparkles className="w-4 h-4" /> }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              activeTab === tab.id
                ? 'bg-pink-600 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-500" />
            Quick Actions
          </h3>
          <div className="space-y-3">
            {experienceActions.map((action) => (
              <div key={action.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="text-pink-600">
                    {getActionIcon(action.type)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">{action.title}</h4>
                    <p className="text-sm text-gray-600">{action.description}</p>
                    {action.customer && (
                      <p className="text-xs text-gray-500">For: {action.customer.name}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getUrgencyColor(action.urgency)}`}>
                    {action.urgency}
                  </span>
                  <button
                    onClick={() => handleAction(action.id)}
                    className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700 transition-colors text-sm font-medium"
                  >
                    Send
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-500" />
            Top Customers
          </h3>
          <div className="space-y-4">
            {customers.slice(0, 3).map((customer) => (
              <div key={customer.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                <div className="text-3xl">{customer.avatar}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-gray-800">{customer.name}</h4>
                    <span className="text-lg">{getLoyaltyIcon(customer.loyaltyTier)}</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    Spent: {formatCurrency(customer.totalSpent)} | {customer.visits} visits
                  </p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium text-gray-700">{customer.satisfaction}%</span>
                  </div>
                </div>
                <button className="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Loyalty Program Overview */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-yellow-500" />
          4-Tier Loyalty Program Performance
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {['bronze', 'silver', 'gold', 'platinum'].map((tier) => {
            const tierCustomers = customers.filter(c => c.loyaltyTier === tier);
            const totalSpent = tierCustomers.reduce((sum, c) => sum + c.totalSpent, 0);
            return (
              <div key={tier} className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 border border-gray-200">
                <div className="text-center">
                  <div className="text-3xl mb-2">{getLoyaltyIcon(tier)}</div>
                  <h4 className="font-semibold text-gray-800 capitalize">{tier}</h4>
                  <div className="text-2xl font-bold text-gray-800 mt-2">{tierCustomers.length}</div>
                  <div className="text-sm text-gray-600">Customers</div>
                  <div className="text-sm text-gray-600 mt-1">{formatCurrency(totalSpent)}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Customer Engagement Tools */}
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-100">
        <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <Camera className="w-5 h-5 text-blue-500" />
          Customer Engagement Tools
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-4 text-center">
            <QrCode className="w-12 h-12 text-blue-500 mx-auto mb-3" />
            <h4 className="font-semibold text-gray-800 mb-2">QR Code Feedback</h4>
            <p className="text-sm text-gray-600 mb-3">Let customers rate their experience instantly</p>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm">
              Generate QR Code
            </button>
          </div>
          <div className="bg-white rounded-xl p-4 text-center">
            <MessageCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
            <h4 className="font-semibold text-gray-800 mb-2">Automated Surveys</h4>
            <p className="text-sm text-gray-600 mb-3">Send satisfaction surveys after each purchase</p>
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm">
              Setup Surveys
            </button>
          </div>
          <div className="bg-white rounded-xl p-4 text-center">
            <Gift className="w-12 h-12 text-purple-500 mx-auto mb-3" />
            <h4 className="font-semibold text-gray-800 mb-2">Reward Campaigns</h4>
            <p className="text-sm text-gray-600 mb-3">Create special offers for loyal customers</p>
            <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors text-sm">
              Create Campaign
            </button>
          </div>
        </div>
      </div>

      {/* AI-Powered Recommendations */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-8 text-white">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">🤖 AI Customer Insights</h3>
          <p className="text-lg opacity-90 mb-6">
            Your AI is analyzing customer behavior to maximize satisfaction and loyalty
          </p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white/20 rounded-xl p-4">
              <div className="text-2xl font-bold">89%</div>
              <div className="text-sm opacity-90">Customer Retention</div>
            </div>
            <div className="bg-white/20 rounded-xl p-4">
              <div className="text-2xl font-bold">₹2,400</div>
              <div className="text-sm opacity-90">Avg Customer Value</div>
            </div>
            <div className="bg-white/20 rounded-xl p-4">
              <div className="text-2xl font-bold">3.2x</div>
              <div className="text-sm opacity-90">Referral Rate</div>
            </div>
            <div className="bg-white/20 rounded-xl p-4">
              <div className="text-2xl font-bold">24hrs</div>
              <div className="text-sm opacity-90">Response Time</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedCustomerExperience;