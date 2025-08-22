// Bilingual text system for Bangla and English
export const translations = {
  // Navigation & Layout
  dashboard: { bn: 'ড্যাশবোর্ড', en: 'Dashboard' },
  products: { bn: 'পণ্য', en: 'Products' },
  purchases: { bn: 'কেনা', en: 'Purchases' },
  sales: { bn: 'বিক্রি', en: 'Sales' },
  expenses: { bn: 'খরচ', en: 'Expenses' },
  reports: { bn: 'রিপোর্ট', en: 'Reports' },
  
  // KPI Labels
  totalPurchase: { bn: 'কত কিনলাম', en: 'Total Purchase' },
  totalSales: { bn: 'কত বেচলাম', en: 'Total Sales' },
  totalProfit: { bn: 'মোট লাভ', en: 'Total Profit' },
  totalLoss: { bn: 'মোট ক্ষতি', en: 'Total Loss' },
  totalExpenses: { bn: 'মোট খরচ', en: 'Total Expenses' },
  netProfit: { bn: 'নেট লাভ', en: 'Net Profit' },
  currentStock: { bn: 'বর্তমান স্টক', en: 'Current Stock' },
  inventoryValue: { bn: 'স্টকের মূল্য', en: 'Inventory Value' },
  
  // Action Buttons
  newPurchase: { bn: 'নতুন কেনা', en: 'New Purchase' },
  newSale: { bn: 'নতুন বিক্রি', en: 'New Sale' },
  newExpense: { bn: 'নতুন খরচ', en: 'New Expense' },
  newProduct: { bn: 'নতুন পণ্য', en: 'New Product' },
  import: { bn: 'ইমপোর্ট', en: 'Import' },
  export: { bn: 'এক্সপোর্ট', en: 'Export' },
  save: { bn: 'সেভ', en: 'Save' },
  cancel: { bn: 'বাতিল', en: 'Cancel' },
  edit: { bn: 'এডিট', en: 'Edit' },
  delete: { bn: 'ডিলিট', en: 'Delete' },
  
  // Table Headers
  date: { bn: 'তারিখ', en: 'Date' },
  sku: { bn: 'এসকেইউ', en: 'SKU' },
  name: { bn: 'নাম', en: 'Name' },
  unit: { bn: 'একক', en: 'Unit' },
  quantity: { bn: 'পরিমাণ', en: 'Quantity' },
  unitCost: { bn: 'একক দাম', en: 'Unit Cost' },
  unitPrice: { bn: 'বিক্রয় দাম', en: 'Unit Price' },
  supplier: { bn: 'সাপ্লায়ার', en: 'Supplier' },
  customer: { bn: 'কাস্টমার', en: 'Customer' },
  category: { bn: 'ক্যাটাগরি', en: 'Category' },
  amount: { bn: 'পরিমাণ', en: 'Amount' },
  note: { bn: 'নোট', en: 'Note' },
  total: { bn: 'মোট', en: 'Total' },
  revenue: { bn: 'আয়', en: 'Revenue' },
  cogs: { bn: 'পণ্যের খরচ', en: 'COGS' },
  profit: { bn: 'লাভ', en: 'Profit' },
  
  // Product Fields
  openingStock: { bn: 'প্রাথমিক স্টক', en: 'Opening Stock' },
  openingCost: { bn: 'প্রাথমিক খরচ', en: 'Opening Cost' },
  avgCost: { bn: 'গড় খরচ', en: 'Avg Cost' },
  
  // Date Filters
  today: { bn: 'আজ', en: 'Today' },
  thisMonth: { bn: 'এই মাস', en: 'This Month' },
  custom: { bn: 'কাস্টম', en: 'Custom' },
  
  // Messages
  lowStock: { bn: 'কম স্টক', en: 'Low Stock' },
  outOfStock: { bn: 'স্টক নেই', en: 'Out of Stock' },
  stockWarning: { bn: 'স্টকের চেয়ে বেশি বিক্রি করা যাবে না', en: 'Cannot sell more than available stock' },
  
  // Currency
  currency: { bn: '৳', en: '৳' },
  
  // Theme
  lightMode: { bn: 'লাইট মোড', en: 'Light Mode' },
  darkMode: { bn: 'ডার্ক মোড', en: 'Dark Mode' },
  language: { bn: 'ভাষা', en: 'Language' },
  bangla: { bn: 'বাংলা', en: 'Bangla' },
  english: { bn: 'ইংরেজি', en: 'English' }
};

export const formatCurrency = (amount, language = 'bn') => {
  const formatted = new Intl.NumberFormat(language === 'bn' ? 'bn-BD' : 'en-BD', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount);
  return `${translations.currency[language]} ${formatted}`;
};

export const formatNumber = (number, language = 'bn') => {
  return new Intl.NumberFormat(language === 'bn' ? 'bn-BD' : 'en-BD').format(number);
};

