import React from 'react';
import POSInterface from '@/components/POSInterface';
import { useInitializeApp } from '@/hooks';

interface POSPageProps {
  addToast?: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void;
}

const POSPage: React.FC<POSPageProps> = () => {
  // Initialize app stores with sample data
  const isInitialized = useInitializeApp();

  if (!isInitialized) {
    return (
      <div className="h-full flex items-center justify-center bg-[#F7F8FC]">
        <div className="text-center">
          <div className="loading-spinner mx-auto mb-4" style={{ width: 40, height: 40, borderWidth: 3 }}></div>
          <p className="text-gray-600">Loading POS...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full">
      {/* Professional POS Interface */}
      <POSInterface />
    </div>
  );
};

export default POSPage;