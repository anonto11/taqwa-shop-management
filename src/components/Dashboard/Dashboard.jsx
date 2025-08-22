import React from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Package, 
  Plus,
  ShoppingCart,
  Receipt
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { KPICard } from './KPICard';
import { DateFilter } from './DateFilter';
import { useApp } from '../../contexts/AppContext';
import { formatCurrency } from '../../lib/translations';

export function Dashboard({ setActiveTab }) {
  const { state, t, calculateKPIs } = useApp();
  const kpis = calculateKPIs();

  // Sample chart data - in a real app, this would be calculated from actual data
  const chartData = [
    { name: 'Jan', sales: 4000, expenses: 2400 },
    { name: 'Feb', sales: 3000, expenses: 1398 },
    { name: 'Mar', sales: 2000, expenses: 9800 },
    { name: 'Apr', sales: 2780, expenses: 3908 },
    { name: 'May', sales: 1890, expenses: 4800 },
    { name: 'Jun', sales: 2390, expenses: 3800 }
  ];

  const quickActions = [
    {
      key: 'newPurchase',
      icon: ShoppingCart,
      color: 'blue',
      action: () => setActiveTab('purchases')
    },
    {
      key: 'newSale',
      icon: TrendingUp,
      color: 'green',
      action: () => setActiveTab('sales')
    },
    {
      key: 'newExpense',
      icon: Receipt,
      color: 'red',
      action: () => setActiveTab('expenses')
    },
    {
      key: 'newProduct',
      icon: Package,
      color: 'purple',
      action: () => setActiveTab('products')
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-foreground">{t('dashboard')}</h2>
        <DateFilter />
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title={t('totalPurchase')}
          value={kpis.totalPurchase}
          icon={ShoppingCart}
          color="blue"
        />
        <KPICard
          title={t('totalSales')}
          value={kpis.totalSales}
          icon={TrendingUp}
          color="green"
        />
        <KPICard
          title={t('totalExpenses')}
          value={kpis.totalExpenses}
          icon={TrendingDown}
          color="red"
        />
        <KPICard
          title={kpis.netProfit >= 0 ? t('netProfit') : t('totalLoss')}
          value={Math.abs(kpis.netProfit)}
          icon={kpis.netProfit >= 0 ? TrendingUp : TrendingDown}
          color={kpis.netProfit >= 0 ? 'green' : 'red'}
        />
      </div>

      {/* Secondary KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <KPICard
          title={t('inventoryValue')}
          value={kpis.totalInventoryValue}
          icon={Package}
          color="indigo"
        />
        <KPICard
          title={t('totalProfit')}
          value={kpis.grossProfit}
          icon={DollarSign}
          color="orange"
        />
      </div>

      {/* Chart and Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales vs Expenses Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>{t('sales')} vs {t('expenses')}</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="sales" 
                  stroke="#10b981" 
                  strokeWidth={2}
                  name={t('sales')}
                />
                <Line 
                  type="monotone" 
                  dataKey="expenses" 
                  stroke="#ef4444" 
                  strokeWidth={2}
                  name={t('expenses')}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Button
                  key={action.key}
                  variant="outline"
                  className="w-full justify-start"
                  onClick={action.action}
                >
                  <Icon className="mr-2 h-4 w-4" />
                  {t(action.key)}
                </Button>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {/* Stock Summary */}
      {kpis.stockData.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>{t('currentStock')} Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {kpis.stockData.slice(0, 6).map((product) => (
                <div key={product.id} className="p-3 border rounded-lg">
                  <div className="font-medium">{product.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {t('currentStock')}: {product.currentStock} {product.unit}
                  </div>
                  <div className="text-sm">
                    Value: {formatCurrency(product.inventoryValue, state.language)}
                  </div>
                  {product.currentStock <= 5 && (
                    <div className="text-xs text-red-600 mt-1">
                      {product.currentStock === 0 ? t('outOfStock') : t('lowStock')}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

