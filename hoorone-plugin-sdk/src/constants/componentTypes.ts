export const COMPONENT_TYPES = {
  widget: 'widget',
  page: 'page',
  sidebar: 'sidebar',
  toolbar: 'toolbar',
  api: 'api',
  hook: 'hook',
  modal: 'modal',
  form: 'form',
  chart: 'chart',
  report: 'report',
  dashboard: 'dashboard'
} as const;

export const COMPONENT_TYPE_LABELS = {
  widget: 'Widget',
  page: 'Page',
  sidebar: 'Sidebar',
  toolbar: 'Toolbar',
  api: 'API Endpoint',
  hook: 'Hook',
  modal: 'Modal',
  form: 'Form',
  chart: 'Chart',
  report: 'Report',
  dashboard: 'Dashboard'
} as const;

export const COMPONENT_TYPE_DESCRIPTIONS = {
  widget: 'Small, reusable UI component for dashboards',
  page: 'Full page or route component',
  sidebar: 'Sidebar navigation or panel',
  toolbar: 'Top or bottom toolbar component',
  api: 'REST API endpoint',
  hook: 'Event hook or lifecycle callback',
  modal: 'Popup modal or dialog',
  form: 'Data input form',
  chart: 'Data visualization chart',
  report: 'Report generator or template',
  dashboard: 'Complete dashboard with multiple widgets'
} as const;