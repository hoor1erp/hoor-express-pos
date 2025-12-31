import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CustomerDisplay, CustomerDisplayMessage, CustomerDisplayItem, DisplaySettings } from '../types';

interface CustomerDisplayStore {
  // Display State
  displays: CustomerDisplay[];
  activeDisplay: string | null;
  displaySettings: DisplaySettings;
  
  // Current Message
  currentMessage: CustomerDisplayMessage | null;
  isDisplayOpen: boolean;
  
  // Actions
  addDisplay: (display: CustomerDisplay) => void;
  updateDisplay: (displayId: string, updates: Partial<CustomerDisplay>) => void;
  removeDisplay: (displayId: string) => void;
  setActiveDisplay: (displayId: string) => void;
  
  // Message Management
  showCart: (items: CustomerDisplayItem[], subtotal: number, tax: number, total: number) => void;
  showPayment: (amount: number, method: string) => void;
  showWaiting: (message?: string) => void;
  showMessage: (content: string, title?: string) => void;
  showPromotion: (content: string) => void;
  
  // Display Control
  openDisplay: () => void;
  closeDisplay: () => void;
  clearMessage: () => void;
  
  // Settings
  updateSettings: (settings: Partial<DisplaySettings>) => void;
  
  // Utility
  formatCurrency: (amount: number) => string;
  openExternalDisplay: () => void;
}

export const useCustomerDisplayStore = create<CustomerDisplayStore>()(
  persist(
    (set, get) => ({
      // Initial State
      displays: [
        {
          id: 'primary-display',
          name: 'Main Customer Display',
          screen: 'primary',
          resolution: { width: 1920, height: 1080 },
          isActive: true,
          showPrices: true,
          showTax: true,
          showLogo: true,
          theme: 'light'
        },
        {
          id: 'secondary-display',
          name: 'Secondary Display',
          screen: 'secondary',
          resolution: { width: 1366, height: 768 },
          isActive: false,
          showPrices: true,
          showTax: true,
          showLogo: false,
          theme: 'light'
        }
      ],
      activeDisplay: 'primary-display',
      displaySettings: {
        autoOpen: true,
        fullscreen: true,
        showLogo: true,
        showBusinessInfo: true,
        showTotalBreakdown: true,
        showTax: true,
        enablePromotions: false,
        promotionText: 'Special Offer: Buy 2 Get 1 Free!',
        customCSS: ''
      },
      currentMessage: null,
      isDisplayOpen: false,

      // Display Management
      addDisplay: (display) =>
        set((state) => ({
          displays: [...state.displays, display]
        })),

      updateDisplay: (displayId, updates) =>
        set((state) => ({
          displays: state.displays.map(display =>
            display.id === displayId ? { ...display, ...updates } : display
          )
        })),

      removeDisplay: (displayId) =>
        set((state) => ({
          displays: state.displays.filter(display => display.id !== displayId),
          activeDisplay: state.activeDisplay === displayId ? null : state.activeDisplay
        })),

      setActiveDisplay: (displayId) =>
        set({ activeDisplay: displayId }),

      // Message Types
      showCart: (items, subtotal, tax, total) => {
        const message: CustomerDisplayMessage = {
          type: 'cart',
          title: 'Current Order',
          content: `You have ${items.length} item(s) in your cart`,
          items,
          subtotal,
          tax,
          total,
          timestamp: new Date()
        };
        set({ currentMessage: message });
      },

      showPayment: (amount, method) => {
        const message: CustomerDisplayMessage = {
          type: 'payment',
          title: 'Payment',
          content: `Please pay ${get().formatCurrency(amount)}`,
          total: amount,
          paymentMethod: method,
          timestamp: new Date()
        };
        set({ currentMessage: message });
      },

      showWaiting: (message = 'Please wait...') => {
        const displayMessage: CustomerDisplayMessage = {
          type: 'waiting',
          title: 'Processing',
          content: message,
          timestamp: new Date()
        };
        set({ currentMessage: displayMessage });
      },

      showMessage: (content, title) => {
        const message: CustomerDisplayMessage = {
          type: 'message',
          title,
          content,
          timestamp: new Date()
        };
        set({ currentMessage: message });
      },

      showPromotion: (content) => {
        const message: CustomerDisplayMessage = {
          type: 'promotion',
          title: 'Special Offer',
          content,
          timestamp: new Date()
        };
        set({ currentMessage: message });
      },

      // Display Control
      openDisplay: () => {
        const settings = get().displaySettings;
        set({ isDisplayOpen: true });
        
        if (settings.autoOpen) {
          get().openExternalDisplay();
        }
      },

      closeDisplay: () =>
        set({ isDisplayOpen: false }),

      clearMessage: () =>
        set({ currentMessage: null }),

      // Settings
      updateSettings: (settings) =>
        set((state) => ({
          displaySettings: { ...state.displaySettings, ...settings }
        })),

      // Utility
      formatCurrency: (amount) => {
        return new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD'
        }).format(amount);
      },

      openExternalDisplay: () => {
        // Open customer display in new window/tab
        const displayUrl = `${window.location.origin}/customer-display`;
        const windowFeatures = get().displaySettings.fullscreen
          ? 'fullscreen=yes,resizable=yes,scrollbars=no'
          : 'width=1024,height=768,resizable=yes';
          
        window.open(displayUrl, 'CustomerDisplay', windowFeatures);
      }
    }),
    {
      name: 'customer-display-store',
      partialize: (state) => ({
        displays: state.displays,
        activeDisplay: state.activeDisplay,
        displaySettings: state.displaySettings
      })
    }
  )
);