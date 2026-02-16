'use client';

import { useState } from 'react';
import { Trash2, ChevronDown, ChevronUp } from 'lucide-react';

interface Row {
  id: string;
  [key: string]: string | number;
}

interface DataTableProps {
  items: Row[];
  headers: string[];
  onUpdateCell: (rowId: string, column: string, value: string) => void;
  onDeleteRow: (id: string) => void;
  sortBy: string;
  sortDirection: 'asc' | 'desc';
  onSort: (column: string) => void;
}

export function DataTable({ items, headers, onUpdateCell, onDeleteRow, sortBy, sortDirection, onSort }: DataTableProps) {
  const [editingCell, setEditingCell] = useState<{rowId: string, col: string} | null>(null);
  const [editValue, setEditValue] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const startEdit = (rowId: string, col: string, value: string) => {
    setEditingCell({ rowId, col });
    setEditValue(String(value));
  };

  const saveEdit = () => {
    if (!editingCell) return;
    onUpdateCell(editingCell.rowId, editingCell.col, editValue);
    setEditingCell(null);
  };

  const handleDelete = (id: string) => {
    setDeletingId(id);
    setTimeout(() => {
      onDeleteRow(id);
      setDeletingId(null);
    }, 300);
  };

  return (
    <div className="border border-border-default rounded-lg overflow-hidden bg-bg-raised">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-bg-overlay border-b border-border-default">
            <tr>
              <th className="px-3 py-2 text-left text-xs font-medium text-text-secondary uppercase tracking-wider w-10">#</th>
              {headers.map(h => (
                <th 
                  key={h} 
                  onClick={() => onSort(h)}
                  className="px-3 py-2 text-left text-xs font-medium text-text-secondary uppercase tracking-wider cursor-pointer hover:text-text-primary transition-colors select-none"
                >
                  <div className="flex items-center gap-1">
                    {h}
                    {sortBy === h && (
                      sortDirection === 'asc' ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />
                    )}
                  </div>
                </th>
              ))}
              <th className="px-3 py-2 w-10"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-default">
            {items.map((row, idx) => (
              <tr 
                key={row.id} 
                className={`hover:bg-bg-hover transition-all duration-150 group ${deletingId === row.id ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}
              >
                <td className="px-3 py-2 text-text-tertiary text-xs tabular-nums">{idx + 1}</td>
                {headers.map(h => (
                  <td key={h} className="px-3 py-2">
                    {editingCell?.rowId === row.id && editingCell?.col === h ? (
                      <input 
                        autoFocus
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        onBlur={saveEdit}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') saveEdit();
                          if (e.key === 'Escape') setEditingCell(null);
                        }}
                        className="w-full h-7 px-2 bg-bg-base border border-accent rounded text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-accent/20"
                      />
                    ) : (
                      <span 
                        onClick={() => startEdit(row.id, h, String(row[h] || ''))}
                        className="cursor-pointer hover:text-accent transition-colors block truncate max-w-[200px]"
                        title="Click to edit"
                      >
                        {row[h] || <span className="text-text-tertiary italic">empty</span>}
                      </span>
                    )}
                  </td>
                ))}
                <td className="px-3 py-2">
                  <button 
                    onClick={() => handleDelete(row.id)}
                    className="opacity-0 group-hover:opacity-100 p-1 hover:bg-error/10 rounded text-error transition-all duration-150"
                    title="Delete row"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}