import React from 'react'
import { Wifi, WifiOff, Cloud, CloudOff, RefreshCw } from 'lucide-react'
import { useOffline } from '../hooks/useOffline'

interface OfflineIndicatorProps {
  className?: string
  showText?: boolean
}

export const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({
  className = '',
  showText = true
}) => {
  const { isOnline, syncQueueCount } = useOffline()

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Connection Status */}
      <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
        isOnline 
          ? 'bg-green-100 text-green-700' 
          : 'bg-red-100 text-red-700'
      }`}>
        {isOnline ? (
          <>
            <Wifi size={14} />
            {showText && <span>Online</span>}
          </>
        ) : (
          <>
            <WifiOff size={14} />
            {showText && <span>Offline</span>}
          </>
        )}
      </div>

      {/* Sync Status */}
      {syncQueueCount > 0 && (
        <div className="flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-700">
          <RefreshCw size={14} className="animate-spin" />
          {showText && <span>{syncQueueCount} pending</span>}
        </div>
      )}

      {/* Cloud Status */}
      <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
        isOnline 
          ? 'bg-blue-100 text-blue-700' 
          : 'bg-gray-100 text-gray-700'
      }`}>
        {isOnline ? (
          <>
            <Cloud size={14} />
            {showText && <span>Synced</span>}
          </>
        ) : (
          <>
            <CloudOff size={14} />
            {showText && <span>Local</span>}
          </>
        )}
      </div>
    </div>
  )
}

export default OfflineIndicator