import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Import security utilities - ensure this path is correct in your project
// If the utility doesn't exist, add encodeForHTML function from the utils file
const encodeForHTML = (str: string): string => {
  if (!str || typeof str !== 'string') return ''
  
  const htmlEntities: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
    '/': '&#47;',
    '`': '&#96;',
    '=': '&#61;'
  }
  return str.replace(/[&<>"'`=/]/g, char => htmlEntities[char] || char)
}

interface KeyboardShortcut {
  key: string;
  ctrl?: boolean;
  alt?: boolean;
  shift?: boolean;
  callback: () => void;
  description: string;
  category?: string;
}

// Show keyboard shortcut notification with XSS protection
export const showKeyShortcut = (message: string) => {
  // Sanitize message to prevent XSS
  const sanitizedMessage = encodeForHTML(message)
  
  // Create floating notification using textContent instead of innerHTML
  const notification = document.createElement('div')
  notification.className = 'keyboard-shortcut-notification'
  
  // Create icon element
  const icon = document.createElement('i')
  icon.className = 'fas fa-keyboard'
  
  // Create message element with textContent for security
  const messageSpan = document.createElement('span')
  messageSpan.textContent = sanitizedMessage
  
  // Assemble the notification
  const popup = document.createElement('div')
  popup.className = 'shortcut-popup'
  popup.appendChild(icon)
  popup.appendChild(messageSpan)
  
  notification.appendChild(popup)
  
  // Add styles
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 10000;
    background: linear-gradient(135deg, #483C8F 0%, #2A265E 100%);
    color: white;
    padding: 12px 20px;
    border-radius: 8px;
    box-shadow: 0 4px 20px rgba(72, 60, 143, 0.3);
    animation: slideInRight 0.3s ease-out;
    font-family: 'Inter', sans-serif;
    font-size: 14px;
    font-weight: 500;
  `
  
  document.body.appendChild(notification)
  
  // Remove after 2 seconds
  setTimeout(() => {
    notification.style.animation = 'slideOutRight 0.3s ease-in'
    setTimeout(() => {
      if (document.body.contains(notification)) {
        document.body.removeChild(notification)
      }
    }, 300)
  }, 2000)
}

export const useKeyboardShortcuts = (shortcuts: KeyboardShortcut[]) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Skip if user is typing in an input field
      const target = event.target as HTMLElement
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.contentEditable === 'true') {
        return
      }

      shortcuts.forEach((shortcut) => {
        const { key, ctrl, alt, shift, callback } = shortcut;
        
        // Check if key matches
        const keyMatches = event.key.toLowerCase() === key.toLowerCase();
        
        // Check modifier keys
        const ctrlMatches = ctrl ? event.ctrlKey === true : event.ctrlKey === false;
        const altMatches = alt ? event.altKey === true : event.altKey === false;
        const shiftMatches = shift ? event.shiftKey === true : event.shiftKey === false;
        
        // Only trigger if all conditions match
        if (keyMatches && ctrlMatches && altMatches && shiftMatches) {
          event.preventDefault();
          callback();
        }
      });
    };

    document.addEventListener('keydown', handleKeyDown);
    
    // Add CSS for notifications
    const style = document.createElement('style')
    style.textContent = `
      @keyframes slideInRight {
        from {
          transform: translateX(100%);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
      
      @keyframes slideOutRight {
        from {
          transform: translateX(0);
          opacity: 1;
        }
        to {
          transform: translateX(100%);
          opacity: 0;
        }
      }
      
      .shortcut-popup {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      
      .shortcut-popup i {
        font-size: 16px;
      }
    `
    document.head.appendChild(style)
    
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      if (document.head.contains(style)) {
        document.head.removeChild(style)
      }
    };
  }, [shortcuts]);
};

// Comprehensive POS keyboard shortcuts (from HTML POS)
export const usePOSKeyboardShortcuts = () => {
  const navigate = useNavigate()

  const shortcuts: KeyboardShortcut[] = [
    // === BILLING & SALES ===
    {
      key: 'F1',
      callback: () => {
        window.dispatchEvent(new CustomEvent('clearCart'))
        showKeyShortcut('New sale - F1')
      },
      description: 'New Sale',
      category: 'Billing & Sales'
    },
    {
      key: 'F2',
      callback: () => {
        navigate('/customers')
        showKeyShortcut('Credit bill mode - F2')
      },
      description: 'Credit Bill',
      category: 'Billing & Sales'
    },
    {
      key: 'F3',
      callback: () => {
        const searchInput = document.querySelector('input[placeholder*="Search"]') as HTMLInputElement
        if (searchInput) {
          searchInput.focus()
        }
        showKeyShortcut('Item search - F3')
      },
      description: 'Item Search',
      category: 'Billing & Sales'
    },
    {
      key: 'F5',
      callback: () => {
        showKeyShortcut('Line discount - F5')
      },
      description: 'Line Discount',
      category: 'Billing & Sales'
    },
    {
      key: 'F6',
      callback: () => {
        showKeyShortcut('Price check - F6')
      },
      description: 'Price Check/Scanner',
      category: 'Billing & Sales'
    },
    {
      key: 'F7',
      callback: () => {
        showKeyShortcut('Weighing Scale - F7')
      },
      description: 'Weighing Scale',
      category: 'Billing & Sales'
    },
    {
      key: 'F8',
      callback: () => {
        showKeyShortcut('Sale held - F8')
      },
      description: 'Hold Bill',
      category: 'Billing & Sales'
    },
    {
      key: 'F8',
      shift: true,
      callback: () => {
        showKeyShortcut('Retrieve sale - Shift+F8')
      },
      description: 'Retrieve Held Bill',
      category: 'Billing & Sales'
    },
    {
      key: 'F9',
      callback: () => {
        showKeyShortcut('Refund mode - F9')
      },
      description: 'Refund/Exchange',
      category: 'Billing & Sales'
    },
    {
      key: 'F12',
      callback: () => {
        window.dispatchEvent(new CustomEvent('openPayment'))
        showKeyShortcut('Payment - F12')
      },
      description: 'Settle Payment',
      category: 'Billing & Sales'
    },

    // === INVENTORY & STOCK ===
    {
      key: 'k',
      ctrl: true,
      callback: () => {
        navigate('/products')
        showKeyShortcut('Stock Lookup - Ctrl+K')
      },
      description: 'Stock Lookup',
      category: 'Inventory & Stock'
    },
    {
      key: 'g',
      alt: true,
      callback: () => {
        showKeyShortcut('Stock In - Alt+G')
      },
      description: 'Stock In (GRN)',
      category: 'Inventory & Stock'
    },
    {
      key: 'd',
      alt: true,
      callback: () => {
        showKeyShortcut('Stock Out - Alt+D')
      },
      description: 'Stock Out/Damage',
      category: 'Inventory & Stock'
    },
    {
      key: 'j',
      alt: true,
      callback: () => {
        showKeyShortcut('Stock Adjust - Alt+J')
      },
      description: 'Stock Adjustment',
      category: 'Inventory & Stock'
    },

    // === CUSTOMERS ===
    {
      key: 'c',
      alt: true,
      callback: () => {
        navigate('/customers')
        showKeyShortcut('Customer - Alt+C')
      },
      description: 'Select Customer',
      category: 'Customers'
    },
    {
      key: 'n',
      alt: true,
      callback: () => {
        navigate('/customers')
        showKeyShortcut('New customer - Alt+N')
      },
      description: 'New Customer',
      category: 'Customers'
    },
    {
      key: 's',
      alt: true,
      callback: () => {
        showKeyShortcut('Statement - Alt+S')
      },
      description: 'Customer Statement',
      category: 'Customers'
    },

    // === CASH & PAYMENTS ===
    {
      key: 'c',
      ctrl: true,
      callback: () => {
        showKeyShortcut('Cash In - Ctrl+C')
      },
      description: 'Cash In',
      category: 'Cash & Payments'
    },
    {
      key: 'o',
      ctrl: true,
      callback: () => {
        showKeyShortcut('Cash Out - Ctrl+O')
      },
      description: 'Cash Out',
      category: 'Cash & Payments'
    },
    {
      key: 'x',
      ctrl: true,
      callback: () => {
        navigate('/reports')
        showKeyShortcut('X-Report - Ctrl+X')
      },
      description: 'X-Report',
      category: 'Cash & Payments'
    },
    {
      key: 'z',
      ctrl: true,
      callback: () => {
        navigate('/reports')
        showKeyShortcut('Z-Report - Ctrl+Z')
      },
      description: 'Z-Report',
      category: 'Cash & Payments'
    },

    // === SYSTEM & NAVIGATION ===
    {
      key: 'h',
      ctrl: true,
      callback: () => {
        showKeyShortcut('Help - Ctrl+H')
      },
      description: 'Help',
      category: 'System & Navigation'
    },
    {
      key: 'F10',
      callback: () => {
        navigate('/settings')
        showKeyShortcut('Settings - F10')
      },
      description: 'Settings',
      category: 'System & Navigation'
    },
    {
      key: 'F11',
      callback: () => {
        navigate('/reports')
        showKeyShortcut('Reports - F11')
      },
      description: 'Reports',
      category: 'System & Navigation'
    },

    // === PRINTING ===
    {
      key: 'p',
      ctrl: true,
      callback: () => {
        window.print()
        showKeyShortcut('Print Receipt - Ctrl+P')
      },
      description: 'Print Receipt',
      category: 'Printing'
    },
    {
      key: 'r',
      ctrl: true,
      callback: () => {
        showKeyShortcut('Reprint - Ctrl+R')
      },
      description: 'Reprint Receipt',
      category: 'Printing'
    }
  ]

  useKeyboardShortcuts(shortcuts)

  return { shortcuts }
}

export const useWeighingScaleShortcuts = (
  isWeighingScaleOpen: boolean,
  setIsWeighingScaleOpen: (open: boolean) => void,
  openCustomerDisplay: () => void,
  completeSale: () => void,
  holdSale: () => void
) => {
  const shortcuts: KeyboardShortcut[] = [
    {
      key: 'F7',
      callback: () => setIsWeighingScaleOpen(!isWeighingScaleOpen),
      description: 'Toggle weighing scale'
    },
    {
      key: 'F2',
      callback: openCustomerDisplay,
      description: 'Open customer display'
    },
    {
      key: 'F1',
      callback: completeSale,
      description: 'Complete sale'
    },
    {
      key: 'F4',
      callback: holdSale,
      description: 'Hold sale'
    },
    {
      key: 'Escape',
      callback: () => setIsWeighingScaleOpen(false),
      description: 'Close modals'
    }
  ];

  useKeyboardShortcuts(shortcuts);
};

export default useKeyboardShortcuts;
