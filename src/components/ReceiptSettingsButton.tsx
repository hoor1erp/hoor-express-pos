import React, { useState } from 'react';
// import { useReceiptStore } from '../stores/receiptStore';
import ReceiptSettingsModal from './ReceiptSettingsModal';
import { Settings } from 'lucide-react';

interface ReceiptSettingsButtonProps {
  className?: string;
  variant?: 'button' | 'menu-item';
}

const ReceiptSettingsButton: React.FC<ReceiptSettingsButtonProps> = ({
  className = '',
  variant = 'button'
}) => {
  const [showSettings, setShowSettings] = useState(false);
  // const { settings } = useReceiptStore();

  if (variant === 'menu-item') {
    return (
      <>
        <button
          onClick={() => setShowSettings(true)}
          className={`w-full flex items-center px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 rounded-md ${className}`}
        >
          <Settings className="w-4 h-4 mr-3" />
          Receipt Settings
        </button>
        <ReceiptSettingsModal
          isOpen={showSettings}
          onClose={() => setShowSettings(false)}
        />
      </>
    );
  }

  return (
    <>
      <button
        onClick={() => setShowSettings(true)}
        className={`flex items-center space-x-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-medium transition-colors ${className}`}
        title="Receipt Settings"
      >
        <Settings className="w-5 h-5" />
        <span>Receipt Settings</span>
      </button>
      
      <ReceiptSettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
      />
    </>
  );
};

export default ReceiptSettingsButton;