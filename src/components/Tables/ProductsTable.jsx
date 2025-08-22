import React from 'react';
import { DataTable } from './DataTable';
import { useApp } from '../../contexts/AppContext';
import { formatCurrency } from '../../lib/translations';

export function ProductsTable() {
  const { state, dispatch, ActionTypes, t, calculateKPIs } = useApp();
  const kpis = calculateKPIs();

  const columns = [
    {
      key: 'sku',
      label: t('sku'),
      type: 'text'
    },
    {
      key: 'name',
      label: t('name'),
      type: 'text'
    },
    {
      key: 'unit',
      label: t('unit'),
      type: 'select',
      options: [
        { value: 'pcs', label: 'Pieces' },
        { value: 'kg', label: 'Kilogram' },
        { value: 'ltr', label: 'Liter' },
        { value: 'box', label: 'Box' },
        { value: 'pack', label: 'Pack' }
      ]
    },
    {
      key: 'openingStock',
      label: t('openingStock'),
      type: 'number'
    },
    {
      key: 'openingCost',
      label: t('openingCost'),
      type: 'number',
      render: (value) => formatCurrency(value || 0, state.language)
    },
    {
      key: 'currentStock',
      label: t('currentStock'),
      type: 'number',
      render: (value, row) => {
        const stockInfo = kpis.stockData.find(s => s.id === row.id);
        const currentStock = stockInfo?.currentStock || 0;
        const color = currentStock <= 5 ? (currentStock === 0 ? 'text-red-600' : 'text-orange-600') : 'text-foreground';
        return <span className={color}>{currentStock}</span>;
      }
    },
    {
      key: 'avgCost',
      label: t('avgCost'),
      type: 'number',
      render: (value, row) => {
        // Calculate average cost based on purchases
        const purchases = state.purchases.filter(p => p.sku === row.sku);
        if (purchases.length === 0) {
          return formatCurrency(row.openingCost || 0, state.language);
        }
        
        const totalCost = purchases.reduce((sum, p) => sum + (p.quantity * p.unitCost), 0);
        const totalQty = purchases.reduce((sum, p) => sum + p.quantity, 0);
        const avgCost = totalQty > 0 ? totalCost / totalQty : (row.openingCost || 0);
        
        return formatCurrency(avgCost, state.language);
      }
    }
  ];

  const newRowTemplate = {
    sku: '',
    name: '',
    unit: 'pcs',
    openingStock: 0,
    openingCost: 0
  };

  const handleAdd = (product) => {
    dispatch({ type: ActionTypes.ADD_PRODUCT, payload: product });
  };

  const handleEdit = (product) => {
    dispatch({ type: ActionTypes.UPDATE_PRODUCT, payload: product });
  };

  const handleDelete = (id) => {
    dispatch({ type: ActionTypes.DELETE_PRODUCT, payload: id });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-foreground">{t('products')}</h2>
      </div>
      
      <DataTable
        title={`${t('products')} (${state.products.length} items)`}
        data={state.products}
        columns={columns}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        newRowTemplate={newRowTemplate}
      />
    </div>
  );
}

