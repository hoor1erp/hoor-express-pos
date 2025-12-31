import { Settings, Palette, Shield, Database } from 'lucide-react'

interface SettingsPageProps {
  addToast?: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void;
}

export default function SettingsPage({ /* addToast */ }: SettingsPageProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Settings</h1>
          <p className="text-neutral-600 mt-1">Configure your POS system preferences</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="card p-6">
          <div className="flex items-center mb-4">
            <Settings className="w-6 h-6 text-neutral-600 mr-3" />
            <h3 className="text-lg font-semibold text-neutral-900">General Settings</h3>
          </div>
          <p className="text-sm text-neutral-600 mb-4">
            Business information, currency, and basic configuration
          </p>
          <button className="btn-primary w-full">Configure</button>
        </div>

        <div className="card p-6">
          <div className="flex items-center mb-4">
            <Palette className="w-6 h-6 text-neutral-600 mr-3" />
            <h3 className="text-lg font-semibold text-neutral-900">Appearance</h3>
          </div>
          <p className="text-sm text-neutral-600 mb-4">
            Theme, colors, and user interface customization
          </p>
          <button className="btn-primary w-full">Customize</button>
        </div>

        <div className="card p-6">
          <div className="flex items-center mb-4">
            <Shield className="w-6 h-6 text-neutral-600 mr-3" />
            <h3 className="text-lg font-semibold text-neutral-900">Security</h3>
          </div>
          <p className="text-sm text-neutral-600 mb-4">
            User permissions, roles, and access control
          </p>
          <button className="btn-primary w-full">Manage</button>
        </div>

        <div className="card p-6">
          <div className="flex items-center mb-4">
            <Database className="w-6 h-6 text-neutral-600 mr-3" />
            <h3 className="text-lg font-semibold text-neutral-900">Data Management</h3>
          </div>
          <p className="text-sm text-neutral-600 mb-4">
            Backup, restore, and data export options
          </p>
          <button className="btn-primary w-full">Manage Data</button>
        </div>

        <div className="card p-6">
          <div className="flex items-center mb-4">
            <Settings className="w-6 h-6 text-neutral-600 mr-3" />
            <h3 className="text-lg font-semibold text-neutral-900">POS Hardware</h3>
          </div>
          <p className="text-sm text-neutral-600 mb-4">
            Receipt printers, cash drawers, and barcode scanners
          </p>
          <button className="btn-primary w-full">Configure</button>
        </div>

        <div className="card p-6">
          <div className="flex items-center mb-4">
            <Settings className="w-6 h-6 text-neutral-600 mr-3" />
            <h3 className="text-lg font-semibold text-neutral-900">Integrations</h3>
          </div>
          <p className="text-sm text-neutral-600 mb-4">
            Connect with ERP, accounting, and e-commerce systems
          </p>
          <button className="btn-primary w-full">Setup</button>
        </div>
      </div>
    </div>
  )
}