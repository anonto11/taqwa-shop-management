import React from 'react';
import { DataTable } from './DataTable';
import { useApp } from '../../contexts/AppContext';
import { formatCurrency } from '../../lib/translations';

export function ExpensesTable() {
  const { state, dispatch, ActionTypes, t } = useApp();

  const expenseCategories = [
    { value: 'rent', label: 'Rent' },
    { value: 'utilities', label: 'Utilities' },
    { value: 'salary', label: 'Salary' },
    { value: 'transport', label: 'Transport' },
    { value: 'marketing', label: 'Marketing' },
    { value: 'maintenance', label: 'Maintenance' },
    { value: 'office_supplies', label: 'Office Supplies' },
    { value: 'insurance', label: 'Insurance' },
    { value: 'tax', label: 'Tax' },
    { value: 'other', label: 'Other' }
  ];

  const columns = [
    {
      key: 'date',
      label: t('date'),
      type: 'date'
    },
    {
      key: 'category',
      label: t('category'),
      type: 'select',
      options: expenseCategories
    },
    {
      key: 'amount',
      label: t('amount'),
      type: 'number',
      render: (value) => formatCurrency(value || 0, state.language)
    },
    {
      key: 'note',
      label: t('note'),
      type: 'text'
    }
  ];

  const newRowTemplate = {
    date: new Date().toISOString().split('T')[0],
    category: '',
    amount: 0,
    note: ''
  };

  const handleAdd = (expense) => {
    dispatch({ type: ActionTypes.ADD_EXPENSE, payload: expense });
  };

  const handleEdit = (expense) => {
    dispatch({ type: ActionTypes.UPDATE_EXPENSE, payload: expense });
  };

  const handleDelete = (id) => {
    dispatch({ type: ActionTypes.DELETE_EXPENSE, payload: id });
  };

  const totalExpenses = state.expenses.reduce((sum, e) => sum + (e.amount || 0), 0);

  // Group expenses by category for summary
  const expensesByCategory = state.expenses.reduce((acc, expense) => {
    const category = expense.category || 'other';
    acc[category] = (acc[category] || 0) + (expense.amount || 0);
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-foreground">{t('expenses')}</h2>
        <div className="text-right">
          <div className="text-sm text-muted-foreground">{t('totalExpenses')}</div>
          <div className="text-2xl font-bold text-red-600">
            {formatCurrency(totalExpenses, state.language)}
          </div>
        </div>
      </div>

      {/* Expense Summary by Category */}
      {Object.keys(expensesByCategory).length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {Object.entries(expensesByCategory).map(([category, amount]) => {
            const categoryLabel = expenseCategories.find(c => c.value === category)?.label || category;
            return (
              <div key={category} className="p-3 border rounded-lg bg-card">
                <div className="text-sm text-muted-foreground">{categoryLabel}</div>
                <div className="font-medium">{formatCurrency(amount, state.language)}</div>
              </div>
            );
          })}
        </div>
      )}
      
      <DataTable
        title={`${t('expenses')} (${state.expenses.length} entries)`}
        data={state.expenses}
        columns={columns}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        newRowTemplate={newRowTemplate}
        showTotal={true}
        totalField="amount"
      />
    </div>
  );
}

