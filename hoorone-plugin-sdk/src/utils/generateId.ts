import { v4 as uuidv4 } from 'uuid';

/**
 * Generate a unique plugin ID based on the plugin name
 */
export function generatePluginId(name: string): string {
  // Create a slug from the plugin name
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single
    .trim()
    .substring(0, 30); // Limit length
  
  // Add a unique suffix
  const uniqueSuffix = uuidv4().substring(0, 8);
  
  return `${slug}-${uniqueSuffix}`;
}

/**
 * Generate a component ID based on plugin ID and component name
 */
export function generateComponentId(pluginId: string, componentName: string): string {
  const componentSlug = componentName
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .substring(0, 20);
  
  return `${pluginId}-${componentSlug}`;
}

/**
 * Generate a hook ID based on plugin ID and hook name
 */
export function generateHookId(pluginId: string, hookName: string): string {
  const hookSlug = hookName
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .substring(0, 20);
  
  return `${pluginId}-hook-${hookSlug}`;
}

/**
 * Generate a permission string for a plugin
 */
export function generatePermission(pluginId: string, permission: string): string {
  return `${pluginId}:${permission}`;
}

/**
 * Check if a generated ID is unique
 */
export function isUniqueId(id: string, existingIds: string[]): boolean {
  return !existingIds.includes(id);
}

/**
 * Generate a unique ID by appending a number if needed
 */
export function generateUniqueId(baseId: string, existingIds: string[]): string {
  let uniqueId = baseId;
  let counter = 1;
  
  while (existingIds.includes(uniqueId)) {
    uniqueId = `${baseId}-${counter}`;
    counter++;
  }
  
  return uniqueId;
}