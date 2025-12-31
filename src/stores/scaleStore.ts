import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { WeighingScale, ScaleProduct, ScaleReading, ScaleSettings } from '../types';

interface ScaleStore {
  // Scale State
  scales: WeighingScale[];
  activeScale: string | null;
  scaleSettings: ScaleSettings;
  
  // Current Reading
  currentReading: ScaleReading | null;
  selectedProduct: ScaleProduct | null;
  manualWeight: number;
  isConnected: boolean;
  
  // Weight-based products
  weightProducts: ScaleProduct[];
  
  // Actions
  addScale: (scale: WeighingScale) => void;
  updateScale: (scaleId: string, updates: Partial<WeighingScale>) => void;
  removeScale: (scaleId: string) => void;
  setActiveScale: (scaleId: string) => void;
  
  // Scale Operations
  connectScale: (scaleId: string) => Promise<boolean>;
  disconnectScale: (scaleId: string) => void;
  updateWeight: (weight: number, isStable: boolean) => void;
  tare: () => void;
  setManualWeight: (weight: number) => void;
  
  // Product Selection
  selectProduct: (product: ScaleProduct) => void;
  clearSelection: () => void;
  
  // Settings
  updateSettings: (settings: Partial<ScaleSettings>) => void;
  loadWeightProducts: () => void;
  
  // Derived values
  getCurrentWeight: () => number;
  getCalculatedPrice: () => number;
  isScaleReady: () => boolean;
}

