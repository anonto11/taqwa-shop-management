import React from 'react';
import { Layout } from './Layout/Layout';
import { Dashboard } from './Dashboard/Dashboard';
import { ProductsTable } from './Tables/ProductsTable';
import { PurchasesTable } from './Tables/PurchasesTable';
import { SalesTable } from './Tables/SalesTable';
import { ExpensesTable } from './Tables/ExpensesTable';

export function MainApp() {
  const renderContent = (activeTab, setActiveTab) => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard setActiveTab={setActiveTab} />;
      case 'products':
        return <ProductsTable />;
      case 'purchases':
        return <PurchasesTable />;
      case 'sales':
        return <SalesTable />;
      case 'expenses':
        return <ExpensesTable />;
      case 'reports':
        return <div className="text-center py-8">Reports section coming soon...</div>;
      default:
        return <Dashboard setActiveTab={setActiveTab} />;
    }
  };

  return (
    <Layout>
      {renderContent}
    </Layout>
  );
}

