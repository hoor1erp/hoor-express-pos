import { useState } from 'react'
import { useProducts } from '@/hooks'
import { Search, Plus, Package, Filter } from 'lucide-react'
import { formatCurrency } from '@/utils'

interface ProductsPageProps {
  addToast?: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void;
}

export default function ProductsPage({ /* addToast */ }: ProductsPageProps) {
  const { products, categories, searchQuery, setSearchQuery, selectedCategory, setSelectedCategory } = useProducts()
  const [showFilters, setShowFilters] = useState(false)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Products</h1>
          <p className="text-neutral-600 mt-1">
            Manage your inventory and product catalog
          </p>
        </div>
        <button className="btn-primary">
          <Plus className="w-4 h-4 mr-2" />
          Add Product
        </button>
      </div>

      {/* Search and Filters */}
      <div className="card p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input
                type="text"
                placeholder="Search products by name, code, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input pl-10 pr-4"
              />
            </div>
          </div>

          {/* Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="btn-secondary"
          >
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </button>
        </div>

        {/* Category Filters */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-neutral-200">
            <h3 className="text-sm font-medium text-neutral-700 mb-3">Categories</h3>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`category-btn ${!selectedCategory ? 'category-btn-active' : 'category-btn-inactive'}`}
              >
                All Products
              </button>
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`category-btn ${selectedCategory === category.id ? 'category-btn-active' : 'category-btn-inactive'}`}
                >
                  {category.name}
                  <span className="ml-1 text-xs opacity-75">({category.productCount})</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Products Grid */}
      <div className="product-grid">
        {products.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <Package className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-neutral-900 mb-2">No products found</h3>
            <p className="text-neutral-600 mb-4">
              {searchQuery ? 'Try adjusting your search or filters' : 'Start by adding your first product'}
            </p>
            {!searchQuery && (
              <button className="btn-primary">
                <Plus className="w-4 h-4 mr-2" />
                Add First Product
              </button>
            )}
          </div>
        ) : (
          products.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <Package className="w-8 h-8 text-neutral-400" />
              </div>
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="text-sm text-neutral-600 mb-1">{product.code}</p>
                <p className="product-price">{formatCurrency(product.price)}</p>
                <div className="mt-2 space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-neutral-600">Stock:</span>
                    <span className={`font-medium ${product.stock < 10 ? 'text-warning' : 'text-success'}`}>
                      {product.stock} {product.unit}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-neutral-600">Category:</span>
                    <span className="font-medium text-neutral-900">
                      {categories.find(c => c.id === product.category)?.name || 'Unknown'}
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <button className="w-full btn-primary text-sm">
                  Edit Product
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button className="btn-secondary text-xs py-1">
                    Stock In
                  </button>
                  <button className="btn-ghost text-xs py-1">
                    View
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination */}
      {products.length > 0 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-neutral-600">
            Showing {products.length} of {products.length} products
          </p>
          <div className="flex space-x-2">
            <button className="btn-secondary text-sm">Previous</button>
            <button className="btn-primary text-sm">1</button>
            <button className="btn-secondary text-sm">2</button>
            <button className="btn-secondary text-sm">Next</button>
          </div>
        </div>
      )}
    </div>
  )
}