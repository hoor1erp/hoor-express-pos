import { Users, UserPlus, Phone, MapPin } from 'lucide-react'

interface CustomersPageProps {
  addToast?: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void;
}

export default function CustomersPage({ /* addToast */ }: CustomersPageProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Customers</h1>
          <p className="text-neutral-600 mt-1">Manage your customer relationships</p>
        </div>
        <button className="btn-primary">
          <UserPlus className="w-4 h-4 mr-2" />
          Add Customer
        </button>
      </div>

      <div className="card p-8">
        <div className="text-center">
          <Users className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-neutral-900 mb-2">Customer Management</h3>
          <p className="text-neutral-600 mb-4">
            Customer management features will be available soon. This will include customer profiles, 
            purchase history, loyalty programs, and credit management.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="p-4 bg-blue-50 rounded-button">
              <Phone className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <h4 className="font-medium text-blue-900">Contact Management</h4>
              <p className="text-sm text-blue-700">Store customer phone numbers and email addresses</p>
            </div>
            <div className="p-4 bg-green-50 rounded-button">
              <UserPlus className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <h4 className="font-medium text-green-900">Purchase History</h4>
              <p className="text-sm text-green-700">Track customer buying patterns and preferences</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-button">
              <MapPin className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <h4 className="font-medium text-purple-900">Loyalty Programs</h4>
              <p className="text-sm text-purple-700">Reward loyal customers with points and discounts</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}