import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { translations } from '../lib/translations';

// Initial state
const initialState = {
  language: 'bn', // Default to Bangla
  theme: 'light',
  products: [],
  purchases: [],
  sales: [],
  expenses: [],
  dateFilter: 'today',
  customDateRange: { start: null, end: null }
};

// Action types
const ActionTypes = {
  SET_LANGUAGE: 'SET_LANGUAGE',
  SET_THEME: 'SET_THEME',
  SET_DATE_FILTER: 'SET_DATE_FILTER',
  SET_CUSTOM_DATE_RANGE: 'SET_CUSTOM_DATE_RANGE',
  ADD_PRODUCT: 'ADD_PRODUCT',
  UPDATE_PRODUCT: 'UPDATE_PRODUCT',
  DELETE_PRODUCT: 'DELETE_PRODUCT',
  ADD_PURCHASE: 'ADD_PURCHASE',
  UPDATE_PURCHASE: 'UPDATE_PURCHASE',
  DELETE_PURCHASE: 'DELETE_PURCHASE',
  ADD_SALE: 'ADD_SALE',
  UPDATE_SALE: 'UPDATE_SALE',
  DELETE_SALE: 'DELETE_SALE',
  ADD_EXPENSE: 'ADD_EXPENSE',
  UPDATE_EXPENSE: 'UPDATE_EXPENSE',
  DELETE_EXPENSE: 'DELETE_EXPENSE',
  LOAD_DATA: 'LOAD_DATA',
  IMPORT_DATA: 'IMPORT_DATA'
};

// Reducer function
function appReducer(state, action) {
  switch (action.type) {
    case ActionTypes.SET_LANGUAGE:
      return { ...state, language: action.payload };
    case ActionTypes.SET_THEME:
      return { ...state, theme: action.payload };
    case ActionTypes.SET_DATE_FILTER:
      return { ...state, dateFilter: action.payload };
    case ActionTypes.SET_CUSTOM_DATE_RANGE:
      return { ...state, customDateRange: action.payload };
    case ActionTypes.ADD_PRODUCT:
      return { ...state, products: [...state.products, action.payload] };
    case ActionTypes.UPDATE_PRODUCT:
      return {
        ...state,
        products: state.products.map(p => p.id === action.payload.id ? action.payload : p)
      };
    case ActionTypes.DELETE_PRODUCT:
      return {
        ...state,
        products: state.products.filter(p => p.id !== action.payload)
      };
    case ActionTypes.ADD_PURCHASE:
      return { ...state, purchases: [...state.purchases, action.payload] };
    case ActionTypes.UPDATE_PURCHASE:
      return {
        ...state,
        purchases: state.purchases.map(p => p.id === action.payload.id ? action.payload : p)
      };
    case ActionTypes.DELETE_PURCHASE:
      return {
        ...state,
        purchases: state.purchases.filter(p => p.id !== action.payload)
      };
    case ActionTypes.ADD_SALE:
      return { ...state, sales: [...state.sales, action.payload] };
    case ActionTypes.UPDATE_SALE:
      return {
        ...state,
        sales: state.sales.map(s => s.id === action.payload.id ? action.payload : s)
      };
    case ActionTypes.DELETE_SALE:
      return {
        ...state,
        sales: state.sales.filter(s => s.id !== action.payload)
      };
    case ActionTypes.ADD_EXPENSE:
      return { ...state, expenses: [...state.expenses, action.payload] };
    case ActionTypes.UPDATE_EXPENSE:
      return {
        ...state,
        expenses: state.expenses.map(e => e.id === action.payload.id ? action.payload : e)
      };
    case ActionTypes.DELETE_EXPENSE:
      return {
        ...state,
        expenses: state.expenses.filter(e => e.id !== action.payload)
      };
    case ActionTypes.LOAD_DATA:
      return { ...state, ...action.payload };
    case ActionTypes.IMPORT_DATA:
      return { ...state, ...action.payload };
    default:
      return state;
  }
}

// Create context
const AppContext = createContext();

// Context provider component
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('stationery-shop-data');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        dispatch({ type: ActionTypes.LOAD_DATA, payload: parsedData });
      } catch (error) {
        console.error('Error loading saved data:', error);
      }
    }
  }, []);

  // Save data to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('stationery-shop-data', JSON.stringify(state));
  }, [state]);

  // Helper function to get translated text
  const t = (key) => {
    return translations[key]?.[state.language] || key;
  };

  // Calculate KPIs
  const calculateKPIs = () => {
    const now = new Date();
    let startDate, endDate;

    // Determine date range based on filter
    switch (state.dateFilter) {
      case 'today':
        startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        endDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
        break;
      case 'thisMonth':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        endDate = new Date(now.getFullYear(), now.getMonth() + 1, 1);
        break;
      case 'custom':
        startDate = state.customDateRange.start ? new Date(state.customDateRange.start) : new Date(0);
        endDate = state.customDateRange.end ? new Date(state.customDateRange.end) : new Date();
        break;
      default:
        startDate = new Date(0);
        endDate = new Date();
    }

    // Filter data by date range
    const filteredPurchases = state.purchases.filter(p => {
      const date = new Date(p.date);
      return date >= startDate && date < endDate;
    });

    const filteredSales = state.sales.filter(s => {
      const date = new Date(s.date);
      return date >= startDate && date < endDate;
    });

    const filteredExpenses = state.expenses.filter(e => {
      const date = new Date(e.date);
      return date >= startDate && date < endDate;
    });

    // Calculate totals
    const totalPurchase = filteredPurchases.reduce((sum, p) => sum + (p.quantity * p.unitCost), 0);
    const totalSales = filteredSales.reduce((sum, s) => sum + (s.quantity * s.unitPrice), 0);
    const totalCOGS = filteredSales.reduce((sum, s) => sum + (s.cogs || 0), 0);
    const totalExpenses = filteredExpenses.reduce((sum, e) => sum + e.amount, 0);
    const grossProfit = totalSales - totalCOGS;
    const netProfit = grossProfit - totalExpenses;

    // Calculate current stock and inventory value
    const stockData = state.products.map(product => {
      const purchased = state.purchases
        .filter(p => p.sku === product.sku)
        .reduce((sum, p) => sum + p.quantity, 0);
      
      const sold = state.sales
        .filter(s => s.sku === product.sku)
        .reduce((sum, s) => sum + s.quantity, 0);
      
      const currentStock = (product.openingStock || 0) + purchased - sold;
      const avgCost = product.avgCost || product.openingCost || 0;
      
      return {
        ...product,
        currentStock,
        inventoryValue: currentStock * avgCost
      };
    });

    const totalInventoryValue = stockData.reduce((sum, p) => sum + p.inventoryValue, 0);

    return {
      totalPurchase,
      totalSales,
      grossProfit,
      totalExpenses,
      netProfit,
      totalInventoryValue,
      stockData
    };
  };

  const contextValue = {
    state,
    dispatch,
    ActionTypes,
    t,
    calculateKPIs
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
}

// Custom hook to use the context
export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

