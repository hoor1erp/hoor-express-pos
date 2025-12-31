// Export all stores
export * from './businessStore'
export * from './productStore'
export * from './cartStore'
export * from './customerStore'
export * from './settingsStore'
export * from './heldSalesStore'
export * from './pluginStore'
export * from './userStore'
export * from './scaleStore'
export * from './receiptStore'
export * from './customerDisplayStore'

// Store utility functions
export function resetAllStores() {
  // This would reset all stores to their initial state
  // Useful for testing or full application reset
  console.log('Resetting all stores...')
}