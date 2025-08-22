import React from 'react';
import { DataTable } from './DataTable';
import { useApp } from '../../contexts/AppContext';
import { formatCurrency } from '../../lib/translations';

export function SalesTable() {
  const { state, dispatch, ActionTypes, t, calculateKPIs } = useApp();
  const kpis = calculateKPIs();

  const columns = [
    {
      key: 'date',
      label: t('date'),
      type: 'date'
    },
    {
      key: 'sku',
      label: t('sku'),
      type: 'select',
      options: state.products.map(p => ({ value: p.sku, label: `${p.sku} - ${p.name}` }))
    },
    {
      key: 'quantity',
      label: t('quantity'),
      type: 'number'
    },
    {
      key: 'unitPrice',
      label: t('unitPrice'),
      type: 'number',
      render: (value) => formatCurrency(value || 0, state.language)
    },
    {
      key: 'customer',
      label: t('customer'),
      type: 'text'
    },
    {
      key: 'revenue',
      label: t('revenue'),
      type: 'currency',
      render: (value, row) => {
        const revenue = (row.quantity || 0) * (row.unitPrice || 0);
        return formatCurrency(revenue, state.language);
      }
    },
    {
      key: 'cogs',
      label: t('cogs'),
      type: 'currency',
      render: (value, row) => {
        // Calculate COGS based on average cost
        const product = state.products.find(p => p.sku === row.sku);
        if (!product) return formatCurrency(0, state.language);
        
        const purchases = state.purchases.filter(p => p.sku === row.sku);
        let avgCost = product.openingCost || 0;
        
        if (purchases.length > 0) {
          const totalCost = purchases.reduce((sum, p) => sum + (p.quantity * p.unitCost), 0);
          const totalQty = purchases.reduce((sum, p) => sum + p.quantity, 0);
          avgCost = totalQty > 0 ? totalCost / totalQty : avgCost;
        }
        
        const cogs = (row.quantity || 0) * avgCost;
        return formatCurrency(cogs, state.language);
      }
    },
    {
      key: 'profit',
      label: t('profit'),
      type: 'currency',
      render: (value, row) => {
        const revenue = (row.quantity || 0) * (row.unitPrice || 0);
        
        // Calculate COGS
        const product = state.products.find(p => p.sku === row.sku);
        if (!product) return formatCurrency(revenue, state.language);
        
        const purchases = state.purchases.filter(p => p.sku === row.sku);
        let avgCost = product.openingCost || 0;
        
        if (purchases.length > 0) {
          const totalCost = purchases.reduce((sum, p) => sum + (p.quantity * p.unitCost), 0);
          const totalQty = purchases.reduce((sum, p) => sum + p.quantity, 0);
          avgCost = totalQty > 0 ? totalCost / totalQty : avgCost;
        }
        
        const cogs = (row.quantity || 0) * avgCost;
        const profit = revenue - cogs;
        
        return (
          <span className={profit >= 0 ? 'text-green-600' : 'text-red-600'}>
            {formatCurrency(profit, state.language)}
          </span>
        );
      }
    }
  ];

  const newRowTemplate = {
    date: new Date().toISOString().split('T')[0],
    sku: '',
    quantity: 0,
    unitPrice: 0,
    customer: ''
  };

  const validateStock = (sale) => {
    const stockInfo = kpis.stockData.find(s => s.sku === sale.sku);
    const currentStock = stockInfo?.currentStock || 0;
    
    if (sale.quantity > currentStock) {
      alert(t('stockWarning'));
      return false;
    }
    return true;
  };

  const calculateSaleDetails = (sale) => {
    const revenue = sale.quantity * sale.unitPrice;
    
    // Calculate COGS
    const product = state.products.find(p => p.sku === sale.sku);
    let avgCost = product?.openingCost || 0;
    
    if (product) {
      const purchases = state.purchases.filter(p => p.sku === sale.sku);
      if (purchases.length > 0) {
        const totalCost = purchases.reduce((sum, p) => sum + (p.quantity * p.unitCost), 0);
        const totalQty = purchases.reduce((sum, p) => sum + p.quantity, 0);
        avgCost = totalQty > 0 ? totalCost / totalQty : avgCost;
      }
    }
    
    const cogs = sale.quantity * avgCost;
    const profit = revenue - cogs;
    
    return { ...sale, revenue, cogs, profit };
  };

  const handleAdd = (sale) => {
    if (!validateStock(sale)) return;
    
    const saleWithDetails = calculateSaleDetails(sale);
    dispatch({ type: ActionTypes.ADD_SALE, payload: saleWithDetails });
  };

  const handleEdit = (sale) => {
    // For editing, we need to check stock considering the original sale quantity
    const originalSale = state.sales.find(s => s.id === sale.id);
    const stockInfo = kpis.stockData.find(s => s.sku === sale.sku);
    const currentStock = stockInfo?.currentStock || 0;
    const availableStock = currentStock + (originalSale?.quantity || 0);
    
    if (sale.quantity > availableStock) {
      alert(t('stockWarning'));
      return;
    }
    
    const saleWithDetails = calculateSaleDetails(sale);
    dispatch({ type: ActionTypes.UPDATE_SALE, payload: saleWithDetails });
  };

  const handleDelete = (id) => {
    dispatch({ type: ActionTypes.DELETE_SALE, payload: id });
  };

  const totalRevenue = state.sales.reduce((sum, s) => sum + (s.revenue || 0), 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-foreground">{t('sales')}</h2>
        <div className="text-right">
          <div className="text-sm text-muted-foreground">{t('totalSales')}</div>
          <div className="text-2xl font-bold text-green-600">
            {formatCurrency(totalRevenue, state.language)}
          </div>
        </div>
      </div>
      
      <DataTable
        title={`${t('sales')} (${state.sales.length} entries)`}
        data={state.sales}
        columns={columns}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        newRowTemplate={newRowTemplate}
        showTotal={true}
        totalField="revenue"
      />
    </div>
  );
}

