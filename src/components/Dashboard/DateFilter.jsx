import React from 'react';
import { Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useApp } from '../../contexts/AppContext';

export function DateFilter() {
  const { state, dispatch, ActionTypes, t } = useApp();

  const filterOptions = [
    { key: 'today', label: t('today') },
    { key: 'thisMonth', label: t('thisMonth') },
    { key: 'custom', label: t('custom') }
  ];

  const handleFilterChange = (filter) => {
    dispatch({ type: ActionTypes.SET_DATE_FILTER, payload: filter });
  };

  const handleCustomDateChange = (field, value) => {
    dispatch({
      type: ActionTypes.SET_CUSTOM_DATE_RANGE,
      payload: {
        ...state.customDateRange,
        [field]: value
      }
    });
  };

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center space-x-2 mb-3">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">Date Filter</span>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-3">
          {filterOptions.map((option) => (
            <Button
              key={option.key}
              variant={state.dateFilter === option.key ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleFilterChange(option.key)}
            >
              {option.label}
            </Button>
          ))}
        </div>

        {state.dateFilter === 'custom' && (
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs text-muted-foreground">Start Date</label>
              <input
                type="date"
                className="w-full px-2 py-1 text-sm border rounded"
                value={state.customDateRange.start || ''}
                onChange={(e) => handleCustomDateChange('start', e.target.value)}
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">End Date</label>
              <input
                type="date"
                className="w-full px-2 py-1 text-sm border rounded"
                value={state.customDateRange.end || ''}
                onChange={(e) => handleCustomDateChange('end', e.target.value)}
              />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

