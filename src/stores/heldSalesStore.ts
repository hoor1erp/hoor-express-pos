import { create } from 'zustand';
import { persist, subscribeWithSelector } from 'zustand/middleware';
import { Cart } from '@/types';
import { generateId } from '@/utils';

interface HeldBill {
  id: string;
  cart: Cart;
  note: string;
  timestamp: Date;
  cashier: string;
}

interface HeldSalesState {
  heldBills: HeldBill[];

  // Actions
  holdSale: (cart: Cart, note: string) => void;
  retrieveSale: (billId: string) => Cart | null;
  removeSale: (billId: string) => void;
  clearAllHeldSales: () => void;
  getHeldBillCount: () => number;
}

export const useHeldSalesStore = create<HeldSalesState>()(
  subscribeWithSelector(
    persist(
      (set, get) => ({
        heldBills: [],

        holdSale: (cart, note) => {
          // Store cart as-is with 'active' status (held bills are tracked separately)
          const heldBill: HeldBill = {
            id: generateId(),
            cart: {
              ...cart,
              id: cart.id || generateId(),
            },
            note,
            timestamp: new Date(),
            cashier: 'Cashier01'
          };

          set((state) => ({
            heldBills: [heldBill, ...state.heldBills]
          }));
        },

        retrieveSale: (billId) => {
          const state = get();
          const bill = state.heldBills.find(b => b.id === billId);

          if (bill) {
            // Remove from held bills
            set((state) => ({
              heldBills: state.heldBills.filter(b => b.id !== billId)
            }));

            // Return the cart
            return bill.cart;
          }

          return null;
        },

        removeSale: (billId) => {
          set((state) => ({
            heldBills: state.heldBills.filter(b => b.id !== billId)
          }));
        },

        clearAllHeldSales: () => {
          set({ heldBills: [] });
        },

        getHeldBillCount: () => {
          return get().heldBills.length;
        }
      }),
      {
        name: 'held-sales-store',
        partialize: (state) => ({
          heldBills: state.heldBills
        })
      }
    )
  )
);
