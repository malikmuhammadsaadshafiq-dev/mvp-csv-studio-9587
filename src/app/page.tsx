'use client';

import { useState, useEffect, useMemo } from 'react';
import Papa from 'papaparse';
import * as XLSX from 'xlsx';
import * as YAML from 'js-yaml';
import { FileUp, Download, Settings, LayoutDashboard, Home, Trash2, Search, Filter, FileJson, FileSpreadsheet, FileCode, X, Check, Plus } from 'lucide-react';
import { DataTable } from '@/components/DataTable';
import { FileUploader } from '@/components/FileUploader';
import { StatsCard } from '@/components/StatsCard';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error';
}

export default function CSVStudio() {
  const [items, setItems] = useState<Array<Record<string, string | number> & { id: string }>>([
    { id: '1', name: 'Sarah Chen', email: 'sarah.chen@techcorp.com', department: 'Engineering', salary: '125000', start_date: '2023-01-15', status: 'Active' },
    { id: '2', name: 'Marcus Johnson', email: 'marcus.j@techcorp.com', department: 'Sales', salary: '95000', start_date: '2023-03-22', status: 'Active' },
    { id: '3', name: 'Emily Rodriguez', email: 'emily.r@techcorp.com', department: 'Marketing', salary: '88000', start_date: '2022-11-08', status: 'Active' },
    { id: '4', name: 'David Kim', email: 'david.kim@techcorp.com', department: 'Engineering', salary: '132000', start_date: '2021-06-14', status: 'Active' },
    { id: '5', name: 'Lisa Thompson', email: 'lisa.t@techcorp.com', department: 'HR', salary: '78000', start_date: '2023-07-01', status: 'Probation' },
    { id: '6', name: 'James Wilson', email: 'j.wilson@techcorp.com', department: 'Sales', salary: '92000', start_date: '2022-09-30', status: 'Active' },
    { id: '7', name: 'Anna Patel', email: 'anna.patel@techcorp.com', department: 'Engineering', salary: '145000', start_date: '2020-04-12', status: 'Active' },
    { id: '8', name: 'Robert Brown', email: 'rob.brown@techcorp.com', department: 'Finance', salary: '110000', start_date: '2021-12-01', status: 'Active' },
    { id: '9', name: 'Jennifer Lee', email: 'jen.lee@techcorp.com', department: 'Marketing', salary: '85000', start_date: '2023-05-15', status: 'Active' },
    { id: '10', name: 'Michael Davis', email: 'm.davis@techcorp.com', department: 'Engineering', salary: '128000', start_date: '2022-02-28', status: 'Active' },
    { id: '11', name: 'Rachel Green', email: 'rachel.g@techcorp.com', department: 'HR', salary: '82000', start_date: '2023-08-14', status: 'Probation' },
    { id: '12', name: 'Thomas Anderson', email: 't.anderson@techcorp.com', department: 'Engineering', salary: '156000', start_date: '2019-03-10', status: 'Active' }
  ]);
  
  const [headers, setHeaders] = useState<string[]>(['name', 'email', 'department', 'salary', 'start_date', 'status']);
  const [fileName, setFileName] = useState<string>('sample_employees.csv');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'home' | 'dashboard' | 'settings'>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [userName, setUserName] = useState('Data Analyst');
  const [darkMode, setDarkMode] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const saved = localStorage.getItem('csvItems');
    const savedHeaders = localStorage.getItem('csvHeaders');
    const savedFileName = localStorage.getItem('csvFileName');
    const savedName = localStorage.getItem('userName');
    
    if (saved && savedHeaders) {
      try {
        const parsed = JSON.parse(saved);
        setItems(parsed);
        setHeaders(JSON.parse(savedHeaders));
        if (savedFileName) setFileName(savedFileName);
      } catch (e) {
        console.error('Failed to load saved data');
      }
    }
    if (savedName) setUserName(savedName);
  }, []);

  useEffect(() => {
    localStorage.setItem('csvItems', JSON.stringify(items));
    localStorage.setItem('csvHeaders', JSON.stringify(headers));
    localStorage.setItem('csvFileName', fileName);
  }, [items, headers, fileName]);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    const id = Math.random().toString(36).slice(2);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  const handleFile = (file: File) => {
    if (!file.name.endsWith('.csv')) {
      showToast('Please upload a CSV file', 'error');
      return;
    }
    setLoading(true);
    setFileName(file.name);
    
    Papa.parse(file, {
      complete: (results) => {
        const rows = results.data as string[][];
        if (rows.length > 0) {
          const newHeaders = rows[0].filter(h => h !== '');
          const dataRows = rows.slice(1).filter(row => row.some(cell => cell !== '')).map((row, idx) => {
            const obj: Record<string, string | number> & { id: string } = { id: `row-${Date.now()}-${idx}` };
            newHeaders.forEach((h, i) => {
              obj[h] = row[i] || '';
            });
            return obj;
          });
          setHeaders(newHeaders);
          setItems(dataRows);
          showToast(`Loaded ${dataRows.length} rows successfully`);
        }
        setLoading(false);
      },
      header: false,
      skipEmptyLines: true,
      error: (err) => {
        showToast(err.message, 'error');
        setLoading(false);
      }
    });
  };

  const filteredItems = useMemo(() => {
    let result = [...items];
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(row => 
        Object.values(row).some(val => 
          String(val).toLowerCase().includes(query)
        )
      );
    }
    
    if (sortBy) {
      result.sort((a, b) => {
        const aVal = String(a[sortBy] || '').toLowerCase();
        const bVal = String(b[sortBy] || '').toLowerCase();
        if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
        return 0;
      });
    }
    
    return result;
  }, [items, searchQuery, sortBy, sortDirection]);

  const handleUpdateCell = (rowId: string, column: string, value: string) => {
    setItems(prev => prev.map(row => 
      row.id === rowId ? { ...row, [column]: value } : row
    ));
    showToast('Cell updated');
  };

  const handleDeleteRow = (id: string) => {
    setItems(prev => prev.filter(row => row.id !== id));
    showToast('Row deleted');
  };

  const handleSort = (column: string) => {
    if (sortBy === column) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortDirection('asc');
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    headers.forEach(h => {
      if (!formData[h] || formData[h].trim() === '') {
        errors[h] = `${h} is required`;
      }
    });
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      showToast('Please fix form errors', 'error');
      return;
    }
    
    const newRow = { id: `row-${Date.now()}`, ...formData };
    setItems(prev => [...prev, newRow]);
    setFormData({});
    setShowAddForm(false);
    showToast('New row added');
  };

  const exportJSON = () => {
    const data = items.map(({id, ...rest}) => rest);
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    showToast('JSON copied to clipboard');
  };

  const exportExcel = () => {
    const data = items.map(({id, ...rest}) => rest);
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Data');
    XLSX.writeFile(wb, fileName.replace('.csv', '.xlsx') || 'export.xlsx');
    showToast('Excel file downloaded');
  };

  const exportYAML = () => {
    const data = items.map(({id, ...rest}) => rest);
    const yaml = YAML.dump(data);
    navigator.clipboard.writeText(yaml);
    showToast('YAML copied to clipboard');
  };

  const stats = useMemo(() => {
    if (items.length === 0) return null;
    const total = items.length;
    const avgSalary = items.reduce((sum, row) => sum + (parseInt(String(row.salary)) || 0), 0) / total;
    const departments = new Set(items.map(i => i.department)).size;
    const activeCount = items.filter(i => i.status === 'Active').length;
    return { total, avgSalary: Math.round(avgSalary), departments, activeCount };
  }, [items]);

  return (
    <div className="min-h-screen bg-bg-base text-text-primary">
      <nav className="sticky top-0 z-50 h-12 border-b border-border-default bg-bg-raised/80 backdrop-blur-xl">
        <div className="flex h-full items-center px-4 gap-6 max-w-[1200px] mx-auto">
          <div className="flex items-center gap-2 font-semibold text-text-primary">
            <FileSpreadsheet className="w-5 h-5 text-accent" />
            <span>CSV Studio</span>
          </div>
          <div className="flex gap-1">
            {[
              { id: 'home', label: 'Home', icon: Home },
              { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'settings', label: 'Settings', icon: Settings }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors duration-150 ${
                  activeTab === tab.id 
                    ? 'bg-accent/10 text-accent' 
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-[1200px] mx-auto p-4 pt-6">
        {activeTab === 'home' && (
          <div className="space-y-6">
            {!fileName && (
              <FileUploader onFileSelect={handleFile} loading={loading} />
            )}

            {loading && (
              <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-10 bg-bg-raised rounded-md skeleton" />
                ))}
              </div>
            )}

            {fileName && !loading && (
              <>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <h2 className="text-lg font-semibold text-text-primary">{fileName}</h2>
                    <span className="text-xs text-text-secondary px-2 py-1 bg-bg-overlay rounded-full">
                      {items.length} rows
                    </span>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <button 
                      onClick={() => setShowAddForm(!showAddForm)}
                      className="flex items-center gap-2 px-3 py-1.5 text-sm bg-accent hover:bg-accent-hover text-white rounded-md transition-colors shadow-lg shadow-accent/25"
                    >
                      <Plus className="w-4 h-4" />
                      Add Row
                    </button>
                    <button 
                      onClick={() => { setItems([]); setFileName(''); setHeaders([]); }}
                      className="px-3 py-1.5 text-sm text-error hover:bg-error/10 rounded-md transition-colors"
                    >
                      Clear
                    </button>
                    <div className="h-4 w-px bg-border-default hidden sm:block" />
                    <button 
                      onClick={exportJSON}
                      className="flex items-center gap-2 px-3 py-1.5 text-sm bg-bg-raised border border-border-default hover:border-border-strong rounded-md transition-colors"
                    >
                      <FileJson className="w-4 h-4" />
                      JSON
                    </button>
                    <button 
                      onClick={exportExcel}
                      className="flex items-center gap-2 px-3 py-1.5 text-sm bg-bg-raised border border-border-default hover:border-border-strong rounded-md transition-colors"
                    >
                      <FileSpreadsheet className="w-4 h-4" />
                      Excel
                    </button>
                    <button 
                      onClick={exportYAML}
                      className="flex items-center gap-2 px-3 py-1.5 text-sm bg-bg-raised border border-border-default hover:border-border-strong rounded-md transition-colors"
                    >
                      <FileCode className="w-4 h-4" />
                      YAML
                    </button>
                  </div>
                </div>

                {showAddForm && (
                  <form onSubmit={handleSubmit} className="p-4 bg-bg-raised border border-border-default rounded-lg space-y-4 animate-in slide-in-from-top-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {headers.map(h => (
                        <div key={h}>
                          <label className="block text-xs font-medium text-text-secondary uppercase tracking-wider mb-1.5">
                            {h}
                          </label>
                          <input
                            type="text"
                            value={formData[h] || ''}
                            onChange={(e) => setFormData(prev => ({ ...prev, [h]: e.target.value }))}
                            placeholder={`Enter ${h}...`}
                            className={`w-full h-9 px-3 bg-bg-base border rounded-md text-sm text-text-primary placeholder:text-text-tertiary focus:border-accent focus:outline-none transition-colors ${
                              formErrors[h] ? 'border-error focus:border-error' : 'border-border-default'
                            }`}
                          />
                          {formErrors[h] && (
                            <p className="mt-1 text-xs text-error">{formErrors[h]}</p>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <button 
                        type="submit"
                        className="px-4 py-2 bg-accent hover:bg-accent-hover text-white text-sm font-medium rounded-md transition-colors"
                      >
                        Save Row
                      </button>
                      <button 
                        type="button"
                        onClick={() => { setShowAddForm(false); setFormErrors({}); setFormData({}); }}
                        className="px-4 py-2 text-text-secondary hover:text-text-primary text-sm transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-4">
                  <div className="relative flex-1 max-w-sm w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary" />
                    <input 
                      type="text"
                      placeholder="Search all columns..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full h-9 pl-9 pr-4 bg-bg-raised border border-border-default rounded-md text-sm text-text-primary placeholder:text-text-tertiary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-text-secondary" />
                    <span className="text-sm text-text-secondary">Sort by:</span>
                    <select 
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="h-9 px-3 bg-bg-raised border border-border-default rounded-md text-sm text-text-primary focus:border-accent focus:outline-none cursor-pointer"
                    >
                      {headers.map(h => <option key={h} value={h}>{h}</option>)}
                    </select>
                    <button 
                      onClick={() => setSortDirection(d => d === 'asc' ? 'desc' : 'asc')}
                      className="h-9 px-3 bg-bg-raised border border-border-default rounded-md text-sm hover:bg-bg-hover transition-colors"
                    >
                      {sortDirection === 'asc' ? '↑' : '↓'}
                    </button>
                  </div>
                </div>

                {filteredItems.length === 0 ? (
                  <div className="text-center py-12 bg-bg-raised rounded-lg border border-border-default">
                    <Search className="w-8 h-8 mx-auto mb-3 text-text-tertiary" />
                    <p className="text-sm text-text-secondary">No results found</p>
                    {searchQuery && (
                      <button 
                        onClick={() => setSearchQuery('')}
                        className="mt-2 text-sm text-accent hover:underline"
                      >
                        Clear search
                      </button>
                    )}
                  </div>
                ) : (
                  <DataTable 
                    items={filteredItems}
                    headers={headers}
                    onUpdateCell={handleUpdateCell}
                    onDeleteRow={handleDeleteRow}
                    sortBy={sortBy}
                    sortDirection={sortDirection}
                    onSort={handleSort}
                  />
                )}
              </>
            )}

            {!fileName && !loading && items.length === 0 && (
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { title: 'Privacy First', desc: 'All processing happens in your browser. No data leaves your device.' },
                  { title: 'Edit & Validate', desc: 'Click any cell to edit inline. Real-time validation ensures data integrity.' },
                  { title: 'Export Anywhere', desc: 'Convert to JSON, Excel, or YAML with one click.' }
                ].map((feature, i) => (
                  <div key={i} className="p-4 bg-bg-raised border border-border-default rounded-lg hover:border-border-strong transition-colors">
                    <h3 className="font-medium text-text-primary mb-1">{feature.title}</h3>
                    <p className="text-sm text-text-secondary leading-relaxed">{feature.desc}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-text-primary">Data Overview</h2>
            {stats ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <StatsCard title="Total Records" value={stats.total} subtitle="Active rows in dataset" />
                  <StatsCard title="Departments" value={stats.departments} subtitle="Unique departments" accent />
                  <StatsCard title="Active Employees" value={stats.activeCount} subtitle={`${Math.round((stats.activeCount / stats.total) * 100)}% of total`} />
                  <StatsCard title="Avg Salary" value={`$${stats.avgSalary.toLocaleString()}`} subtitle="Annual compensation" />
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div className="p-4 bg-bg-raised border border-border-default rounded-lg">
                    <h3 className="font-medium text-text-primary mb-4">Department Breakdown</h3>
                    <div className="space-y-3">
                      {Array.from(new Set(items.map(i => i.department))).map(dept => {
                        const count = items.filter(i => i.department === dept).length;
                        const percentage = Math.round((count / items.length) * 100);
                        return (
                          <div key={String(dept)} className="flex items-center justify-between">
                            <span className="text-sm text-text-secondary">{dept}</span>
                            <div className="flex items-center gap-3 flex-1 mx-4">
                              <div className="flex-1 h-2 bg-bg-overlay rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-accent rounded-full transition-all duration-500"
                                  style={{ width: `${percentage}%` }}
                                />
                              </div>
                              <span className="text-xs text-text-tertiary w-8 text-right">{percentage}%</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  
                  <div className="p-4 bg-bg-raised border border-border-default rounded-lg">
                    <h3 className="font-medium text-text-primary mb-4">Recent Activity</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-sm">
                        <div className="w-2 h-2 rounded-full bg-success" />
                        <span className="text-text-secondary flex-1">Data imported from {fileName}</span>
                        <span className="text-text-tertiary text-xs">Just now</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <div className="w-2 h-2 rounded-full bg-accent" />
                        <span className="text-text-secondary flex-1">{items.length} rows loaded into memory</span>
                        <span className="text-text-tertiary text-xs">Just now</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <div className="w-2 h-2 rounded-full bg-warning" />
                        <span className="text-text-secondary flex-1">Auto-saved to localStorage</span>
                        <span className="text-text-tertiary text-xs">Ongoing</span>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="text-center py-12 bg-bg-raised border border-border-default rounded-lg">
                <LayoutDashboard className="w-8 h-8 mx-auto mb-3 text-text-tertiary" />
                <p className="text-sm text-text-secondary">No data loaded yet</p>
                <button 
                  onClick={() => setActiveTab('home')}
                  className="mt-3 px-4 py-2 bg-accent hover:bg-accent-hover text-white text-sm font-medium rounded-md transition-colors"
                >
                  Upload CSV
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-md space-y-6">
            <h2 className="text-lg font-semibold text-text-primary">Settings</h2>
            
            <div className="p-4 bg-bg-raised border border-border-default rounded-lg space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">Display Name</label>
                <input 
                  type="text"
                  value={userName}
                  onChange={(e) => {
                    setUserName(e.target.value);
                    localStorage.setItem('userName', e.target.value);
                  }}
                  placeholder="e.g., Sarah Chen"
                  className="w-full h-9 px-3 bg-bg-base border border-border-default rounded-md text-sm text-text-primary placeholder:text-text-tertiary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all"
                />
              </div>

              <div className="flex items-center justify-between py-2 border-t border-border-default">
                <div>
                  <p className="text-sm font-medium text-text-primary">Dark Mode</p>
                  <p className="text-xs text-text-secondary">Optimized for low-light environments</p>
                </div>
                <button 
                  onClick={() => setDarkMode(!darkMode)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${darkMode ? 'bg-accent' : 'bg-bg-overlay'}`}
                >
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${darkMode ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
              </div>
            </div>

            <div className="p-4 bg-bg-raised border border-border-default rounded-lg space-y-3">
              <h3 className="font-medium text-text-primary">Data Management</h3>
              <button 
                onClick={() => {
                  const exportData = { headers, items, exportedAt: new Date().toISOString(), exportedBy: userName };
                  navigator.clipboard.writeText(JSON.stringify(exportData, null, 2));
                  showToast('Full dataset copied to clipboard');
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-bg-base border border-border-default hover:border-border-strong rounded-md text-sm text-text-primary transition-colors"
              >
                <Download className="w-4 h-4" />
                Export Session Data
              </button>
              <button 
                onClick={() => {
                  if (confirm('Clear all data? This cannot be undone.')) {
                    setItems([]);
                    setHeaders([]);
                    setFileName('');
                    localStorage.removeItem('csvItems');
                    localStorage.removeItem('csvHeaders');
                    localStorage.removeItem('csvFileName');
                    showToast('All data cleared');
                  }
                }}
                className="w-full px-4 py-2 text-sm text-error hover:bg-error/10 rounded-md transition-colors border border-transparent hover:border-error/20"
              >
                Clear All Data
              </button>
            </div>

            <div className="p-4 bg-bg-raised border border-border-default rounded-lg">
              <h3 className="font-medium text-text-primary mb-2">About</h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                CSV Studio processes all data locally in your browser. No information is sent to any server, ensuring complete privacy for sensitive data analysis.
              </p>
            </div>
          </div>
        )}
      </main>

      <div className="fixed bottom-4 right-4 space-y-2 z-50 pointer-events-none">
        {toasts.map(toast => (
          <div 
            key={toast.id}
            className={`flex items-center gap-2 px-4 py-3 rounded-lg shadow-lg text-sm font-medium pointer-events-auto animate-in slide-in-from-bottom-2 duration-200 ${
              toast.type === 'error' ? 'bg-error text-white' : 'bg-bg-overlay text-text-primary border border-border-default'
            }`}
          >
            {toast.type === 'success' ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
            {toast.message}
          </div>
        ))}
      </div>
    </div>
  );
}