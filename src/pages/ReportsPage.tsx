import { BarChart3, TrendingUp, Download, Calendar } from 'lucide-react'

interface ReportsPageProps {
  addToast?: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void;
}

export default function ReportsPage({ /* addToast */ }: ReportsPageProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Reports & Analytics</h1>
          <p className="text-neutral-600 mt-1">Business insights and performance metrics</p>
        </div>
        <button className="btn-secondary">
          <Download className="w-4 h-4 mr-2" />
          Export Report
        </button>
      </div>

      <div className="card p-8">
        <div className="text-center">
          <BarChart3 className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-neutral-900 mb-2">Advanced Reporting Suite</h3>
          <p className="text-neutral-600 mb-4">
            Comprehensive reporting and analytics features are coming soon. Generate detailed reports 
            on sales, inventory, customer behavior, and business performance.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="p-4 bg-blue-50 rounded-button">
              <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <h4 className="font-medium text-blue-900">Sales Analytics</h4>
              <p className="text-sm text-blue-700">Daily, weekly, monthly sales trends and performance</p>
            </div>
            <div className="p-4 bg-green-50 rounded-button">
              <BarChart3 className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <h4 className="font-medium text-green-900">Inventory Reports</h4>
              <p className="text-sm text-green-700">Stock levels, low stock alerts, and movement reports</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-button">
              <Calendar className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <h4 className="font-medium text-purple-900">Custom Date Ranges</h4>
              <p className="text-sm text-purple-700">Generate reports for any time period</p>
            </div>
            <div className="p-4 bg-yellow-50 rounded-button">
              <Download className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
              <h4 className="font-medium text-yellow-900">Export Options</h4>
              <p className="text-sm text-yellow-700">Export reports as PDF, Excel, or CSV files</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}