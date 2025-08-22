import React from 'react';
import { Moon, Sun, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '../../contexts/AppContext';

export function Header() {
  const { state, dispatch, ActionTypes, t } = useApp();

  const toggleTheme = () => {
    const newTheme = state.theme === 'light' ? 'dark' : 'light';
    dispatch({ type: ActionTypes.SET_THEME, payload: newTheme });
    
    // Apply theme to document
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const toggleLanguage = () => {
    const newLanguage = state.language === 'bn' ? 'en' : 'bn';
    dispatch({ type: ActionTypes.SET_LANGUAGE, payload: newLanguage });
  };

  return (
    <header className="bg-card border-b border-border px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold text-foreground">
            {state.language === 'bn' ? 'স্টেশনারি শপ ম্যানেজমেন্ট' : 'Stationery Shop Management'}
          </h1>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleLanguage}
            className="flex items-center space-x-2"
          >
            <Globe className="h-4 w-4" />
            <span>{state.language === 'bn' ? 'English' : 'বাংলা'}</span>
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            className="flex items-center space-x-2"
          >
            {state.theme === 'light' ? (
              <>
                <Moon className="h-4 w-4" />
                <span>{t('darkMode')}</span>
              </>
            ) : (
              <>
                <Sun className="h-4 w-4" />
                <span>{t('lightMode')}</span>
              </>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}

