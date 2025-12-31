# 🧰 HOOR ONE Plugin SDK

<div align="center">

<img src="../../HOOR_ONE_BRAND_LOGO/h-one-logo.svg" alt="HOOR ONE Logo" width="200" height="85" />

[![Package](https://img.shields.io/badge/package-@hoorone%2Fplugin--sdk-blue.svg)](./package.json)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](../LICENSE)

Official SDK for building **plugins** for the **HOOR ONE POS Plugin Marketplace**.

</div>

---

## 🎯 Overview

This SDK provides the developer-facing building blocks (types, builders, helpers, examples) to create plugins that extend HOOR ONE POS **without breaking Architecture Law boundaries**.

Related (POS) references:

- POS Plugin Marketplace docs: [../README.md#-plugin-marketplace](../README.md#-plugin-marketplace)
- Marketplace store implementation: [../src/stores/pluginStore.ts](../src/stores/pluginStore.ts)

---

## ✨ What You Get

- **Plugin Builder API** for defining plugin metadata + components
- **Typed plugin model** (permissions, categories, business types)
- **Examples** you can copy and modify
- **Build/test scripts** for SDK development

---

## 🚀 Quick Start

### Option A: Use SDK inside this workspace (recommended)

If you are developing inside this monorepo/workspace, you already have the SDK in:

- [./](./)

From this SDK folder:

```bash
npm install
npm run build
```

This produces `dist/` (per [package.json](./package.json)).

### Option B: Install as an npm package

If you publish the SDK to npm (package name: `@hoorone/plugin-sdk`), a plugin project can install it via:

```bash
npm install @hoorone/plugin-sdk
```

---

## 🧩 Minimal Plugin Example

```typescript
import { PluginBuilder } from '@hoorone/plugin-sdk'

const plugin = new PluginBuilder()
  .setBasicInfo({
    name: 'My Plugin',
    version: '1.0.0',
    description: 'A custom plugin for HOOR ONE POS',
    author: 'Your Name',
    category: 'reports'
  })
  .addPage({
    name: 'CustomPage',
    path: '/plugins/my-plugin',
    title: 'My Plugin',
    description: 'Plugin page',
    layout: 'full'
  })
  .setPermissions(['read_products', 'read_sales'])
  .build()

export default plugin
```

For richer examples, see: [./examples/basic-plugins.ts](./examples/basic-plugins.ts)

---

## 📚 Documentation (In Repo)

- Getting started: [./docs/getting-started.md](./docs/getting-started.md)
- SDK development guide: [./docs/development-guide.md](./docs/development-guide.md)

Note: This README intentionally links only to documents that exist in this repo.

---

## 🧪 Development Scripts

All scripts below are defined in [./package.json](./package.json):

```bash
npm run build        # TypeScript build to dist/
npm run dev          # Watch mode
npm run test         # Jest tests
npm run lint         # ESLint
```

---

## 🏛️ Architecture Law Reminder

Plugins are extensions, not authorities:

- Plugins must not bypass ERP authority.
- Plugins must stay within their POS plugin domain.

Reference: [../../ARCHITECTURE_LAW_REFERENCE.md](../../ARCHITECTURE_LAW_REFERENCE.md)
