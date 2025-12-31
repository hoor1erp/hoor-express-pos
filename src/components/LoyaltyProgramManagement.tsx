import React, { useState } from 'react';
import { Users, Star, Gift, Crown, Mail } from 'lucide-react';

interface LoyaltyCustomer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  totalPoints: number;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  joinDate: string;
  lastPurchase: string;
  totalSpent: number;
  monthlySpend: number;
  pointsEarned: number;
  rewards: LoyaltyReward[];
  transactions: number;
}

interface LoyaltyReward {
  id: string;
  name: string;
  description: string;
  pointsCost: number;
  discount: number;
  validUntil: string;
  status: 'active' | 'claimed' | 'expired';
}

interface LoyaltyProgramProps {
  onClose: () => void;
}

const LoyaltyProgramManagement: React.FC<LoyaltyProgramProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<'customers' | 'rewards' | 'settings' | 'campaigns' | 'tiers'>('customers');
  const [selectedCustomer, setSelectedCustomer] = useState<LoyaltyCustomer | null>(null);

  // Sample loyalty data
  const loyaltyCustomers: LoyaltyCustomer[] = [
    {
      id: '1',
      name: 'Ahmed Al-Zahra',
      phone: '+968 98765432',
      email: 'ahmed.ah@example.com',
      totalPoints: 1250,
      tier: 'Gold',
      joinDate: '2024-01-15',
      lastPurchase: '2025-11-14',
      totalSpent: 2450,
      monthlySpend: 380,
      pointsEarned: 125,
      rewards: [
        { id: 'r1', name: 'Free Milk', description: '1L Fresh Milk', pointsCost: 100, discount: 2.5, validUntil: '2025-12-15', status: 'active' }
      ],
      transactions: 45
    },
    {
      id: '2',
      name: 'Fatima Al-Rashdi',
      phone: '+968 98765433',
      email: 'fatima.al@example.com',
      totalPoints: 890,
      tier: 'Silver',
      joinDate: '2024-03-20',
      lastPurchase: '2025-11-13',
      totalSpent: 1780,
      monthlySpend: 220,
      pointsEarned: 89,
      rewards: [],
      transactions: 32
    },
    {
      id: '3',
      name: 'Mohammed Al-Said',
      phone: '+968 98765434',
      email: 'mohammed.al@example.com',
      totalPoints: 2100,
      tier: 'Platinum',
      joinDate: '2024-01-10',
      lastPurchase: '2025-11-15',
      totalSpent: 4200,
      monthlySpend: 650,
      pointsEarned: 210,
      rewards: [
        { id: 'r2', name: '10% Off Total', description: '10% discount on next purchase', pointsCost: 500, discount: 10, validUntil: '2025-12-31', status: 'active' },
        { id: 'r3', name: 'Free Delivery', description: 'Free home delivery service', pointsCost: 300, discount: 5, validUntil: '2025-12-31', status: 'active' }
      ],
      transactions: 78
    }
  ];

  const loyaltyTiers = [
    {
      name: 'Bronze',
      minPoints: 0,
      maxPoints: 499,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      benefits: ['Welcome bonus: 50 points', 'Birthday reward', 'Monthly newsletter']
    },
    {
      name: 'Silver',
      minPoints: 500,
      maxPoints: 999,
      color: 'text-gray-600',
      bgColor: 'bg-gray-50',
      borderColor: 'border-gray-200',
      benefits: ['5% discount on all purchases', 'Priority customer service', 'Early access to sales']
    },
    {
      name: 'Gold',
      minPoints: 1000,
      maxPoints: 1999,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200',
      benefits: ['8% discount on all purchases', 'Free delivery service', 'Monthly special offers']
    },
    {
      name: 'Platinum',
      minPoints: 2000,
      maxPoints: 999999,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      benefits: ['12% discount on all purchases', 'Personal shopping assistant', 'Exclusive product access', 'Annual appreciation gift']
    }
  ];

  const availableRewards = [
    { id: '1', name: 'Free Bread', description: 'White Bread 400g', pointsCost: 75, category: 'Food' },
    { id: '2', name: '5% Off Total', description: '5% discount on next purchase', pointsCost: 200, category: 'Discount' },
    { id: '3', name: 'Free Milk', description: '1L Fresh Milk', pointsCost: 100, category: 'Food' },
    { id: '4', name: '10% Off Total', description: '10% discount on next purchase', pointsCost: 500, category: 'Discount' },
    { id: '5', name: 'Free Delivery', description: 'Free home delivery service', pointsCost: 300, category: 'Service' },
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-6xl h-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2 flex items-center">
                <Star className="h-6 w-6 mr-3" />
                Loyalty Program Management
              </h2>
              <p className="text-purple-100">Customer retention and rewards system for HOOR ONE HYPERMARKET</p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-300 text-2xl font-bold"
            >
              ×
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="border-b bg-gray-50">
          <div className="flex">
            {[
              { id: 'customers', label: 'Customers', icon: Users },
              { id: 'rewards', label: 'Rewards', icon: Gift },
              { id: 'tiers', label: 'Loyalty Tiers', icon: Crown },
              { id: 'campaigns', label: 'Campaigns', icon: Mail }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center px-6 py-3 font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-purple-600 text-purple-600 bg-white'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <tab.icon className="h-4 w-4 mr-2" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto h-full">
          {activeTab === 'customers' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-gray-900">Loyalty Customers</h3>
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="Search customers..."
                    className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                    Add Customer
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Customer List */}
                <div className="lg:col-span-2">
                  <div className="bg-white border rounded-lg overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tier</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Points</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Spent</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {loyaltyCustomers.map((customer) => (
                          <tr key={customer.id} className="hover:bg-gray-50">
                            <td className="px-4 py-4">
                              <div>
                                <div className="font-medium text-gray-900">{customer.name}</div>
                                <div className="text-sm text-gray-500">{customer.phone}</div>
                              </div>
                            </td>
                            <td className="px-4 py-4">
                              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                customer.tier === 'Platinum' ? 'bg-purple-100 text-purple-800' :
                                customer.tier === 'Gold' ? 'bg-yellow-100 text-yellow-800' :
                                customer.tier === 'Silver' ? 'bg-gray-100 text-gray-800' :
                                'bg-orange-100 text-orange-800'
                              }`}>
                                {customer.tier}
                              </span>
                            </td>
                            <td className="px-4 py-4 font-medium">{customer.totalPoints.toLocaleString()}</td>
                            <td className="px-4 py-4">OMR {customer.totalSpent.toFixed(2)}</td>
                            <td className="px-4 py-4">
                              <button
                                onClick={() => setSelectedCustomer(customer)}
                                className="text-purple-600 hover:text-purple-900 font-medium"
                              >
                                View Details
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Customer Stats */}
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg p-6">
                    <h4 className="font-bold mb-3">Program Overview</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Total Members:</span>
                        <span className="font-bold">1,247</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Active (30 days):</span>
                        <span className="font-bold">892</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Points Issued:</span>
                        <span className="font-bold">245,680</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Redemption Rate:</span>
                        <span className="font-bold">23.4%</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border rounded-lg p-4">
                    <h4 className="font-bold text-gray-900 mb-3">Tier Distribution</h4>
                    <div className="space-y-2">
                      {loyaltyTiers.map((tier, index) => (
                        <div key={index} className="flex justify-between text-sm">
                          <span className={`font-medium ${tier.color}`}>{tier.name}</span>
                          <span className="text-gray-600">
                            {Math.floor(Math.random() * 200) + 50} members
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Customer Detail Modal */}
              {selectedCustomer && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-60 flex items-center justify-center p-4">
                  <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-y-auto">
                    <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 rounded-t-lg">
                      <div className="flex justify-between items-center">
                        <h3 className="text-lg font-bold">Customer Details</h3>
                        <button
                          onClick={() => setSelectedCustomer(null)}
                          className="text-white hover:text-gray-300"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <div className="grid grid-cols-2 gap-6 mb-6">
                        <div>
                          <h4 className="font-bold text-gray-900 mb-3">Customer Info</h4>
                          <div className="space-y-2 text-sm">
                            <div><strong>Name:</strong> {selectedCustomer.name}</div>
                            <div><strong>Phone:</strong> {selectedCustomer.phone}</div>
                            <div><strong>Email:</strong> {selectedCustomer.email}</div>
                            <div><strong>Join Date:</strong> {selectedCustomer.joinDate}</div>
                            <div><strong>Last Purchase:</strong> {selectedCustomer.lastPurchase}</div>
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-bold text-gray-900 mb-3">Loyalty Stats</h4>
                          <div className="space-y-2 text-sm">
                            <div><strong>Tier:</strong> 
                              <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                selectedCustomer.tier === 'Platinum' ? 'bg-purple-100 text-purple-800' :
                                selectedCustomer.tier === 'Gold' ? 'bg-yellow-100 text-yellow-800' :
                                selectedCustomer.tier === 'Silver' ? 'bg-gray-100 text-gray-800' :
                                'bg-orange-100 text-orange-800'
                              }`}>
                                {selectedCustomer.tier}
                              </span>
                            </div>
                            <div><strong>Total Points:</strong> {selectedCustomer.totalPoints.toLocaleString()}</div>
                            <div><strong>Total Spent:</strong> OMR {selectedCustomer.totalSpent.toFixed(2)}</div>
                            <div><strong>Transactions:</strong> {selectedCustomer.transactions}</div>
                            <div><strong>Avg. Monthly Spend:</strong> OMR {selectedCustomer.monthlySpend.toFixed(2)}</div>
                          </div>
                        </div>
                      </div>

                      {selectedCustomer.rewards.length > 0 && (
                        <div>
                          <h4 className="font-bold text-gray-900 mb-3">Available Rewards</h4>
                          <div className="space-y-2">
                            {selectedCustomer.rewards.map((reward) => (
                              <div key={reward.id} className="bg-gray-50 rounded-lg p-3">
                                <div className="flex justify-between items-center">
                                  <div>
                                    <h5 className="font-medium text-gray-900">{reward.name}</h5>
                                    <p className="text-sm text-gray-600">{reward.description}</p>
                                  </div>
                                  <div className="text-right">
                                    <div className="text-sm font-medium">{reward.pointsCost} points</div>
                                    <div className="text-xs text-gray-500">Valid until {reward.validUntil}</div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'tiers' && (
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-6">Loyalty Tier Configuration</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {loyaltyTiers.map((tier, index) => (
                  <div key={index} className={`border-2 ${tier.borderColor} ${tier.bgColor} rounded-lg p-6`}>
                    <div className="text-center mb-4">
                      <div className={`text-2xl font-bold ${tier.color}`}>{tier.name}</div>
                      <div className="text-sm text-gray-600 mt-1">
                        {tier.minPoints.toLocaleString()} - {tier.maxPoints === 999999 ? '∞' : tier.maxPoints.toLocaleString()} points
                      </div>
                    </div>
                    <div className="space-y-2">
                      {tier.benefits.map((benefit, benefitIndex) => (
                        <div key={benefitIndex} className="text-sm text-gray-700 flex items-center">
                          <Star className="h-3 w-3 mr-2 text-yellow-500" />
                          {benefit}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'rewards' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-gray-900">Available Rewards</h3>
                <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                  Add New Reward
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {availableRewards.map((reward) => (
                  <div key={reward.id} className="bg-white border rounded-lg p-6 hover:shadow-lg transition-shadow">
                    <div className="text-center mb-4">
                      <h4 className="font-bold text-gray-900 mb-2">{reward.name}</h4>
                      <p className="text-sm text-gray-600 mb-3">{reward.description}</p>
                      <div className="text-2xl font-bold text-purple-600">{reward.pointsCost}</div>
                      <div className="text-xs text-gray-500">points required</div>
                    </div>
                    <div className="flex gap-2">
                      <button className="flex-1 px-3 py-2 bg-purple-600 text-white rounded text-sm hover:bg-purple-700">
                        Edit
                      </button>
                      <button className="flex-1 px-3 py-2 bg-gray-200 text-gray-700 rounded text-sm hover:bg-gray-300">
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'campaigns' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-gray-900">Marketing Campaigns</h3>
                <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                  Create Campaign
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="bg-white border rounded-lg p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="font-bold text-gray-900">Welcome Bonus Campaign</h4>
                      <p className="text-sm text-gray-600">Give 100 bonus points to new customers</p>
                    </div>
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                      Active
                    </span>
                  </div>
                  <div className="flex gap-4 text-sm text-gray-600">
                    <span>Started: Nov 1, 2025</span>
                    <span>New members: 47</span>
                    <span>Points issued: 4,700</span>
                  </div>
                </div>

                <div className="bg-white border rounded-lg p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="font-bold text-gray-900">Birthday Rewards</h4>
                      <p className="text-sm text-gray-600">Special birthday discount for loyalty members</p>
                    </div>
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                      Active
                    </span>
                  </div>
                  <div className="flex gap-4 text-sm text-gray-600">
                    <span>Started: Oct 1, 2025</span>
                    <span>This month: 23</span>
                    <span>Redemption rate: 78%</span>
                  </div>
                </div>

                <div className="bg-white border rounded-lg p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="font-bold text-gray-900">VIP Customer Appreciation</h4>
                      <p className="text-sm text-gray-600">Exclusive offers for Platinum members</p>
                    </div>
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium">
                      Scheduled
                    </span>
                  </div>
                  <div className="flex gap-4 text-sm text-gray-600">
                    <span>Starts: Dec 1, 2025</span>
                    <span>Target: Platinum members (45)</span>
                    <span>Budget: OMR 500</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoyaltyProgramManagement;