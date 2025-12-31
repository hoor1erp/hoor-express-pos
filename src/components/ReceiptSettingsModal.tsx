import React, { useState, useEffect } from 'react';
import { useReceiptStore } from '../stores/receiptStore';
import { ReceiptSettings } from '../types';

interface ReceiptSettingsProps {
  isOpen: boolean;
  onClose: () => void;
}

const ReceiptSettingsModal: React.FC<ReceiptSettingsProps> = ({ isOpen, onClose }) => {
  const { 
    settings, 
    templates, 
    activeTemplate, 
    qrConfig,
    updateSettings, 
    setActiveTemplate,
    updateQRConfig
  } = useReceiptStore();

  const [localSettings, setLocalSettings] = useState<ReceiptSettings>(settings);
  const [localQRConfig, setLocalQRConfig] = useState(qrConfig);
  const [activeTab, setActiveTab] = useState<'general' | 'branding' | 'qr' | 'templates'>('general');

  useEffect(() => {
    setLocalSettings(settings);
    setLocalQRConfig(qrConfig);
  }, [settings, qrConfig]);

  const handleSaveSettings = () => {
    updateSettings(localSettings);
    updateQRConfig(localQRConfig);
    onClose();
  };

  const handleTemplateSelect = (templateId: string) => {
    setActiveTemplate(templateId);
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden mx-4">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-900">
            Receipt Settings
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { id: 'general', label: 'General Settings', icon: '⚙️' },
              { id: 'branding', label: 'Branding', icon: '🎨' },
              { id: 'qr', label: 'QR Code', icon: '📱' },
              { id: 'templates', label: 'Templates', icon: '📄' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6" style={{ maxHeight: 'calc(90vh - 160px)' }}>
          {/* General Settings Tab */}
          {activeTab === 'general' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  General Receipt Settings
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="language-select" className="block text-sm font-medium text-gray-700 mb-2">
                      Language
                    </label>
                    <select
                      id="language-select"
                      value={localSettings.language}
                      onChange={(e) => setLocalSettings({
                        ...localSettings,
                        language: e.target.value as any
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    >
                      <option value="bilingual">Bilingual (English/Arabic)</option>
                      <option value="en">English Only</option>
                      <option value="ar">Arabic Only</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="paper-size-select" className="block text-sm font-medium text-gray-700 mb-2">
                      Paper Size
                    </label>
                    <select
                      id="paper-size-select"
                      value={localSettings.paperSize}
                      onChange={(e) => setLocalSettings({
                        ...localSettings,
                        paperSize: e.target.value as any
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    >
                      <option value="58mm">58mm Thermal</option>
                      <option value="80mm">80mm Thermal</option>
                      <option value="A4">A4 Standard</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="timezone-select" className="block text-sm font-medium text-gray-700 mb-2">
                      Timezone
                    </label>
                    <select
                      id="timezone-select"
                      value={localSettings.timezone}
                      onChange={(e) => setLocalSettings({
                        ...localSettings,
                        timezone: e.target.value
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    >
                      <option value="Asia/Muscat">Asia/Muscat (GMT+4)</option>
                      <option value="UTC">UTC (GMT+0)</option>
                      <option value="Europe/London">Europe/London (GMT+0)</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="currency-select" className="block text-sm font-medium text-gray-700 mb-2">
                      Currency
                    </label>
                    <select
                      id="currency-select"
                      value={localSettings.currency}
                      onChange={(e) => setLocalSettings({
                        ...localSettings,
                        currency: e.target.value
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    >
                      <option value="OMR">OMR - Omani Rial</option>
                      <option value="USD">USD - US Dollar</option>
                      <option value="AED">AED - UAE Dirham</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Business Information */}
              <div>
                <h4 className="text-md font-medium text-gray-900 mb-4">
                  Business Information
                </h4>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      VAT Number
                    </label>
                    <input
                      type="text"
                      value={localSettings.vatNumber || ''}
                      onChange={(e) => setLocalSettings({
                        ...localSettings,
                        vatNumber: e.target.value
                      })}
                      placeholder="123456789"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Legal Name (English)
                      </label>
                      <input
                        type="text"
                        value={localSettings.legalName?.en || ''}
                        onChange={(e) => setLocalSettings({
                          ...localSettings,
                          legalName: {
                            en: e.target.value,
                            ar: localSettings.legalName?.ar || ''
                          }
                        })}
                        placeholder="HOOR ONE HYPERMARKET"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Legal Name (Arabic)
                      </label>
                      <input
                        type="text"
                        value={localSettings.legalName?.ar || ''}
                        onChange={(e) => setLocalSettings({
                          ...localSettings,
                          legalName: {
                            en: localSettings.legalName?.en || '',
                            ar: e.target.value
                          }
                        })}
                        placeholder="هايبرماركت هور وان"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        dir="rtl"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Owner Name (English)
                      </label>
                      <input
                        type="text"
                        value={localSettings.ownerName?.en || ''}
                        onChange={(e) => setLocalSettings({
                          ...localSettings,
                          ownerName: {
                            en: e.target.value,
                            ar: localSettings.ownerName?.ar || ''
                          }
                        })}
                        placeholder="Mr. Hamed Al Rashdi"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Owner Name (Arabic)
                      </label>
                      <input
                        type="text"
                        value={localSettings.ownerName?.ar || ''}
                        onChange={(e) => setLocalSettings({
                          ...localSettings,
                          ownerName: {
                            en: localSettings.ownerName?.en || '',
                            ar: e.target.value
                          }
                        })}
                        placeholder="الأستاذ: حماد الراشدي"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        dir="rtl"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Print Options */}
              <div>
                <h4 className="text-md font-medium text-gray-900 mb-4">
                  Print Options
                </h4>
                
                <div className="space-y-4">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="autoPrint"
                      checked={localSettings.autoPrint}
                      onChange={(e) => setLocalSettings({
                        ...localSettings,
                        autoPrint: e.target.checked
                      })}
                      className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                    />
                    <label htmlFor="autoPrint" className="ml-2 text-sm text-gray-700">
                      Auto print receipts after transaction completion
                    </label>
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="showPreview"
                      checked={localSettings.showPreview}
                      onChange={(e) => setLocalSettings({
                        ...localSettings,
                        showPreview: e.target.checked
                      })}
                      className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                    />
                    <label htmlFor="showPreview" className="ml-2 text-sm text-gray-700">
                      Show print preview before printing
                    </label>
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="generatePDF"
                      checked={localSettings.generatePDF}
                      onChange={(e) => setLocalSettings({
                        ...localSettings,
                        generatePDF: e.target.checked
                      })}
                      className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                    />
                    <label htmlFor="generatePDF" className="ml-2 text-sm text-gray-700">
                      Generate PDF for each receipt
                    </label>
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="emailReceipt"
                      checked={localSettings.emailReceipt}
                      onChange={(e) => setLocalSettings({
                        ...localSettings,
                        emailReceipt: e.target.checked
                      })}
                      className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                    />
                    <label htmlFor="emailReceipt" className="ml-2 text-sm text-gray-700">
                      Enable email receipt option
                    </label>
                  </div>

                  <div>
                    <label htmlFor="print-copies-input" className="block text-sm font-medium text-gray-700 mb-2">
                      Print Copies
                    </label>
                    <input
                      id="print-copies-input"
                      type="number"
                      min="1"
                      max="5"
                      value={localSettings.printCopies}
                      onChange={(e) => setLocalSettings({
                        ...localSettings,
                        printCopies: parseInt(e.target.value)
                      })}
                      className="w-20 px-3 py-2 border border-gray-300 rounded-md"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Branding Tab */}
          {activeTab === 'branding' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Receipt Branding
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Custom Footer Message (English)
                    </label>
                    <textarea
                      value={localSettings.customFooter?.en || ''}
                      onChange={(e) => setLocalSettings({
                        ...localSettings,
                        customFooter: {
                          en: e.target.value,
                          ar: localSettings.customFooter?.ar || ''
                        }
                      })}
                      placeholder="Thank you for shopping with us!"
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Custom Footer Message (Arabic)
                    </label>
                    <textarea
                      value={localSettings.customFooter?.ar || ''}
                      onChange={(e) => setLocalSettings({
                        ...localSettings,
                        customFooter: {
                          en: localSettings.customFooter?.en || '',
                          ar: e.target.value
                        }
                      })}
                      placeholder="!شكراً لتسوقكم معنا"
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      dir="rtl"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Website URL
                    </label>
                    <input
                      type="url"
                      value={localSettings.website || ''}
                      onChange={(e) => setLocalSettings({
                        ...localSettings,
                        website: e.target.value
                      })}
                      placeholder="www.yourbusiness.com"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* QR Code Tab */}
          {activeTab === 'qr' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  QR Code Configuration
                </h3>

                <div className="space-y-4">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="qrEnabled"
                      checked={localQRConfig.enabled}
                      onChange={(e) => setLocalQRConfig({
                        ...localQRConfig,
                        enabled: e.target.checked
                      })}
                      className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                    />
                    <label htmlFor="qrEnabled" className="ml-2 text-sm text-gray-700">
                      Enable QR Code on receipts
                    </label>
                  </div>

                  <div>
                    <label htmlFor="qr-size-input" className="block text-sm font-medium text-gray-700 mb-2">
                      QR Code Size (pixels)
                    </label>
                    <input
                      id="qr-size-input"
                      type="number"
                      min="50"
                      max="200"
                      value={localQRConfig.size}
                      onChange={(e) => setLocalQRConfig({
                        ...localQRConfig,
                        size: parseInt(e.target.value)
                      })}
                      className="w-32 px-3 py-2 border border-gray-300 rounded-md"
                    />
                  </div>

                  <div>
                    <label htmlFor="error-correction-select" className="block text-sm font-medium text-gray-700 mb-2">
                      Error Correction Level
                    </label>
                    <select
                      id="error-correction-select"
                      value={localQRConfig.errorCorrection}
                      onChange={(e) => setLocalQRConfig({
                        ...localQRConfig,
                        errorCorrection: e.target.value as any
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    >
                      <option value="L">L - Low (7%)</option>
                      <option value="M">M - Medium (15%)</option>
                      <option value="Q">Q - Quartile (25%)</option>
                      <option value="H">H - High (30%)</option>
                    </select>
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="includeLogo"
                      checked={localQRConfig.includeLogo}
                      onChange={(e) => setLocalQRConfig({
                        ...localQRConfig,
                        includeLogo: e.target.checked
                      })}
                      className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                    />
                    <label htmlFor="includeLogo" className="ml-2 text-sm text-gray-700">
                      Include business logo in QR code
                    </label>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Digital Receipt URL
                    </label>
                    <input
                      type="url"
                      value={localQRConfig.digitalReceiptUrl || ''}
                      onChange={(e) => setLocalQRConfig({
                        ...localQRConfig,
                        digitalReceiptUrl: e.target.value
                      })}
                      placeholder="https://yourbusiness.com/receipts"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Loyalty Offers (one per line)
                    </label>
                    <textarea
                      value={localQRConfig.loyaltyOffers?.join('\n') || ''}
                      onChange={(e) => setLocalQRConfig({
                        ...localQRConfig,
                        loyaltyOffers: e.target.value.split('\n').filter(offer => offer.trim())
                      })}
                      placeholder="10% off next purchase&#10;Free delivery over OMR 20"
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Templates Tab */}
          {activeTab === 'templates' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Receipt Templates
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {templates.map((template) => (
                    <div
                      key={template.id}
                      className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                        activeTemplate?.id === template.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => handleTemplateSelect(template.id)}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-medium text-gray-900">{template.name}</h4>
                          <p className="text-sm text-gray-500">{template.description}</p>
                        </div>
                        {template.isDefault && (
                          <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                            Default
                          </span>
                        )}
                        {activeTemplate?.id === template.id && (
                          <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                            Active
                          </span>
                        )}
                      </div>
                      
                      <div className="text-xs text-gray-500">
                        <div>Type: {template.type}</div>
                        <div>Variables: {template.variables.length}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-end space-x-3 p-6 border-t bg-gray-50">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSaveSettings}
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReceiptSettingsModal;