export const useScaleStore = create<ScaleStore>()(
  persist(
    (set, get) => ({
      // Initial State
      scales: [
        {
          id: 'toledo-001',
          name: 'Toledo Precision Scale',
          model: 'toledo',
          baudRate: 9600,
          dataBits: 8,
          parity: 'none',
          stopBits: 1,
          isConnected: false,
          isActive: true,
          autoTare: true,
          soundAlert: true,
          autoPrint: false,
          tareWeight: 0,
        },
        {
          id: 'cas-001',
          name: 'CAS Cash Scale',
          model: 'cas',
          baudRate: 9600,
          dataBits: 8,
          parity: 'even',
          stopBits: 1,
          isConnected: false,
          isActive: false,
          autoTare: true,
          soundAlert: true,
          autoPrint: false,
          tareWeight: 0,
        }
      ],
      activeScale: 'toledo-001',
      scaleSettings: {
        enabled: true,
        scaleType: 'toledo',
        connectionType: 'usb',
        autoTare: true,
        soundAlert: true,
        autoPrint: false,
        tareWeight: 0,
        weightUnit: 'kg',
        decimalPlaces: 3,
      },
      currentReading: null,
      selectedProduct: null,
      manualWeight: 0,
      isConnected: false,
      weightProducts: [],

      // Scale Management
      addScale: (scale) => 
        set((state) => ({
          scales: [...state.scales, scale]
        })),

      updateScale: (scaleId, updates) =>
        set((state) => ({
          scales: state.scales.map(scale =>
            scale.id === scaleId ? { ...scale, ...updates } : scale
          )
        })),

      removeScale: (scaleId) =>
        set((state) => ({
          scales: state.scales.filter(scale => scale.id !== scaleId),
          activeScale: state.activeScale === scaleId ? null : state.activeScale
        })),

      setActiveScale: (scaleId) =>
        set({ activeScale: scaleId }),

      // Scale Operations
      connectScale: async (scaleId) => {
        try {
          const scale = get().scales.find(s => s.id === scaleId);
          if (!scale) return false;

          // Simulate scale connection (in real app, this would connect to hardware)
          set((state) => ({
            scales: state.scales.map(s =>
              s.id === scaleId 
                ? { ...s, isConnected: true, lastReading: 0, readingTime: new Date() }
                : s
            ),
            isConnected: true
          }));

          // Start reading weights
          // get().startWeightReading();
          
          return true;
        } catch (error) {
          console.error('Failed to connect to scale:', error);
          return false;
        }
      },

      disconnectScale: (scaleId) =>
        set((state) => ({
          scales: state.scales.map(s =>
            s.id === scaleId 
              ? { ...s, isConnected: false, lastReading: undefined, readingTime: undefined }
              : s
          ),
          isConnected: false
        })),

      updateWeight: (weight, isStable) => {
        const reading: ScaleReading = {
          weight,
          isStable,
          timestamp: new Date()
        };

        set({ 
          currentReading: reading,
          manualWeight: weight
        });

        // Play sound alert if enabled and weight is stable
        const settings = get().scaleSettings;
        if (settings.soundAlert && isStable) {
          // In a real app, this would play a beep sound
          console.log('🔊 Weight stable beep');
        }
      },

      tare: () => {
        set((state) => ({
          scales: state.scales.map(scale =>
            scale.id === state.activeScale
              ? { ...scale, tareWeight: state.currentReading?.weight || 0 }
              : scale
          )
        }));
      },

      setManualWeight: (weight) =>
        set({ manualWeight: weight }),

      // Product Selection
      selectProduct: (product) =>
        set({ selectedProduct: product }),

      clearSelection: () =>
        set({ selectedProduct: null }),

      // Settings
      updateSettings: (settings) =>
        set((state) => ({
          scaleSettings: { ...state.scaleSettings, ...settings }
        })),

      loadWeightProducts: () => {
        // In real app, this would fetch from product store
        const weightProducts: ScaleProduct[] = [
          {
            id: '1',
            code: 'FR001',
            name: 'Apple',
            category: 'Fruits',
            price: 0.5,
            pricePerKg: 0.5,
            stock: 50,
            unit: 'kg',
            isActive: true,
            isWeighable: true,
            sku: '0001',
            createdAt: new Date(),
            updatedAt: new Date()
          },
          {
            id: '2',
            code: 'FR002',
            name: 'Banana',
            category: 'Fruits',
            price: 0.3,
            pricePerKg: 0.3,
            stock: 30,
            unit: 'kg',
            isActive: true,
            isWeighable: true,
            sku: '0002',
            createdAt: new Date(),
            updatedAt: new Date()
          },
          {
            id: '3',
            code: 'VG001',
            name: 'Tomato',
            category: 'Vegetables',
            price: 0.8,
            pricePerKg: 0.8,
            stock: 40,
            unit: 'kg',
            isActive: true,
            isWeighable: true,
            sku: '1001',
            createdAt: new Date(),
            updatedAt: new Date()
          },
          {
            id: '4',
            code: 'MT001',
            name: 'Chicken Breast',
            category: 'Meat',
            price: 7.0,
            pricePerKg: 7.0,
            stock: 25,
            unit: 'kg',
            isActive: true,
            isWeighable: true,
            sku: '2001',
            createdAt: new Date(),
            updatedAt: new Date()
          },
          {
            id: '5',
            code: 'FS001',
            name: 'Fish',
            category: 'Seafood',
            price: 12.0,
            pricePerKg: 12.0,
            stock: 20,
            unit: 'kg',
            isActive: true,
            isWeighable: true,
            sku: '3001',
            createdAt: new Date(),
            updatedAt: new Date()
          }
        ];

        set({ weightProducts });
      },

      // Derived values
      getCurrentWeight: () => {
        const { currentReading, manualWeight, scaleSettings } = get();
        const rawWeight = currentReading?.weight || manualWeight;
        return Math.max(0, rawWeight - scaleSettings.tareWeight);
      },

      getCalculatedPrice: () => {
        const { selectedProduct } = get();
        if (!selectedProduct) return 0;
        
        const weight = get().getCurrentWeight();
        return weight * selectedProduct.pricePerKg;
      },

      isScaleReady: () => {
        const { isConnected, selectedProduct } = get();
        return isConnected && selectedProduct !== null;
      },

      // Internal method to simulate weight reading
      startWeightReading: () => {
        // In real app, this would connect to hardware and read weights
        const interval = setInterval(() => {
          const state = get();
          if (!state.isConnected) {
            clearInterval(interval);
            return;
          }

          // Simulate random weight readings (in real app, this would come from hardware)
          const weight = Math.random() * 5 + 0.1; // 0.1 to 5.1 kg
          const isStable = Math.random() > 0.3; // 70% stable readings
          
          get().updateWeight(weight, isStable);
        }, 1000);

        // Stop after 30 seconds for demo
        setTimeout(() => clearInterval(interval), 30000);
      }
    }),
    {
      name: 'scale-store',
      partialize: (state) => ({
        scales: state.scales,
        activeScale: state.activeScale,
        scaleSettings: state.scaleSettings
      })
    }
  )
);

// Initialize weight products
useScaleStore.getState().loadWeightProducts();