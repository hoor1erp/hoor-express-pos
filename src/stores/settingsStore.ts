import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SettingsState {
  // Receipt Settings
  previewBeforePrint: boolean;
  autoPrint: boolean;
  printBarcode: boolean;
  receiptFooter: string;
  
  // Display Settings
  autoOpenCustomerDisplay: boolean;
  customerDisplayWelcome: boolean;
  
  // System Settings
  defaultVATRate: number;
  currency: string;
  language: string;
  
  // Actions
  setPreviewBeforePrint: (value: boolean) => void;
  setAutoPrint: (value: boolean) => void;
  setPrintBarcode: (value: boolean) => void;
  setReceiptFooter: (value: string) => void;
  setAutoOpenCustomerDisplay: (value: boolean) => void;
  setCustomerDisplayWelcome: (value: boolean) => void;
  setDefaultVATRate: (value: number) => void;
  setCurrency: (value: string) => void;
  setLanguage: (value: string) => void;
  resetSettings: () => void;
}

const defaultSettings = {
  previewBeforePrint: true,
  autoPrint: false,
  printBarcode: true,
  receiptFooter: 'Thank you for your business!',
  autoOpenCustomerDisplay: false,
  customerDisplayWelcome: true,
  defaultVATRate: 0,
  currency: 'OMR',
  language: 'en'
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...defaultSettings,

      setPreviewBeforePrint: (value) => set({ previewBeforePrint: value }),
      setAutoPrint: (value) => set({ autoPrint: value }),
      setPrintBarcode: (value) => set({ printBarcode: value }),
      setReceiptFooter: (value) => set({ receiptFooter: value }),
      setAutoOpenCustomerDisplay: (value) => set({ autoOpenCustomerDisplay: value }),
      setCustomerDisplayWelcome: (value) => set({ customerDisplayWelcome: value }),
      setDefaultVATRate: (value) => set({ defaultVATRate: value }),
      setCurrency: (value) => set({ currency: value }),
      setLanguage: (value) => set({ language: value }),
      resetSettings: () => set(defaultSettings)
    }),
    {
      name: 'settings-store'
    }
  )
);
