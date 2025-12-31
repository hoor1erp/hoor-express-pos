import React from 'react';
import { Loader2, ShoppingCart, Package, CreditCard, Receipt, CheckCircle2 } from 'lucide-react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error';
  className?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  size = 'md', 
  color = 'primary', 
  className = '' 
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12'
  };

  const colorClasses = {
    primary: 'text-blue-600',
    secondary: 'text-gray-600',
    success: 'text-green-600',
    warning: 'text-yellow-600',
    error: 'text-red-600'
  };

  return (
    <Loader2 
      className={`animate-spin ${sizeClasses[size]} ${colorClasses[color]} ${className}`}
    />
  );
};

interface PageLoadingProps {
  message?: string;
  progress?: number;
  subMessage?: string;
}

export const PageLoading: React.FC<PageLoadingProps> = ({ 
  message = 'Loading...', 
  progress,
  subMessage 
}) => {
  return (
    <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4 border border-gray-100">
        <div className="text-center">
          {/* Animated Logo/Icon */}
          <div className="relative mb-6">
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
              <ShoppingCart className="w-8 h-8 text-white" />
            </div>
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
              <LoadingSpinner size="sm" />
            </div>
          </div>

          {/* Loading Message */}
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            {message}
          </h3>
          
          {subMessage && (
            <p className="text-gray-600 text-sm mb-4">
              {subMessage}
            </p>
          )}

          {/* Progress Bar */}
          {progress !== undefined && (
            <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
              <div 
                className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
              <p className="text-xs text-gray-500 mt-2">{Math.round(progress)}%</p>
            </div>
          )}

          {/* Animated Dots */}
          <div className="flex justify-center space-x-1">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

interface ActionLoadingProps {
  message: string;
  onCancel?: () => void;
  progress?: number;
  type?: 'processing' | 'saving' | 'printing' | 'calculating' | 'syncing';
}

export const ActionLoading: React.FC<ActionLoadingProps> = ({ 
  message, 
  onCancel, 
  progress,
  type = 'processing' 
}) => {
  const getIcon = () => {
    switch (type) {
      case 'saving': return <Package className="w-5 h-5" />;
      case 'printing': return <Receipt className="w-5 h-5" />;
      case 'calculating': return <CreditCard className="w-5 h-5" />;
      case 'syncing': return <CheckCircle2 className="w-5 h-5" />;
      default: return <LoadingSpinner size="sm" color="primary" />;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl p-6 max-w-sm w-full border border-gray-100">
        <div className="flex items-center gap-4">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
              {getIcon()}
            </div>
          </div>
          
          <div className="flex-1">
            <h4 className="font-semibold text-gray-800 mb-1">{message}</h4>
            
            {progress !== undefined && (
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            )}
          </div>
          
          {onCancel && (
            <button
              onClick={onCancel}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <span className="sr-only">Cancel</span>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

interface SkeletonProps {
  className?: string;
  count?: number;
}

export const Skeleton: React.FC<SkeletonProps> = ({ className = '', count = 1 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`animate-pulse bg-gray-300 rounded ${className}`}
        />
      ))}
    </>
  );
};

export const ProductCardSkeleton: React.FC = () => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
    <Skeleton className="w-full h-32 mb-3 rounded-lg" />
    <Skeleton className="h-4 w-3/4 mb-2" />
    <Skeleton className="h-3 w-1/2 mb-3" />
    <div className="flex justify-between items-center">
      <Skeleton className="h-6 w-16" />
      <Skeleton className="h-8 w-20 rounded-lg" />
    </div>
  </div>
);

export const ReceiptSkeleton: React.FC = () => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
    <div className="text-center mb-6">
      <Skeleton className="h-6 w-32 mx-auto mb-2" />
      <Skeleton className="h-4 w-48 mx-auto" />
    </div>
    <div className="space-y-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex justify-between">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-4 w-16" />
        </div>
      ))}
    </div>
    <div className="border-t pt-3 mt-4">
      <div className="flex justify-between mb-2">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-4 w-20" />
      </div>
      <Skeleton className="h-6 w-32" />
    </div>
  </div>
);

export default LoadingSpinner;