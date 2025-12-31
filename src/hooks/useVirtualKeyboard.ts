import { useState, useCallback } from 'react'

interface VirtualKeyboardOptions {
  title?: string
  type?: 'numeric' | 'alphabetic' | 'mixed'
  placeholder?: string
  allowDecimal?: boolean
  maxLength?: number
  initialValue?: string
}

export const useVirtualKeyboard = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [currentValue, setCurrentValue] = useState('')
  const [options, setOptions] = useState<VirtualKeyboardOptions>({})
  const [onConfirmCallback, setOnConfirmCallback] = useState<((value: string) => void) | null>(null)

  const openKeyboard = useCallback((
    opts: VirtualKeyboardOptions = {},
    onConfirm?: (value: string) => void
  ) => {
    setOptions(opts)
    setCurrentValue(opts.initialValue || '')
    setOnConfirmCallback(() => onConfirm || null)
    setIsOpen(true)
  }, [])

  const closeKeyboard = useCallback(() => {
    setIsOpen(false)
    setCurrentValue('')
    setOptions({})
    setOnConfirmCallback(null)
  }, [])

  const handleInput = useCallback((value: string) => {
    setCurrentValue(value)
  }, [])

  const handleConfirm = useCallback((value: string) => {
    if (onConfirmCallback) {
      onConfirmCallback(value)
    }
    closeKeyboard()
  }, [onConfirmCallback, closeKeyboard])

  return {
    isOpen,
    currentValue,
    options,
    openKeyboard,
    closeKeyboard,
    handleInput,
    handleConfirm
  }
}

export default useVirtualKeyboard