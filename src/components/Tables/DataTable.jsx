import React, { useState } from 'react';
import { Edit, Trash2, Plus, Save, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useApp } from '../../contexts/AppContext';
import { formatCurrency } from '../../lib/translations';

export function DataTable({ 
  title, 
  data, 
  columns, 
  onAdd, 
  onEdit, 
  onDelete, 
  showTotal = false,
  totalField = null,
  newRowTemplate = {}
}) {
  const { t, state } = useApp();
  const [editingId, setEditingId] = useState(null);
  const [editingData, setEditingData] = useState({});
  const [isAdding, setIsAdding] = useState(false);
  const [newRowData, setNewRowData] = useState(newRowTemplate);

  const handleEdit = (row) => {
    setEditingId(row.id);
    setEditingData({ ...row });
  };

  const handleSave = () => {
    onEdit(editingData);
    setEditingId(null);
    setEditingData({});
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditingData({});
  };

  const handleAddNew = () => {
    setIsAdding(true);
    setNewRowData({ ...newRowTemplate, id: Date.now() });
  };

  const handleSaveNew = () => {
    onAdd(newRowData);
    setIsAdding(false);
    setNewRowData(newRowTemplate);
  };

  const handleCancelNew = () => {
    setIsAdding(false);
    setNewRowData(newRowTemplate);
  };

  const handleInputChange = (field, value, isNewRow = false) => {
    if (isNewRow) {
      setNewRowData(prev => ({ ...prev, [field]: value }));
    } else {
      setEditingData(prev => ({ ...prev, [field]: value }));
    }
  };

  const renderCell = (row, column, isEditing = false, isNewRow = false) => {
    const value = isNewRow ? newRowData[column.key] : (isEditing ? editingData[column.key] : row[column.key]);
    
    if (isEditing || isNewRow) {
      if (column.type === 'select') {
        return (
          <select
            className="w-full px-2 py-1 text-sm border rounded focus:outline-none focus:ring-2 focus:ring-primary"
            value={value || ''}
            onChange={(e) => handleInputChange(column.key, e.target.value, isNewRow)}
          >
            <option value="">Select...</option>
            {column.options?.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );
      } else if (column.type === 'number') {
        return (
          <input
            type="number"
            step="0.01"
            className="w-full px-2 py-1 text-sm border rounded focus:outline-none focus:ring-2 focus:ring-primary"
            value={value || ''}
            onChange={(e) => handleInputChange(column.key, parseFloat(e.target.value) || 0, isNewRow)}
          />
        );
      } else if (column.type === 'date') {
        return (
          <input
            type="date"
            className="w-full px-2 py-1 text-sm border rounded focus:outline-none focus:ring-2 focus:ring-primary"
            value={value || ''}
            onChange={(e) => handleInputChange(column.key, e.target.value, isNewRow)}
          />
        );
      } else {
        return (
          <input
            type="text"
            className="w-full px-2 py-1 text-sm border rounded focus:outline-none focus:ring-2 focus:ring-primary"
            value={value || ''}
            onChange={(e) => handleInputChange(column.key, e.target.value, isNewRow)}
          />
        );
      }
    }

    // Display mode
    if (column.render) {
      return column.render(value, row);
    }

    if (column.type === 'currency') {
      return formatCurrency(value || 0, state.language);
    }

    if (column.type === 'number') {
      return (value || 0).toLocaleString();
    }

    return value || '';
  };

  const calculateTotal = () => {
    if (!showTotal || !totalField) return 0;
    return data.reduce((sum, row) => sum + (row[totalField] || 0), 0);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>{title}</CardTitle>
        <Button onClick={handleAddNew} size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Add New
        </Button>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b bg-muted/50">
                {columns.map((column) => (
                  <th key={column.key} className="text-left p-3 font-medium text-sm">
                    {column.label}
                  </th>
                ))}
                <th className="text-left p-3 font-medium text-sm w-24">Actions</th>
              </tr>
            </thead>
            <tbody>
              {/* New row form */}
              {isAdding && (
                <tr className="border-b bg-blue-50 dark:bg-blue-900/20">
                  {columns.map((column) => (
                    <td key={column.key} className="p-2">
                      {renderCell(null, column, false, true)}
                    </td>
                  ))}
                  <td className="p-2">
                    <div className="flex space-x-1">
                      <Button size="sm" variant="ghost" onClick={handleSaveNew}>
                        <Save className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="ghost" onClick={handleCancelNew}>
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  </td>
                </tr>
              )}
              
              {/* Data rows */}
              {data.map((row) => (
                <tr key={row.id} className="border-b hover:bg-muted/50">
                  {columns.map((column) => (
                    <td key={column.key} className="p-2">
                      {renderCell(row, column, editingId === row.id)}
                    </td>
                  ))}
                  <td className="p-2">
                    {editingId === row.id ? (
                      <div className="flex space-x-1">
                        <Button size="sm" variant="ghost" onClick={handleSave}>
                          <Save className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="ghost" onClick={handleCancel}>
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    ) : (
                      <div className="flex space-x-1">
                        <Button size="sm" variant="ghost" onClick={() => handleEdit(row)}>
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => onDelete(row.id)}>
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              
              {/* Total row */}
              {showTotal && totalField && (
                <tr className="border-t-2 bg-muted font-medium">
                  <td colSpan={columns.length - 1} className="p-3 text-right">
                    {t('total')}:
                  </td>
                  <td className="p-3">
                    {formatCurrency(calculateTotal(), state.language)}
                  </td>
                  <td className="p-3"></td>
                </tr>
              )}
            </tbody>
          </table>
          
          {data.length === 0 && !isAdding && (
            <div className="text-center py-8 text-muted-foreground">
              No data available. Click "Add New" to get started.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

