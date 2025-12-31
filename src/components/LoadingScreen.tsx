import BrandLogo from '@/components/BrandLogo'

export default function LoadingScreen() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-600 via-secondary-700 to-secondary-800 flex items-center justify-center">
      <div className="text-center">
        {/* Animated Logo */}
        <div className="mb-8 animate-pulse">
          <div className="inline-block p-6 bg-white rounded-3xl shadow-2xl">
            <BrandLogo size="xl" variant="icon" />
          </div>
        </div>
        
        {/* Brand Name */}
        <h1 className="text-4xl font-bold text-white mb-3">HOOR ONE</h1>
        <p className="text-xl text-white/90 font-semibold mb-8">POS Platform</p>
        
        {/* Loading Spinner */}
        <div className="flex items-center justify-center mb-6">
          <div className="relative w-16 h-16">
            {/* Outer Ring */}
            <div className="absolute inset-0 border-4 border-white/20 rounded-full"></div>
            {/* Spinning Ring */}
            <div className="absolute inset-0 border-4 border-primary-500 rounded-full border-t-transparent animate-spin"></div>
          </div>
        </div>
        
        {/* Loading Text */}
        <p className="text-sm text-white/80 font-medium">
          Loading your platform...
        </p>
      </div>
    </div>
  )
}