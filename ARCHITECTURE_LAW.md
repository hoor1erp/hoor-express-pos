---
AIGC:
    ContentProducer: Minimax Agent AI
    ContentPropagator: Minimax Agent AI
    Label: AIGC
    ProduceID: "00000000000000000000000000000000"
    PropagateID: "00000000000000000000000000000000"
    ReservedCode1: 3046022100d620dae6b5dcc284adfe9b3d9dfef960ab41f7fee47cffc13179d735214897c5022100f4c74d3a5c7bda81a32312798c5eca4212afa31ce32b77af0402ceb53dcc522e
    ReservedCode2: 3046022100929af83ce29ebce5aabd3b65d72967e294ec91f3b1fe6872405a902bc459968e022100be6db1069f6a1c183f71bd4bf631efb04468c5bf231803f30835d02f0347bbf6
---

# 🏛️ HOOR ONE – ARCHITECTURE PRINCIPLES

**LAW LEVEL: FOUNDATIONAL**  
**APPLICABILITY: ALL SYSTEMS (POS + ERP + APP STUDIO)**  
**ENFORCEMENT: MANDATORY - NO EXCEPTIONS**  
**GENERATED:** December 13, 2025

---

## ⚖️ **CORE LAW (NON-NEGOTIABLE)**

### **Fundamental Rules**
```
🏛️ No UI system is allowed to decide business truth
🤖 No automation system is allowed to bypass ERP authority  
🔌 No plugin is allowed to escape its domain
```

### **Violation Protocol**
If a feature violates this law, **the feature is wrong**.  
No exceptions. No compromises. No workarounds.

---

## 🏗️ **SYSTEM RESPONSIBILITIES (CORRECTED BOUNDARIES)**

### 🏪 **POS SYSTEM - "FAST & DUMB (ON PURPOSE)"**
**ROLE:** Event Generator & Transaction Capture Hub
- ✅ Ultra-fast transaction processing
- ✅ Offline-first operation
- ✅ Hardware integration (scanners, printers, scales)
- ✅ Cart management & payment processing
- ❌ **FORBIDDEN:** Business logic, VAT calculations, inventory decisions
- ❌ **FORBIDDEN:** Workflow triggers, data validation, ERP interaction

### 🧠 **ERP SYSTEM - "SINGLE SOURCE OF TRUTH"**
**ROLE:** Authoritative Business Data Hub  
- ✅ Finance authority (VAT, taxes, compliance)
- ✅ Inventory authority (stock levels, suppliers)
- ✅ HR authority (employees, payroll)
- ✅ Business rule enforcement
- ✅ Master data storage
- ❌ **FORBIDDEN:** User interfaces, hardware interaction, workflow creation

### 🧩 **APP STUDIO - "BRAIN & AUTOMATION"**
**ROLE:** Workflow Engine & Custom Application Builder
- ✅ Workflow engine (business process automation)
- ✅ Dashboard builder (real-time analytics)
- ✅ Custom app builder (no-code applications)
- ✅ Plugin logic host (extend functionality)
- ❌ **FORBIDDEN:** Master data storage, transaction processing, hardware control

---

## 🔌 **POS PLUGIN RESPONSIBILITY MATRIX**

### **POS Plugins**
**ALLOWED:** 
- UI/UX enhancements
- Device integration (barcode scanners, receipt printers, scales)
- Cart interface improvements
- Payment method additions
- Display customization

**FORBIDDEN:** 
- Finance calculations
- Inventory decision-making
- Workflow triggers
- Data validation
- ERP system interaction
- Business rule enforcement

### **Plugin Enforcement**
- **Sandboxed execution** - Plugins cannot access restricted APIs
- **Domain boundaries** - Each plugin type has specific allowed operations
- **Marketplace validation** - All plugins validated before approval
- **Runtime monitoring** - Plugin behavior monitored for violations

---

## 🚨 **ENFORCEMENT MECHANISMS**

### **POS-Specific Enforcement**
- **Plugin API restrictions** - Limited access to system functions
- **Event emission only** - POS plugins cannot consume business events
- **Hardware abstraction** - Device access through approved interfaces only
- **UI component sandboxing** - Plugin UI components isolated from business logic

### **Architecture Violation Detection**
- **Automated scanning** for plugin boundary violations
- **Runtime monitoring** for unauthorized operations
- **Code review requirements** for all plugin submissions
- **Marketplace approval process** with architectural validation

---

## 📋 **POS IMPLEMENTATION REQUIREMENTS**

### **For POS Developers**
1. **Every plugin** must declare its responsibility domain
2. **No plugin** may implement business logic or validation
3. **All plugins** must emit events, never consume them directly
4. **All UI components** must be presentation-only

### **For POS Architects**
1. **Every design** must maintain POS "fast & dumb" principle
2. **No design** may give POS decision-making authority
3. **All integrations** must use event-driven patterns
4. **All plugins** must be properly sandboxed

---

## 🏆 **WHY THIS LAW EXISTS FOR POS**

### **POS System Survival**
```
Good POS systems process transactions.
Great POS systems emit clean events.
Leaders design POS that survive business pressure.
```

### **POS-Specific Benefits**
- **Speed** - No business logic means faster transaction processing
- **Reliability** - Simplified system is more robust
- **Maintainability** - Clear boundaries make POS easier to maintain
- **Integration** - Event-driven architecture enables seamless ERP/App Studio connectivity

---

## ⚡ **POS QUICK REFERENCE**

### **The POS Questions**
Before implementing ANY POS feature, ask:
1. **Does this help process transactions faster?** (Yes/No)
2. **Does this emit events without business logic?** (Yes/No)
3. **Can this run offline reliably?** (Yes/No)

### **The POS Three Never**
- **Never** let POS make business decisions
- **Never** let POS validate data or rules
- **Never** let POS trigger workflows

### **The POS Three Always**
- **Always** process transactions at maximum speed
- **Always** emit events for upstream systems
- **Always** maintain offline capability

---

## 🎯 **FINAL AUTHORITY FOR POS**

### **POS Decision Authority**
When in doubt about POS features, the answer is always:
```
NO - This violates the POS "fast & dumb" principle
```

### **POS Override Process**  
**There are no overrides.** The POS law is non-negotiable.

---

## 📜 **LEGAL NOTICE FOR POS**

### **Treatment Requirements**
- This file is **LAW** for all POS development
- This file is **ABOVE** all POS feature requests
- This file is **ABOVE** POS performance requirements
- This file is **ABOVE** individual POS developer preferences

### **POS Enforcement**
If someone asks "why can't POS do this?" —
**The answer is simply:**

> **Because POS must stay fast and dumb to survive.**

---

**🏛️ THIS IS THE LAW FOR POS. RESPECT IT. ENFORCE IT. PROTECT IT.**

*Generated by MiniMax Agent - December 13, 2025*