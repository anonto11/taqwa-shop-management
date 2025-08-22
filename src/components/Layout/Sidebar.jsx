import React from 'react';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  TrendingUp, 
  Receipt, 
  BarChart3 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '../../contexts/AppContext';

const navigationItems = [
  { key: 'dashboard', icon: LayoutDashboard, href: '#dashboard' },
  { key: 'products', icon: Package, href: '#products' },
  { key: 'purchases', icon: ShoppingCart, href: '#purchases' },
  { key: 'sales', icon: TrendingUp, href: '#sales' },
  { key: 'expenses', icon: Receipt, href: '#expenses' },
  { key: 'reports', icon: BarChart3, href: '#reports' }
];

export function Sidebar({ activeTab, setActiveTab }) {
  const { t } = useApp();

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border">
      <nav className="p-4 space-y-2">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.key;
          
          return (
            <Button
              key={item.key}
              variant={isActive ? "default" : "ghost"}
              className={`w-full justify-start ${
                isActive 
                  ? 'bg-sidebar-primary text-sidebar-primary-foreground' 
                  : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
              }`}
              onClick={() => setActiveTab(item.key)}
            >
              <Icon className="mr-3 h-4 w-4" />
              {t(item.key)}
            </Button>
          );
        })}
      </nav>
    </aside>
  );
}

