'use client'

import { useEffect } from 'react'
import { CheckCircle, XCircle, X } from 'lucide-react'

interface ToastProps {
  message: string
  type: 'success' | 'error'
  onClose: () => void
}

export default function Toast({ message, type, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className="fixed bottom-4 right-4 z-50 animate-in slide-in-from-bottom-2 fade-in duration-150">
      <div className={`flex items-center gap-3 px-4 py-3 border-4 border-black shadow-[4px_4px_0_0_#000] ${
        type === 'success' ? 'bg-green-100 dark:bg-green-900' : 'bg-red-100 dark:bg-red-900'
      }`}>
        {type === 'success' ? (
          <CheckCircle className="text-green-600 dark:text-green-400" size={20} />
        ) : (
          <XCircle className="text-red-600 dark:text-red-400" size={20} />
        )}
        <span className="font-medium text-sm">{message}</span>
        <button 
          onClick={onClose}
          className="ml-2 hover:bg-black/10 p-1 rounded"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  )
}