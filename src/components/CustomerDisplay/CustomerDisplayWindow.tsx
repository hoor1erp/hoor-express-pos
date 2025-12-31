import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import CustomerDisplay from './CustomerDisplay'

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  total: number
}

interface CustomerDisplayWindowProps {
  isOpen: boolean
  onClose: () => void
  items: CartItem[]
  subtotal: number
  discount: number
  tax: number
  total: number
  receiptNumber?: string
}

export const CustomerDisplayWindow: React.FC<CustomerDisplayWindowProps> = ({
  isOpen,
  onClose,
  items,
  subtotal,
  discount,
  tax,
  total,
  receiptNumber
}) => {
  const windowRef = useRef<Window | null>(null)
  const [windowDocument, setWindowDocument] = useState<Document | null>(null)

  useEffect(() => {
    if (isOpen && !windowRef.current) {
      // Open new window
      const newWindow = window.open(
        '',
        'customerDisplay',
        'width=1024,height=768,resizable=yes,scrollbars=no,status=no,toolbar=no,menubar=no,location=no'
      )

      if (newWindow) {
        windowRef.current = newWindow

        // Set up the window document
        newWindow.document.write(`
          <!DOCTYPE html>
          <html lang="en">
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Customer Display - HOOR ONE POS</title>
            <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
            <script src="https://cdn.tailwindcss.com"></script>
            <script>
              tailwind.config = {
                theme: {
                  extend: {
                    colors: {
                      'hoor-primary': '#483C8F',
                      'hoor-primary-dark': '#2A265E',
                      'hoor-accent': '#F47A20',
                      'hoor-blue': '#0588F3'
                    }
                  }
                }
              }
            </script>
            <style>
              body {
                margin: 0;
                padding: 0;
                font-family: 'Inter', sans-serif;
                overflow: hidden;
              }
              #customer-display-root {
                width: 100vw;
                height: 100vh;
              }
            </style>
          </head>
          <body>
            <div id="customer-display-root"></div>
          </body>
          </html>
        `)
        newWindow.document.close()

        // Set the document state
        setWindowDocument(newWindow.document)

        // Handle window close
        newWindow.addEventListener('beforeunload', () => {
          onClose()
        })

        // Focus the new window
        newWindow.focus()
      }
    }

    return () => {
      if (windowRef.current && !windowRef.current.closed) {
        windowRef.current.close()
      }
      windowRef.current = null
      setWindowDocument(null)
    }
  }, [isOpen, onClose])

  // Close window when component unmounts or isOpen becomes false
  useEffect(() => {
    if (!isOpen && windowRef.current && !windowRef.current.closed) {
      windowRef.current.close()
      windowRef.current = null
      setWindowDocument(null)
    }
  }, [isOpen])

  // Render the customer display in the new window
  if (!isOpen || !windowDocument) {
    return null
  }

  const rootElement = windowDocument.getElementById('customer-display-root')
  if (!rootElement) {
    return null
  }

  return createPortal(
    <CustomerDisplay
      items={items}
      subtotal={subtotal}
      discount={discount}
      tax={tax}
      total={total}
      receiptNumber={receiptNumber}
      isFullscreen={true}
      messages={[
        'Thank you for shopping with us • شكرا لتسوقك معنا',
        'Welcome to HOOR ONE POS • مرحبا بكم في هور ون',
        'Quality products, great service • منتجات عالية الجودة، خدمة ممتازة'
      ]}
    />,
    rootElement
  )
}

export default CustomerDisplayWindow