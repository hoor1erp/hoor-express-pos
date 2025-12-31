import React, { useState, useEffect } from 'react';
import { Wifi, WifiOff, AlertCircle } from 'lucide-react';

interface NetworkStatusProps {
  onNetworkChange?: (isOnline: boolean) => void;
}

const NetworkStatus: React.FC<NetworkStatusProps> = ({ onNetworkChange }) => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [connectionQuality, setConnectionQuality] = useState<'good' | 'poor' | 'offline' | 'fair'>('good');

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setConnectionQuality('good');
      onNetworkChange?.(true);
      
      // Show success notification
      showNotification('Connection restored', 'success');
    };

    const handleOffline = () => {
      setIsOnline(false);
      setConnectionQuality('offline');
      onNetworkChange?.(false);
      
      // Show warning notification
      showNotification('Connection lost - running in offline mode', 'warning');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Check connection quality periodically
    const checkConnectionQuality = async () => {
      if (!navigator.onLine) {
        setConnectionQuality('offline');
        return;
      }
      
      try {
        const startTime = performance.now();
        // Use a lightweight endpoint that exists
        const response = await fetch(window.location.origin, { method: 'HEAD', cache: 'no-cache' });
        const responseTime = performance.now() - startTime;
        
        if (response.ok) {
          if (responseTime > 2000) {
            setConnectionQuality('poor');
          } else if (responseTime > 500) {
            setConnectionQuality('fair');
          } else {
            setConnectionQuality('good');
          }
        } else {
          setConnectionQuality('good'); // If server responds, connection is good
        }
      } catch (error) {
        // Don't show poor connection if it's just a CORS or fetch error
        setConnectionQuality('good');
      }
    };

    // Initial check
    checkConnectionQuality();
    
    const qualityInterval = setInterval(checkConnectionQuality, 60000); // Check every 60 seconds

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      clearInterval(qualityInterval);
    };
  }, [onNetworkChange]);

  const showNotification = (message: string, type: 'success' | 'warning' | 'error') => {
    // Create notification element with XSS protection
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 z-50 px-6 py-4 rounded-xl shadow-2xl transform transition-all duration-500 ${
      type === 'success' ? 'bg-green-500 text-white' :
      type === 'warning' ? 'bg-yellow-500 text-white' :
      'bg-red-500 text-white'
    }`;

    // Create inner structure using textContent for XSS prevention
    const innerDiv = document.createElement('div');
    innerDiv.className = 'flex items-center gap-3';

    // Create icon element with emoji as textContent
    const iconSpan = document.createElement('span');
    iconSpan.textContent = type === 'success' ? '✅' : type === 'warning' ? '⚠️' : '❌';

    // Create message element with textContent for security
    const messageSpan = document.createElement('span');
    messageSpan.className = 'font-medium';
    messageSpan.textContent = message;

    innerDiv.appendChild(iconSpan);
    innerDiv.appendChild(messageSpan);
    notification.appendChild(innerDiv);

    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
      notification.style.opacity = '1';
    }, 100);
    
    // Remove after 4 seconds
    setTimeout(() => {
      notification.style.transform = 'translateX(100%)';
      notification.style.opacity = '0';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 500);
    }, 4000);
  };

  const getStatusColor = () => {
    if (!isOnline) return 'text-red-500';
    switch (connectionQuality) {
      case 'good': return 'text-green-500';
      case 'fair': return 'text-yellow-500';
      case 'poor': return 'text-orange-500';
      default: return 'text-gray-500';
    }
  };

  const getStatusText = () => {
    if (!isOnline) return 'Offline';
    switch (connectionQuality) {
      case 'good': return 'Online';
      case 'fair': return 'Slow Connection';
      case 'poor': return 'Poor Connection';
      default: return 'Unknown';
    }
  };

  const getStatusIcon = () => {
    if (!isOnline) return <WifiOff className="w-4 h-4" />;
    if (connectionQuality === 'poor') return <AlertCircle className="w-4 h-4" />;
    return <Wifi className="w-4 h-4" />;
  };

  // Only show if offline or poor connection
  if (isOnline && connectionQuality === 'good') {
    return null;
  }

  return (
    <div className="flex items-center gap-2">
      <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white shadow-sm border-2 ${
        !isOnline ? 'border-red-500' : 
        connectionQuality === 'poor' ? 'border-warning-500' : 
        'border-yellow-500'
      }`}>
        <div className={getStatusColor()}>
          {getStatusIcon()}
        </div>
        <span className="text-xs font-semibold">{getStatusText()}</span>
      </div>
    </div>
  );
};

export default NetworkStatus;