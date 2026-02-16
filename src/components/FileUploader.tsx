'use client';

import { useState, useRef } from 'react';
import { FileUp } from 'lucide-react';

interface FileUploaderProps {
  onFileSelect: (file: File) => void;
  loading: boolean;
}

export function FileUploader({ onFileSelect, loading }: FileUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) onFileSelect(file);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onFileSelect(file);
  };

  return (
    <div 
      onDrop={handleDrop}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      className={`border-2 border-dashed rounded-lg p-12 text-center transition-all duration-150 ${
        isDragging 
          ? 'border-accent bg-accent/10' 
          : 'border-border-default bg-bg-raised hover:border-border-strong'
      }`}
    >
      <FileUp className="w-8 h-8 mx-auto mb-3 text-text-secondary" />
      <p className="text-sm text-text-secondary mb-2">Drop your CSV file here, or click to browse</p>
      <input 
        ref={inputRef}
        type="file" 
        accept=".csv" 
        onChange={handleChange}
        className="hidden" 
        id="csv-input"
      />
      <label 
        htmlFor="csv-input"
        className="inline-flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent-hover text-white text-sm font-medium rounded-md cursor-pointer transition-colors shadow-lg shadow-accent/25"
      >
        Choose File
      </label>
      {loading && <p className="mt-4 text-sm text-text-secondary">Processing...</p>}
    </div>
  );
}