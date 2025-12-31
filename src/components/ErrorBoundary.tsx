import React from 'react';
import { AlertTriangle, RefreshCw, Home, Mail } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: any;
}

class ErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  constructor(props: any) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null
    };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: any) {
    this.setState({
      error,
      errorInfo
    });

    // Log error to console for debugging
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    
    // Store error in localStorage for debugging
    const errorLog = {
      timestamp: new Date().toISOString(),
      error: error.message,
      stack: error.stack,
      componentStack: errorInfo.componentStack,
      userAgent: navigator.userAgent,
      url: window.location.href
    };
    
    try {
      const existingLogs = JSON.parse(localStorage.getItem('pos_error_logs') || '[]');
      existingLogs.push(errorLog);
      // Keep only last 10 errors
      if (existingLogs.length > 10) {
        existingLogs.shift();
      }
      localStorage.setItem('pos_error_logs', JSON.stringify(existingLogs));
    } catch (e) {
      console.warn('Could not save error log:', e);
    }
  }

  handleRefresh = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  handleReportError = () => {
    const errorDetails = {
      timestamp: new Date().toISOString(),
      error: this.state.error?.message,
      stack: this.state.error?.stack,
      url: window.location.href,
      userAgent: navigator.userAgent
    };
    
    const emailBody = encodeURIComponent(
      `Hello MiniMax Agent,\n\nI encountered an error in the POS system:\n\nError: ${errorDetails.error}\nTime: ${errorDetails.timestamp}\nURL: ${errorDetails.url}\n\nPlease help me resolve this issue.\n\nThanks!`
    );
    
    window.open(`mailto:support@hoorone.com?subject=POS System Error Report&body=${emailBody}`);
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full border border-red-100">
            {/* Error Icon and Title */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mb-6">
                <AlertTriangle className="w-10 h-10 text-red-600" />
              </div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                Oops! Something went wrong
              </h1>
              <p className="text-gray-600 text-lg">
                The POS system encountered an unexpected error. Don't worry, we've captured the details for debugging.
              </p>
            </div>

            {/* Error Details */}
            {this.state.error && (
              <div className="bg-gray-50 rounded-xl p-6 mb-6 border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Error Details</h3>
                <div className="space-y-2 text-sm">
                  <p className="text-red-700 bg-red-50 p-3 rounded-lg">
                    <strong>Error Message:</strong> {this.state.error.message}
                  </p>
                  <details className="text-gray-600">
                    <summary className="cursor-pointer font-medium mb-2">Technical Details</summary>
                    <pre className="bg-gray-100 p-3 rounded-lg text-xs overflow-auto max-h-40">
                      {this.state.error.stack}
                    </pre>
                  </details>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <button
                onClick={this.handleRefresh}
                className="flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <RefreshCw className="w-5 h-5" />
                Refresh Page
              </button>
              
              <button
                onClick={this.handleGoHome}
                className="flex items-center justify-center gap-2 bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <Home className="w-5 h-5" />
                Try Again
              </button>
              
              <button
                onClick={this.handleReportError}
                className="flex items-center justify-center gap-2 bg-orange-600 text-white px-6 py-3 rounded-xl hover:bg-orange-700 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <Mail className="w-5 h-5" />
                Report Issue
              </button>
            </div>

            {/* Help Section */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <h4 className="text-lg font-semibold text-gray-800 mb-3">Need Help?</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-600">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h5 className="font-medium text-blue-800 mb-2">Quick Fixes</h5>
                  <ul className="space-y-1 text-blue-700">
                    <li>• Refresh the page (F5)</li>
                    <li>• Clear browser cache</li>
                    <li>• Check internet connection</li>
                    <li>• Restart browser</li>
                  </ul>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h5 className="font-medium text-green-800 mb-2">Contact Support</h5>
                  <ul className="space-y-1 text-green-700">
                    <li>• Email: support@hoorone.com</li>
                    <li>• Phone: +968 1234 5678</li>
                    <li>• Emergency: +968 9876 5432</li>
                    <li>• Available 24/7</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* System Status */}
            <div className="mt-6 text-center text-sm text-gray-500">
              <p>
                System Status: {navigator.onLine ? '🟢 Online' : '🔴 Offline'} | 
                Time: {new Date().toLocaleString()} | 
                Version: v2.0.0
              </p>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;