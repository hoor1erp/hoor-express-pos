import React, { useState, useEffect } from 'react';
import { 
  Settings, 
  Database, 
  Wifi, 
  WifiOff, 
  CheckCircle, 
  AlertCircle, 
  RefreshCw, 
  Save, 
  TestTube,
  Activity,
  Zap
} from 'lucide-react';
import { initializeERPIntegration, getERPService } from '@/services/erpIntegration';

interface ERPIntegrationSettingsProps {
  onClose: () => void;
  addToast?: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void;
}

const ERPIntegrationSettings: React.FC<ERPIntegrationSettingsProps> = ({ onClose, addToast }) => {
  const [config, setConfig] = useState({
    baseURL: 'https://api.your-erp-system.com/v1',
    apiKey: '',
    timeout: 30000,
    retryAttempts: 3,
    retryDelay: 1000,
    autoSync: true,
    syncInterval: 300000, // 5 minutes
  });

  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<{
    status: 'healthy' | 'degraded' | 'unhealthy' | 'unknown';
    message: string;
    lastChecked?: string;
  }>({
    status: 'unknown',
    message: 'Not connected'
  });

  const [syncStats, setSyncStats] = useState({
    lastSync: null as string | null,
    recordsProcessed: 0,
    errors: 0,
    queuedRequests: 0
  });

  useEffect(() => {
    // Load saved configuration
    const savedConfig = localStorage.getItem('erp-config');
    if (savedConfig) {
      try {
        const parsed = JSON.parse(savedConfig);
        setConfig(prev => ({ ...prev, ...parsed }));
        if (parsed.apiKey && parsed.baseURL) {
          checkConnection(parsed);
        }
      } catch (error) {
        console.error('Failed to load ERP config:', error);
      }
    }
  }, []);

  const checkConnection = async (configToTest = config) => {
    if (!configToTest.apiKey || !configToTest.baseURL) {
      setConnectionStatus({
        status: 'unhealthy',
        message: 'API Key and Base URL are required'
      });
      return;
    }

    setIsLoading(true);
    try {
      const erpService = initializeERPIntegration(configToTest);
      const health = await erpService.healthCheck();
      
      setIsConnected(true);
      setConnectionStatus({
        status: health.status,
        message: `Connected successfully - Version ${health.version}`,
        lastChecked: new Date().toLocaleString()
      });

      // Update sync stats
      const syncStatus = await erpService.getSyncStatus();
      setSyncStats({
        lastSync: syncStatus.lastSync,
        recordsProcessed: syncStatus.recordsProcessed || 0,
        errors: syncStatus.errors?.length || 0,
        queuedRequests: erpService.getQueuedRequestsCount()
      });

      addToast?.('ERP connection established successfully', 'success');
    } catch (error) {
      setIsConnected(false);
      setConnectionStatus({
        status: 'unhealthy',
        message: error instanceof Error ? error.message : 'Connection failed',
        lastChecked: new Date().toLocaleString()
      });
      addToast?.('Failed to connect to ERP system', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const testConnection = async () => {
    setIsTesting(true);
    await checkConnection();
    setIsTesting(false);
  };

  const saveConfiguration = () => {
    try {
      localStorage.setItem('erp-config', JSON.stringify(config));
      addToast?.('ERP configuration saved successfully', 'success');
      
      if (config.apiKey && config.baseURL) {
        checkConnection();
      }
    } catch (error) {
      addToast?.('Failed to save configuration', 'error');
    }
  };

  const triggerSync = async () => {
    if (!isConnected) {
      addToast?.('Please establish connection first', 'warning');
      return;
    }

    setIsLoading(true);
    try {
      const erpService = getERPService();
      const result = await erpService.triggerFullSync();
      addToast?.(`Sync initiated - Job ID: ${result.jobId}`, 'success');
      
      // Refresh sync stats after a delay
      setTimeout(() => {
        checkConnection();
      }, 2000);
    } catch (error) {
      addToast?.('Failed to trigger sync', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusIcon = () => {
    switch (connectionStatus.status) {
      case 'healthy':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'degraded':
        return <AlertCircle className="w-5 h-5 text-yellow-500" />;
      case 'unhealthy':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Database className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusColor = () => {
    switch (connectionStatus.status) {
      case 'healthy':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'degraded':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'unhealthy':
        return 'text-red-600 bg-red-50 border-red-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 animate-fade-in">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden animate-scale-in">
        {/* Header */}
        <div className="bg-gradient-to-r from-brand-primary to-brand-light px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Database className="w-6 h-6 text-white" />
              <h2 className="text-xl font-semibold text-white">ERP Integration Settings</h2>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 transition-colors"
            >
              <span className="text-2xl">×</span>
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)] scrollbar-modern">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Configuration Panel */}
            <div className="space-y-6">
              <div className="card p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Settings className="w-5 h-5 mr-2 text-brand-primary" />
                  Connection Configuration
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      ERP Base URL
                    </label>
                    <input
                      type="url"
                      value={config.baseURL}
                      onChange={(e) => setConfig(prev => ({ ...prev, baseURL: e.target.value }))}
                      className="input-brand w-full"
                      placeholder="https://api.your-erp-system.com/v1"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      API Key
                    </label>
                    <input
                      type="password"
                      value={config.apiKey}
                      onChange={(e) => setConfig(prev => ({ ...prev, apiKey: e.target.value }))}
                      className="input-brand w-full"
                      placeholder="Enter your ERP API key"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Timeout (ms)
                      </label>
                      <input
                        type="number"
                        value={config.timeout}
                        onChange={(e) => setConfig(prev => ({ ...prev, timeout: parseInt(e.target.value) }))}
                        className="input-brand w-full"
                        min="5000"
                        max="120000"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Retry Attempts
                      </label>
                      <input
                        type="number"
                        value={config.retryAttempts}
                        onChange={(e) => setConfig(prev => ({ ...prev, retryAttempts: parseInt(e.target.value) }))}
                        className="input-brand w-full"
                        min="0"
                        max="10"
                      />
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      id="autoSync"
                      checked={config.autoSync}
                      onChange={(e) => setConfig(prev => ({ ...prev, autoSync: e.target.checked }))}
                      className="w-4 h-4 text-brand-primary border-gray-300 rounded focus:ring-brand-primary"
                    />
                    <label htmlFor="autoSync" className="text-sm font-medium text-gray-700">
                      Enable automatic synchronization
                    </label>
                  </div>

                  {config.autoSync && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Sync Interval (minutes)
                      </label>
                      <input
                        type="number"
                        value={config.syncInterval / 60000}
                        onChange={(e) => setConfig(prev => ({ ...prev, syncInterval: parseInt(e.target.value) * 60000 }))}
                        className="input-brand w-full"
                        min="1"
                        max="60"
                      />
                    </div>
                  )}
                </div>

                <div className="flex space-x-3 mt-6">
                  <button
                    onClick={saveConfiguration}
                    className="btn-primary flex items-center space-x-2"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save Configuration</span>
                  </button>

                  <button
                    onClick={testConnection}
                    disabled={isTesting || !config.apiKey || !config.baseURL}
                    className="btn-secondary flex items-center space-x-2"
                  >
                    <TestTube className={`w-4 h-4 ${isTesting ? 'animate-spin' : ''}`} />
                    <span>Test Connection</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Status Panel */}
            <div className="space-y-6">
              {/* Connection Status */}
              <div className="card p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Activity className="w-5 h-5 mr-2 text-brand-primary" />
                  Connection Status
                </h3>

                <div className={`p-4 rounded-lg border ${getStatusColor()}`}>
                  <div className="flex items-center space-x-3">
                    {getStatusIcon()}
                    <div className="flex-1">
                      <p className="font-medium capitalize">{connectionStatus.status}</p>
                      <p className="text-sm">{connectionStatus.message}</p>
                      {connectionStatus.lastChecked && (
                        <p className="text-xs mt-1">Last checked: {connectionStatus.lastChecked}</p>
                      )}
                    </div>
                    {isConnected ? (
                      <Wifi className="w-5 h-5 text-green-500" />
                    ) : (
                      <WifiOff className="w-5 h-5 text-red-500" />
                    )}
                  </div>
                </div>

                {isConnected && (
                  <div className="mt-4 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Last Sync:</span>
                      <span className="text-sm font-medium">
                        {syncStats.lastSync ? new Date(syncStats.lastSync).toLocaleString() : 'Never'}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Records Processed:</span>
                      <span className="text-sm font-medium">{syncStats.recordsProcessed.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Sync Errors:</span>
                      <span className={`text-sm font-medium ${syncStats.errors > 0 ? 'text-red-600' : 'text-green-600'}`}>
                        {syncStats.errors}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Queued Requests:</span>
                      <span className="text-sm font-medium">{syncStats.queuedRequests}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Sync Controls */}
              {isConnected && (
                <div className="card p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <RefreshCw className="w-5 h-5 mr-2 text-brand-primary" />
                    Synchronization
                  </h3>

                  <div className="space-y-4">
                    <button
                      onClick={triggerSync}
                      disabled={isLoading}
                      className="btn-accent w-full flex items-center justify-center space-x-2"
                    >
                      <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                      <span>Trigger Full Sync</span>
                    </button>

                    <div className="text-sm text-gray-600">
                      <p>• Products and inventory will be synchronized</p>
                      <p>• Customer data will be updated</p>
                      <p>• Sales transactions will be uploaded</p>
                      <p>• Process may take several minutes</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Quick Actions */}
              <div className="card p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Zap className="w-5 h-5 mr-2 text-brand-primary" />
                  Quick Actions
                </h3>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => addToast?.('Sync products initiated', 'info')}
                    disabled={!isConnected}
                    className="btn-secondary text-xs py-2 px-3"
                  >
                    Sync Products
                  </button>
                  <button
                    onClick={() => addToast?.('Sync customers initiated', 'info')}
                    disabled={!isConnected}
                    className="btn-secondary text-xs py-2 px-3"
                  >
                    Sync Customers
                  </button>
                  <button
                    onClick={() => addToast?.('Upload sales initiated', 'info')}
                    disabled={!isConnected}
                    className="btn-secondary text-xs py-2 px-3"
                  >
                    Upload Sales
                  </button>
                  <button
                    onClick={() => addToast?.('Inventory sync initiated', 'info')}
                    disabled={!isConnected}
                    className="btn-secondary text-xs py-2 px-3"
                  >
                    Sync Inventory
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ERPIntegrationSettings;