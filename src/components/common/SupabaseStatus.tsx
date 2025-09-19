import React from 'react';
import { AlertTriangle, Database, CheckCircle } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { isSupabaseConfigured } from '../../lib/supabase';

export const SupabaseStatus: React.FC = () => {
  const isConfigured = isSupabaseConfigured();

  if (isConfigured) {
    return (
      <div className="fixed top-20 right-4 z-40">
        <Card className="bg-green-50 border-green-200 p-3">
          <div className="flex items-center space-x-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <span className="text-green-800 text-sm font-medium">Database Connected</span>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="fixed top-20 right-4 z-40 max-w-sm">
      <Card className="bg-yellow-50 border-yellow-200 p-4">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-medium text-yellow-800 mb-1">Demo Mode</h4>
            <p className="text-yellow-700 text-sm mb-3">
              Supabase not configured. Check your .env file and see SUPABASE_SETUP.md
            </p>
            <Button 
              size="sm" 
              variant="outline"
              className="border-yellow-300 text-yellow-800 hover:bg-yellow-100"
              onClick={() => window.open('/SUPABASE_SETUP.md', '_blank')}
            >
              <Database className="w-4 h-4 mr-1" />
              Setup Guide
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};