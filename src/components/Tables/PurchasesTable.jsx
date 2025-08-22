import React from 'react';
import { DataTable } from './DataTable';
import { useApp } from '../../contexts/AppContext';
import { formatCurrency } from '../../lib/translations';

export function PurchasesTable() {
  const { state, dispatch, ActionTypes, t } = useApp();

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
      key: 'unitCost',
      label: t('unitCost'),
      type: 'number',
      render: (value) => formatCurrency(value || 0, state.language)
    },
    {
      key: 'supplier',
      label: t('supplier'),
      type: 'text'
    },
    {
      key: 'lineTotal',
      label: t('total'),
      type: 'currency',
      render: (value, row) => {
        const total = (row.quantity || 0) * (row.unitCost || 0);
        return formatCurrency(total, state.language);
      }
    }
  ];

  const newRowTemplate = {
    date: new Date().toISOString().split('T')[0],
    sku: '',
    quantity: 0,
    unitCost: 0,
    supplier: ''
  };

  const handleAdd = (purchase) => {
    const lineTotal = purchase.quantity * purchase.unitCost;
    const purchaseWithTotal = { ...purchase, lineTotal };
    dispatch({ type: ActionTypes.ADD_PURCHASE, payload: purchaseWithTotal });
  };

  const handleEdit = (purchase) => {
    const lineTotal = purchase.quantity * purchase.unitCost;
    const purchaseWithTotal = { ...purchase, lineTotal };
    dispatch({ type: ActionTypes.UPDATE_PURCHASE, payload: purchaseWithTotal });
  };

  const handleDelete = (id) => {
    dispatch({ type: ActionTypes.DELETE_PURCHASE, payload: id });
  };

  const totalPurchases = state.purchases.reduce((sum, p) => sum + (p.quantity * p.unitCost), 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-foreground">{t('purchases')}</h2>
        <div className="text-right">
          <div className="text-sm text-muted-foreground">{t('totalPurchase')}</div>
          <div className="text-2xl font-bold text-blue-600">
            {formatCurrency(totalPurchases, state.language)}
          </div>
        </div>
      </div>
      
      <DataTable
        title={`${t('purchases')} (${state.purchases.length} entries)`}
        data={state.purchases}
        columns={columns}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        newRowTemplate={newRowTemplate}
        showTotal={true}
        totalField="lineTotal"
      />
    </div>
  );
}

