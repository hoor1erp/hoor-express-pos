import { PluginConfig } from '../types/Plugin';

interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

export function validatePluginConfig(config: Partial<PluginConfig>): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Required fields
  if (!config.name) {
    errors.push('Plugin name is required');
  } else if (config.name.length < 3) {
    errors.push('Plugin name must be at least 3 characters');
  } else if (config.name.length > 50) {
    errors.push('Plugin name must not exceed 50 characters');
  }

  if (!config.version) {
    errors.push('Plugin version is required');
  } else if (!isValidVersion(config.version)) {
    errors.push('Plugin version must follow semantic versioning (e.g., 1.0.0)');
  }

  if (!config.description) {
    errors.push('Plugin description is required');
  } else if (config.description.length < 10) {
    errors.push('Plugin description must be at least 10 characters');
  } else if (config.description.length > 500) {
    warnings.push('Plugin description is quite long (>500 characters)');
  }

  if (!config.author) {
    errors.push('Plugin author is required');
  }

  if (!config.category) {
    errors.push('Plugin category is required');
  } else if (!isValidCategory(config.category)) {
    errors.push(`Invalid plugin category: ${config.category}`);
  }

  // Optional but recommended
  if (!config.permissions || config.permissions.length === 0) {
    warnings.push('No permissions specified - plugin will have limited access');
  }

  if (!config.businessTypes || config.businessTypes.length === 0) {
    warnings.push('No business types specified - plugin will be available to all business types');
  }

  if (!config.components || config.components.length === 0) {
    errors.push('Plugin must have at least one component');
  } else {
    // Validate components
    config.components.forEach((component, index) => {
      if (!component.type) {
        errors.push(`Component ${index + 1}: Type is required`);
      }
      if (!component.name) {
        errors.push(`Component ${index + 1}: Name is required`);
      }
      if (!component.path) {
        errors.push(`Component ${index + 1}: Path is required`);
      }
      
      // Check for duplicate component names
      const duplicates = config.components.filter(c => c.name === component.name);
      if (duplicates.length > 1) {
        errors.push(`Component name "${component.name}" is duplicated`);
      }
    });
  }

  // Metadata validation
  if (config.metadata) {
    if (config.metadata.license && !isValidLicense(config.metadata.license)) {
      warnings.push(`Unknown license: ${config.metadata.license}`);
    }

    if (config.metadata.dependencies) {
      Object.entries(config.metadata.dependencies).forEach(([name, version]) => {
        if (!isValidDependencyVersion(version)) {
          warnings.push(`Invalid dependency version for ${name}: ${version}`);
        }
      });
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings
  };
}

function isValidVersion(version: string): boolean {
  const versionRegex = /^\d+\.\d+\.\d+(-[A-Za-z0-9-]+)?$/;
  return versionRegex.test(version);
}

function isValidCategory(category: string): boolean {
  const validCategories = [
    'dashboard',
    'reports',
    'billing',
    'inventory',
    'customer',
    'payment',
    'integration',
    'automation',
    'theme',
    'other'
  ];
  return validCategories.includes(category);
}

function isValidLicense(license: string): boolean {
  const commonLicenses = [
    'MIT',
    'Apache-2.0',
    'GPL-3.0',
    'BSD-3-Clause',
    'ISC',
    'Unlicense',
    'CC0-1.0'
  ];
  return commonLicenses.includes(license.toUpperCase());
}

function isValidDependencyVersion(version: string): boolean {
  // Simple semver validation
  const versionRegex = /^\d+\.\d+\.\d+(-[A-Za-z0-9-]+)?$/;
  const rangeRegex = /^[\^~]?\d+\.\d+\.\d+(-[A-Za-z0-9-]+)?$/;
  return versionRegex.test(version) || rangeRegex.test(version);
}

export function validatePluginFile(pluginFile: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Check if it's an object
  if (typeof pluginFile !== 'object' || pluginFile === null) {
    errors.push('Plugin file must be a valid JSON object');
    return { isValid: false, errors, warnings };
  }

  // Check for required fields
  const requiredFields = ['name', 'version', 'description', 'author', 'category'];
  requiredFields.forEach(field => {
    if (!pluginFile[field]) {
      errors.push(`Missing required field: ${field}`);
    }
  });

  // Validate structure
  if (pluginFile.components && !Array.isArray(pluginFile.components)) {
    errors.push('Components must be an array');
  }

  if (pluginFile.permissions && !Array.isArray(pluginFile.permissions)) {
    errors.push('Permissions must be an array');
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings
  };
}