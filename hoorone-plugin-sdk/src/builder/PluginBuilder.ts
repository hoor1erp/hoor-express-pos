import { v4 as uuidv4 } from 'uuid';
import { Plugin, PluginConfig, Component, ComponentConfig, Permission, PluginCategory, BusinessType, HookDefinition } from '../types/Plugin';
import { ComponentType } from '../types/Component';
import { generatePluginId } from '../utils/generateId';
import { validatePluginConfig } from '../utils/validatePluginConfig';

export class PluginBuilder {
  private config: Partial<PluginConfig> = {};
  private components: Component[] = [];
  private hooks: HookDefinition[] = [];

  constructor() {
    this.config.version = '1.0.0';
  }

  /**
   * Set basic plugin information
   */
  setBasicInfo(info: {
    name: string;
    version?: string;
    description: string;
    author: string;
    category: PluginCategory;
  }): PluginBuilder {
    this.config.name = info.name;
    this.config.version = info.version || '1.0.0';
    this.config.description = info.description;
    this.config.author = info.author;
    this.config.category = info.category;
    return this;
  }

  /**
   * Add a component to the plugin
   */
  addComponent(component: {
    type: ComponentType;
    name: string;
    path: string;
    props?: Record<string, any>;
    configuration?: ComponentConfig;
    permissions?: Permission[];
  }): PluginBuilder {
    const newComponent: Component = {
      type: component.type,
      name: component.name,
      path: component.path,
      props: component.props,
      configuration: component.configuration,
      permissions: component.permissions
    };

    this.components.push(newComponent);
    return this;
  }

  /**
   * Add a widget component
   */
  addWidget(config: {
    name: string;
    path: string;
    title: string;
    description?: string;
    size?: 'small' | 'medium' | 'large';
    refreshInterval?: number;
    props?: Record<string, any>;
  }): PluginBuilder {
    return this.addComponent({
      type: 'widget',
      name: config.name,
      path: config.path,
      configuration: {
        title: config.title,
        description: config.description,
        size: config.size,
        type: 'widget'
      },
      props: {
        ...config.props,
        refreshInterval: config.refreshInterval
      }
    });
  }

  /**
   * Add a page component
   */
  addPage(config: {
    name: string;
    path: string;
    title: string;
    description?: string;
    exactMatch?: boolean;
    layout?: 'default' | 'full' | 'minimal';
    props?: Record<string, any>;
  }): PluginBuilder {
    return this.addComponent({
      type: 'page',
      name: config.name,
      path: config.path,
      configuration: {
        title: config.title,
        description: config.description,
        type: 'page',
        route: config.path,
        exactMatch: config.exactMatch,
        layout: config.layout
      },
      props: config.props
    });
  }

  /**
   * Add a sidebar component
   */
  addSidebar(config: {
    name: string;
    path: string;
    title: string;
    position: 'left' | 'right';
    collapsible?: boolean;
    defaultCollapsed?: boolean;
    width?: number;
    props?: Record<string, any>;
  }): PluginBuilder {
    return this.addComponent({
      type: 'sidebar',
      name: config.name,
      path: config.path,
      configuration: {
        title: config.title,
        type: 'sidebar',
        position: {
          x: config.position === 'left' ? 0 : 1
        },
        collapsible: config.collapsible,
        defaultCollapsed: config.defaultCollapsed
      },
      props: {
        ...config.props,
        position: config.position,
        width: config.width
      }
    });
  }

  /**
   * Add an API component
   */
  addAPI(config: {
    name: string;
    path: string;
    method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
    endpoint: string;
    authentication?: 'none' | 'token' | 'oauth' | 'api-key';
    rateLimit?: { requests: number; window: number };
    caching?: { enabled: boolean; ttl: number };
    props?: Record<string, any>;
  }): PluginBuilder {
    return this.addComponent({
      type: 'api',
      name: config.name,
      path: config.path,
      configuration: {
        title: config.name,
        type: 'api',
        method: config.method,
        endpoint: config.endpoint,
        authentication: config.authentication,
        rateLimit: config.rateLimit,
        caching: config.caching
      },
      props: config.props
    });
  }

  /**
   * Add a form component
   */
  addForm(config: {
    name: string;
    path: string;
    title: string;
    fields: Array<{
      name: string;
      type: 'text' | 'number' | 'email' | 'password' | 'select' | 'checkbox' | 'radio' | 'textarea' | 'date' | 'time';
      label: string;
      placeholder?: string;
      required?: boolean;
      options?: Array<{ value: any; label: string; }>;
    }>;
    submitAction?: string;
    props?: Record<string, any>;
  }): PluginBuilder {
    return this.addComponent({
      type: 'form',
      name: config.name,
      path: config.path,
      configuration: {
        title: config.title,
        type: 'form',
        fields: config.fields,
        submitAction: config.submitAction
      },
      props: config.props
    });
  }

  /**
   * Set required permissions
   */
  setPermissions(permissions: Permission[]): PluginBuilder {
    this.config.permissions = permissions;
    return this;
  }

  /**
   * Add a permission
   */
  addPermission(permission: Permission): PluginBuilder {
    if (!this.config.permissions) {
      this.config.permissions = [];
    }
    this.config.permissions.push(permission);
    return this;
  }

  /**
   * Set supported business types
   */
  setBusinessTypes(businessTypes: BusinessType[]): PluginBuilder {
    this.config.businessTypes = businessTypes;
    return this;
  }

  /**
   * Add metadata
   */
  setMetadata(metadata: Partial<PluginConfig['metadata']>): PluginBuilder {
    this.config.metadata = metadata;
    return this;
  }

  /**
   * Add a hook
   */
  addHook(hook: HookDefinition): PluginBuilder {
    this.hooks.push(hook);
    return this;
  }

  /**
   * Build the plugin configuration
   */
  build(): Plugin {
    // Validate configuration
    const validation = validatePluginConfig(this.config);
    if (!validation.isValid) {
      throw new Error(`Invalid plugin configuration: ${validation.errors.join(', ')}`);
    }

    // Generate plugin ID if not provided
    const pluginId = generatePluginId(this.config.name || '');

    // Build the plugin object
    const plugin: Plugin = {
      id: pluginId,
      name: this.config.name!,
      version: this.config.version!,
      description: this.config.description!,
      author: this.config.author!,
      category: this.config.category!,
      permissions: this.config.permissions || [],
      businessTypes: this.config.businessTypes || ['retail'],
      components: this.components,
      hooks: this.hooks,
      isActive: false,
      isInstalled: false,
      metadata: {
        ...this.config.metadata,
        keywords: this.config.metadata?.keywords || [],
        screenshots: this.config.metadata?.screenshots || []
      },
      createdAt: new Date(),
      updatedAt: new Date()
    };

    return plugin;
  }

  /**
   * Export plugin configuration as JSON
   */
  exportConfig(): string {
    const plugin = this.build();
    return JSON.stringify({
      name: plugin.name,
      version: plugin.version,
      description: plugin.description,
      author: plugin.author,
      category: plugin.category,
      permissions: plugin.permissions,
      businessTypes: plugin.businessTypes,
      components: plugin.components,
      metadata: plugin.metadata,
      hooks: plugin.hooks
    }, null, 2);
  }
}