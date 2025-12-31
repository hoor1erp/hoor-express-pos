import React, { useState } from 'react';
import { MessageCircle, Send, FileText, Gift, Users, CheckCircle, Clock } from 'lucide-react';

interface WhatsAppMessage {
  id: string;
  to: string;
  type: 'receipt' | 'promotion' | 'notification' | 'reminder';
  status: 'pending' | 'sent' | 'delivered' | 'read' | 'failed';
  content: string;
  timestamp: string;
  metadata?: any;
}

interface WhatsAppIntegrationProps {
  onClose: () => void;
  onSendMessage?: (message: Partial<WhatsAppMessage>) => void;
}

const WhatsAppBusinessIntegration: React.FC<WhatsAppIntegrationProps> = ({ 
  onClose, 
  onSendMessage 
}) => {
  const [activeTab, setActiveTab] = useState<'messages' | 'templates' | 'customers' | 'settings'>('messages');
  const [newMessage, setNewMessage] = useState('');
  // const [selectedTemplate, setSelectedTemplate] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [messageType, setMessageType] = useState<'receipt' | 'promotion' | 'notification' | 'reminder'>('receipt');

  // Sample messages
  const recentMessages: WhatsAppMessage[] = [
    {
      id: '1',
      to: '+96898765432',
      type: 'receipt',
      status: 'delivered',
      content: 'Your purchase receipt for OMR 25.500 has been sent. Thank you for shopping at HOOR ONE HYPERMARKET! 🛒',
      timestamp: '2025-11-15 14:30',
      metadata: { amount: 25.500, receiptId: 'RCP-001552' }
    },
    {
      id: '2',
      to: '+96898765433',
      type: 'promotion',
      status: 'read',
      content: '🎉 Special offer! Get 20% off on fresh vegetables this week. Show this message at checkout! 🥬',
      timestamp: '2025-11-15 12:15',
      metadata: { discount: 20, expiryDate: '2025-11-22' }
    },
    {
      id: '3',
      to: '+96898765434',
      type: 'reminder',
      status: 'sent',
      content: 'Don\'t forget your loyalty points! You have 150 points ready to redeem. Visit us soon! ⭐',
      timestamp: '2025-11-15 10:45',
      metadata: { points: 150 }
    }
  ];

  // Message templates
  const messageTemplates = [
    {
      id: 'receipt',
      name: 'Purchase Receipt',
      category: 'Transactional',
      content: 'Thank you for your purchase of OMR {{amount}} at HOOR ONE HYPERMARKET. Receipt: {{receiptId}}. We appreciate your business! 🛒',
      variables: ['amount', 'receiptId'],
      description: 'Send automatic receipt after purchase'
    },
    {
      id: 'loyalty_bonus',
      name: 'Loyalty Points Bonus',
      category: 'Customer Service',
      content: 'Congratulations! You\'ve earned {{points}} bonus loyalty points. Current balance: {{balance}} points. Keep shopping with us! ⭐',
      variables: ['points', 'balance'],
      description: 'Notify customers of earned points'
    },
    {
      id: 'promotion',
      name: 'Special Promotion',
      category: 'Marketing',
      content: '🎉 {{discount}}% OFF on {{category}} this {{duration}}! Show this message at checkout. Valid until {{expiry}}. #HoorOneDeals',
      variables: ['discount', 'category', 'duration', 'expiry'],
      description: 'Send promotional offers'
    },
    {
      id: 'birthday',
      name: 'Birthday Discount',
      category: 'Customer Service',
      content: 'Happy Birthday! 🎂 Enjoy {{discount}}% off your entire purchase as our special gift. Valid for {{duration}}. Have a wonderful day!',
      variables: ['discount', 'duration'],
      description: 'Birthday greeting with discount'
    },
    {
      id: 'stock_alert',
      name: 'Back in Stock',
      category: 'Product Update',
      content: 'Good news! {{product}} is back in stock at HOOR ONE HYPERMARKET. Visit us today! 🛒',
      variables: ['product'],
      description: 'Notify when out-of-stock items return'
    },
    {
      id: 'vip_invitation',
      name: 'VIP Customer Invite',
      category: 'Customer Service',
      content: 'Exclusive invitation for our VIP customers! {{offer}} Visit us before {{expiry}}. Thank you for being a valued customer! 👑',
      variables: ['offer', 'expiry'],
      description: 'Invite VIP customers to special events'
    }
  ];

  const customerSegments = [
    {
      name: 'All Customers',
      count: 1247,
      description: 'Send to all registered customers',
      color: 'bg-blue-500'
    },
    {
      name: 'VIP Members',
      count: 89,
      description: 'Platinum and Gold tier customers',
      color: 'bg-purple-500'
    },
    {
      name: 'New Customers',
      count: 156,
      description: 'Joined in last 30 days',
      color: 'bg-green-500'
    },
    {
      name: 'Inactive Customers',
      count: 234,
      description: 'No purchase in last 60 days',
      color: 'bg-orange-500'
    },
    {
      name: 'Birthday This Month',
      count: 45,
      description: 'Customers with birthdays this month',
      color: 'bg-pink-500'
    },
    {
      name: 'High Value Customers',
      count: 67,
      description: 'Spent over OMR 1000 total',
      color: 'bg-indigo-500'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'text-green-600 bg-green-100';
      case 'read': return 'text-blue-600 bg-blue-100';
      case 'sent': return 'text-yellow-600 bg-yellow-100';
      case 'failed': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'receipt': return FileText;
      case 'promotion': return Gift;
      case 'notification': return Bell;
      case 'reminder': return Clock;
      default: return MessageCircle;
    }
  };

  const handleSendMessage = () => {
    if (!newMessage.trim() || !customerPhone.trim()) return;

    const message: Partial<WhatsAppMessage> = {
      to: customerPhone,
      type: messageType,
      content: newMessage,
      status: 'pending',
      timestamp: new Date().toISOString()
    };

    if (onSendMessage) {
      onSendMessage(message);
    }

    setNewMessage('');
    setCustomerPhone('');
  };

  const handleSendToSegment = (segment: any, template: any) => {
    // In real implementation, this would send messages to all customers in the segment
    console.log(`Sending ${template.name} to ${segment.count} customers in ${segment.name}`);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-6xl h-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2 flex items-center">
                <MessageCircle className="h-6 w-6 mr-3" />
                WhatsApp Business Integration
              </h2>
              <p className="text-green-100">
                Connect with customers via WhatsApp for receipts, promotions, and updates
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

        {/* Navigation Tabs */}
        <div className="border-b bg-gray-50">
          <div className="flex">
            {[
              { id: 'messages', label: 'Messages', icon: MessageCircle },
              { id: 'templates', label: 'Templates', icon: FileText },
              { id: 'customers', label: 'Customer Segments', icon: Users },
              { id: 'settings', label: 'Settings', icon: Send }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center px-6 py-3 font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-green-600 text-green-600 bg-white'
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
          {activeTab === 'messages' && (
            <div className="space-y-6">
              {/* Quick Send */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="font-bold text-gray-900 mb-4">Send Message</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Customer Phone</label>
                    <input
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+968 98765432"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Message Type</label>
                    <select
                      value={messageType}
                      onChange={(e) => setMessageType(e.target.value as any)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="receipt">Receipt</option>
                      <option value="promotion">Promotion</option>
                      <option value="notification">Notification</option>
                      <option value="reminder">Reminder</option>
                    </select>
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type your message here..."
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div className="flex justify-between items-center">
                  <div className="text-sm text-gray-500">
                    {newMessage.length}/4096 characters
                  </div>
                  <button
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim() || !customerPhone.trim()}
                    className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Send Message
                  </button>
                </div>
              </div>

              {/* Recent Messages */}
              <div>
                <h3 className="font-bold text-gray-900 mb-4">Recent Messages</h3>
                <div className="space-y-4">
                  {recentMessages.map((message) => {
                    const IconComponent = getTypeIcon(message.type);
                    return (
                      <div key={message.id} className="bg-white border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center">
                            <IconComponent className="h-5 w-5 text-gray-600 mr-2" />
                            <span className="font-medium text-gray-900">{message.to}</span>
                            <span className={`ml-2 px-2 py-1 text-xs rounded-full ${getStatusColor(message.status)}`}>
                              {message.status}
                            </span>
                          </div>
                          <span className="text-sm text-gray-500">{message.timestamp}</span>
                        </div>
                        <p className="text-gray-700 mb-2">{message.content}</p>
                        {message.metadata && (
                          <div className="text-xs text-gray-500 bg-gray-50 rounded p-2">
                            Metadata: {JSON.stringify(message.metadata)}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'templates' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-gray-900">Message Templates</h3>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                  Create Template
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {messageTemplates.map((template) => (
                  <div key={template.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-bold text-gray-900">{template.name}</h4>
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                        {template.category}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{template.description}</p>
                    <div className="bg-gray-50 rounded p-3 mb-4">
                      <p className="text-sm text-gray-800">{template.content}</p>
                    </div>
                    <div className="text-xs text-gray-500 mb-4">
                      Variables: {template.variables.join(', ')}
                    </div>
                    <div className="flex gap-2">
                      <button className="flex-1 px-3 py-2 bg-green-600 text-white rounded text-sm hover:bg-green-700">
                        Use Template
                      </button>
                      <button className="px-3 py-2 bg-gray-200 text-gray-700 rounded text-sm hover:bg-gray-300">
                        Edit
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'customers' && (
            <div className="space-y-6">
              <h3 className="font-bold text-gray-900">Customer Segments</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {customerSegments.map((segment, index) => (
                  <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center">
                        <div className={`w-4 h-4 rounded-full ${segment.color} mr-3`}></div>
                        <h4 className="font-bold text-gray-900">{segment.name}</h4>
                      </div>
                      <span className="text-2xl font-bold text-gray-700">{segment.count}</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">{segment.description}</p>
                    <div className="space-y-2">
                      <button 
                        onClick={() => handleSendToSegment(segment, messageTemplates[0])}
                        className="w-full px-3 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                      >
                        Send Promotion
                      </button>
                      <button className="w-full px-3 py-2 bg-gray-200 text-gray-700 rounded text-sm hover:bg-gray-300">
                        Send Receipt Reminder
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <h3 className="font-bold text-gray-900">WhatsApp Business Settings</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h4 className="font-bold text-gray-900 mb-4">Account Settings</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Business Phone</label>
                      <input
                        type="tel"
                        defaultValue="+968 24 123 456"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Business Name</label>
                      <input
                        type="text"
                        defaultValue="HOOR ONE HYPERMARKET"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">API Token</label>
                      <input
                        type="password"
                        defaultValue="••••••••••••••••"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h4 className="font-bold text-gray-900 mb-4">Automation Settings</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">Auto-send receipts</span>
                      <input type="checkbox" defaultChecked className="rounded" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">Loyalty point notifications</span>
                      <input type="checkbox" defaultChecked className="rounded" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">Birthday greetings</span>
                      <input type="checkbox" defaultChecked className="rounded" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">Promotion alerts</span>
                      <input type="checkbox" className="rounded" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h4 className="font-bold text-blue-900 mb-2">WhatsApp Business API Status</h4>
                <div className="flex items-center text-green-700 mb-2">
                  <CheckCircle className="h-5 w-5 mr-2" />
                  <span>Connected and Active</span>
                </div>
                <div className="text-sm text-blue-700 space-y-1">
                  <div>Messages sent today: 47</div>
                  <div>Delivery rate: 98.5%</div>
                  <div>Response rate: 76%</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Missing import
const Bell = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5-5-5h5v-4a7 7 0 10-14 0v4z" />
  </svg>
);

export default WhatsAppBusinessIntegration;