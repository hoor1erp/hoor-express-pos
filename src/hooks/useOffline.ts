import { useState, useEffect, useCallback } from 'react'
import OfflineManager, { SyncOperationType } from '../services/offline/OfflineManager'

export const useOffline = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine)
  const [syncQueueCount, setSyncQueueCount] = useState(0)
  const offlineManager = OfflineManager.getInstance()

  useEffect(() => {
    const handleOnlineStatusChange = (online: boolean) => {
      setIsOnline(online)
    }

    offlineManager.addListener(handleOnlineStatusChange)

    // Update sync queue count
    setSyncQueueCount(offlineManager.getPendingSyncCount())

    return () => {
      offlineManager.removeListener(handleOnlineStatusChange)
    }
  }, [offlineManager])

  const saveToLocal = useCallback(<T>(key: string, data: T): void => {
    // Use the public API methods based on data type
    if (key === 'cart' && Array.isArray(data)) {
      offlineManager.saveCart(data as unknown as Parameters<typeof offlineManager.saveCart>[0])
    } else if (key === 'current_customer' && typeof data === 'object') {
      offlineManager.saveCustomer(data as Parameters<typeof offlineManager.saveCustomer>[0])
    } else if (key === 'settings' && typeof data === 'object') {
      offlineManager.saveSettings(data as Parameters<typeof offlineManager.saveSettings>[0])
    }
  }, [offlineManager])

  const loadFromLocal = useCallback(<T>(key: string): T | null => {
    // Use the public API methods based on data type
    if (key === 'cart') {
      return offlineManager.loadCart() as unknown as T
    } else if (key === 'current_customer') {
      return offlineManager.loadCustomer() as unknown as T
    } else if (key === 'settings') {
      return offlineManager.loadSettings() as unknown as T
    }
    return null
  }, [offlineManager])

  const addToSyncQueue = useCallback((operation: SyncOperationType, data: Record<string, unknown>) => {
    offlineManager.addToSyncQueue(operation, data)
  }, [offlineManager])

  const exportData = useCallback(() => {
    return offlineManager.exportData()
  }, [offlineManager])

  const importData = useCallback((jsonData: string) => {
    return offlineManager.importData(jsonData)
  }, [offlineManager])

  const getStorageUsage = useCallback(() => {
    return offlineManager.getStorageUsage()
  }, [offlineManager])

  const clearAllData = useCallback(() => {
    offlineManager.clearAllData()
  }, [offlineManager])

  return {
    isOnline,
    syncQueueCount,
    saveToLocal,
    loadFromLocal,
    addToSyncQueue,
    exportData,
    importData,
    getStorageUsage,
    clearAllData,
    offlineManager
  }
}

export default useOffline