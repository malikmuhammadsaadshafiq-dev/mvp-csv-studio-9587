'use client'

import { useState, useRef } from 'react'
import { Upload, FileText } from 'lucide-react'
import Papa from 'papaparse'

interface FileDropzoneProps {
  onDataLoaded: (data: any[], headers: string[]) => void
  onError: (message: string) => void
}

export default function FileDropzone({ onDataLoaded, onError }: FileDropzoneProps) {
  const [dragActive, setDragActive] = useState(false)
  const [fileName, setFileName] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const processFile = (file: File) => {
    if (file.size > 10 * 1024 * 1024) {
      onError('File size exceeds 10MB limit')
      return
    }
    
    if (!file.name.endsWith('.csv')) {
      onError('Please upload a CSV file')
      return
    }

    setFileName(file.name)
    
    Papa.parse(file, {
      complete: (results) => {
        if (results.data && results.data.length > 0) {
          const headers = Object.keys(results.data[0] as object)
          onDataLoaded(results.data as any[], headers)
        }
      },
      header: true,
      skipEmptyLines: true,
      error: (error) => {
        onError(`Parse error: ${error.message}`)
      }
    })
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0])
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault()
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0])
    }
  }

  const onButtonClick = () => {
    inputRef.current?.click()
  }

  return (
    <div 
      className={`relative border-4 border-dashed rounded-lg p-12 text-center transition-all duration-150 ${
        dragActive 
          ? 'border-[#FF6B6B] bg-[#FF6B6B]/10' 
          : 'border-black bg-white dark:bg-[#1a1a1a]'
      }`}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".csv"
        onChange={handleChange}
        className="hidden"
      />
      
      <div className="flex flex-col items-center gap-4">
        {fileName ? (
          <>
            <FileText size={48} className="text-[#FF6B6B]" />
            <div>
              <p className="font-bold text-lg">{fileName}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">File loaded successfully</p>
            </div>
          </>
        ) : (
          <>
            <Upload size={48} className="text-black dark:text-white" />
            <div>
              <p className="font-bold text-lg uppercase tracking-wide">Drop your CSV here</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">or click to browse files</p>
            </div>
          </>
        )}
        
        <button
          onClick={onButtonClick}
          className="mt-4 bg-[#FF6B6B] border-4 border-black font-bold uppercase px-6 py-2 shadow-[4px_4px_0_0_#000] hover:translate-x-1 hover:-translate-y-1 active:shadow-none active:translate-x-0 active:translate-y-0 transition-all"
        >
          Select File
        </button>
      </div>
    </div>
  )
}