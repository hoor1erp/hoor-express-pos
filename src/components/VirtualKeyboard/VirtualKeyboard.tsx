import React, { useState, useEffect } from 'react'
import { X, Delete, Space } from 'lucide-react'

interface VirtualKeyboardProps {
  isOpen: boolean
  onClose: () => void
  onInput: (value: string) => void
  onConfirm?: (value: string) => void
  title?: string
  initialValue?: string
  type?: 'numeric' | 'alphabetic' | 'mixed'
  placeholder?: string
  allowDecimal?: boolean
  maxLength?: number
}

export const VirtualKeyboard: React.FC<VirtualKeyboardProps> = ({
  isOpen,
  onClose,
  onInput,
  onConfirm,
  title = 'Virtual Keyboard',
  initialValue = '',
  type = 'numeric',
  placeholder = '',
  allowDecimal = true,
  maxLength = 50
}) => {
  const [currentValue, setCurrentValue] = useState(initialValue)
  const [keyboardType, setKeyboardType] = useState<'numeric' | 'alphabetic'>(
    type === 'mixed' ? 'numeric' : type
  )
  const [isShiftPressed, setIsShiftPressed] = useState(false)

  useEffect(() => {
    setCurrentValue(initialValue)
  }, [initialValue, isOpen])

  useEffect(() => {
    onInput(currentValue)
  }, [currentValue, onInput])

  const handleKeyPress = (key: string) => {
    if (key === 'backspace') {
      setCurrentValue(prev => prev.slice(0, -1))
    } else if (key === 'clear') {
      setCurrentValue('')
    } else if (key === 'space') {
      if (currentValue.length < maxLength) {
        setCurrentValue(prev => prev + ' ')
      }
    } else if (key === 'shift') {
      setIsShiftPressed(!isShiftPressed)
    } else if (key === 'switch') {
      setKeyboardType(keyboardType === 'numeric' ? 'alphabetic' : 'numeric')
    } else {
      if (currentValue.length < maxLength) {
        if (keyboardType === 'numeric') {
          if (key === '.' && !allowDecimal) return
          if (key === '.' && currentValue.includes('.')) return
        }
        
        const finalKey = isShiftPressed && keyboardType === 'alphabetic' 
          ? key.toUpperCase() 
          : key.toLowerCase()
        
        setCurrentValue(prev => prev + finalKey)
        
        if (isShiftPressed) {
          setIsShiftPressed(false)
        }
      }
    }
  }

  const handleConfirm = () => {
    if (onConfirm) {
      onConfirm(currentValue)
    }
    onClose()
  }

  const numericKeys = [
    ['7', '8', '9'],
    ['4', '5', '6'],
    ['1', '2', '3'],
    ['0', '.', 'backspace']
  ]

  const alphabeticKeys = [
    ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
    ['shift', 'z', 'x', 'c', 'v', 'b', 'n', 'm', 'backspace'],
    ['switch', 'space', 'clear']
  ]

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-hoor-primary to-hoor-primary-dark text-white">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          {/* Display */}
          <div className="mb-6">
            <div className="w-full p-4 text-lg border-2 border-gray-200 rounded-lg bg-gray-50 min-h-[60px] flex items-center">
              {currentValue || (
                <span className="text-gray-400">{placeholder}</span>
              )}
              <span className="ml-1 animate-pulse">|</span>
            </div>
          </div>

          {/* Keyboard */}
          <div className="space-y-2">
            {keyboardType === 'numeric' ? (
              // Numeric Keyboard
              <div className="grid grid-cols-3 gap-2">
                {numericKeys.flat().map((key, index) => (
                  <button
                    key={index}
                    onClick={() => handleKeyPress(key)}
                    className={`
                      h-12 rounded-lg font-semibold transition-all duration-150
                      ${key === 'backspace' 
                        ? 'bg-red-500 hover:bg-red-600 text-white' 
                        : key === '.'
                        ? 'bg-orange-500 hover:bg-orange-600 text-white'
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                      }
                      hover:scale-105 active:scale-95
                      ${!allowDecimal && key === '.' ? 'opacity-50 cursor-not-allowed' : ''}
                    `}
                    disabled={!allowDecimal && key === '.'}
                  >
                    {key === 'backspace' ? <Delete size={18} /> : key}
                  </button>
                ))}
                
                {/* Switch to alphabetic if mixed type */}
                {type === 'mixed' && (
                  <button
                    onClick={() => handleKeyPress('switch')}
                    className="col-span-3 h-12 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-all duration-150 hover:scale-105 active:scale-95"
                  >
                    ABC
                  </button>
                )}
              </div>
            ) : (
              // Alphabetic Keyboard
              <div className="space-y-2">
                {alphabeticKeys.map((row, rowIndex) => (
                  <div key={rowIndex} className="flex justify-center gap-1">
                    {row.map((key, keyIndex) => (
                      <button
                        key={keyIndex}
                        onClick={() => handleKeyPress(key)}
                        className={`
                          h-12 rounded-lg font-semibold transition-all duration-150
                          ${key === 'backspace' 
                            ? 'bg-red-500 hover:bg-red-600 text-white px-4' 
                            : key === 'shift'
                            ? `${isShiftPressed ? 'bg-blue-600' : 'bg-blue-500'} hover:bg-blue-600 text-white px-4`
                            : key === 'space'
                            ? 'bg-gray-300 hover:bg-gray-400 text-gray-800 px-8'
                            : key === 'clear'
                            ? 'bg-orange-500 hover:bg-orange-600 text-white px-4'
                            : key === 'switch'
                            ? 'bg-purple-500 hover:bg-purple-600 text-white px-4'
                            : 'bg-gray-100 hover:bg-gray-200 text-gray-800 px-3'
                          }
                          hover:scale-105 active:scale-95
                          ${key.length === 1 ? 'min-w-[40px]' : ''}
                        `}
                      >
                        {key === 'backspace' ? (
                          <Delete size={18} />
                        ) : key === 'space' ? (
                          <Space size={18} />
                        ) : key === 'shift' ? (
                          '⇧'
                        ) : key === 'switch' ? (
                          '123'
                        ) : key === 'clear' ? (
                          'Clear'
                        ) : (
                          isShiftPressed ? key.toUpperCase() : key
                        )}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-6">
            <button
              onClick={onClose}
              className="flex-1 py-3 px-6 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-semibold transition-colors"
            >
              Cancel
            </button>
            {onConfirm && (
              <button
                onClick={handleConfirm}
                className="flex-1 py-3 px-6 bg-hoor-primary hover:bg-hoor-primary-dark text-white rounded-lg font-semibold transition-colors"
              >
                Confirm
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default VirtualKeyboard