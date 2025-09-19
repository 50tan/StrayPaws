import React, { useState } from 'react';
import { Mail, Lock, User, Eye, EyeOff, Heart } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Card } from '../ui/Card';
import { supabase } from '../../lib/supabase';

import { isSupabaseConfigured } from '../../lib/supabase';

interface AuthFormProps {
  onAuthSuccess: () => void;
}

export const AuthForm: React.FC<AuthFormProps> = ({ onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: ''
  });
  const [error, setError] = useState<string | null>(null);

  // Check if Supabase is configured
  React.useEffect(() => {
    if (!isSupabaseConfigured()) {
      setError('Supabase is not properly configured. Please check your environment variables and see SUPABASE_SETUP.md for setup instructions.');
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Don't attempt authentication if Supabase isn't configured
    if (!isSupabaseConfigured()) {
      setError('Please configure Supabase environment variables first. See SUPABASE_SETUP.md for instructions.');
      return;
    }
    
    setLoading(true);
    setError(null);

    try {
      if (isLogin) {
        // Login
        const { data, error } = await supabase.auth.signInWithPassword({
          email: formData.email,
          password: formData.password,
        });

        if (error) throw error;
        if (data.user) {
          onAuthSuccess();
        }
      } else {
        // Register
        if (formData.password !== formData.confirmPassword) {
          throw new Error('Passwords do not match');
        }

        if (formData.password.length < 6) {
          throw new Error('Password must be at least 6 characters long');
        }

        const { data, error } = await supabase.auth.signUp({
          email: formData.email,
          password: formData.password,
          options: {
            data: {
              full_name: formData.fullName,
            }
          }
        });

        if (error) throw error;
        
        if (data.session) {
          // User is immediately logged in (email confirmation disabled)
          onAuthSuccess();
        } else if (data.user) {
          // Email confirmation is required
          setError('Please check your email and click the confirmation link to complete your registration. Then return here to sign in.');
          setIsLogin(true); // Switch to login mode
          resetForm();
        } else {
          throw new Error('Registration failed. Please try again.');
        }
      }
    } catch (err: any) {
      let errorMessage = err.message || 'An error occurred';
      
      // Provide better error messages for common authentication issues
      if (err.message === 'Invalid login credentials') {
        if (isLogin) {
          errorMessage = 'Invalid email or password. Please check your credentials or create a new account.';
        } else {
          errorMessage = 'Unable to create account. Please try again or contact support.';
        }
      } else if (err.message?.includes('Email not confirmed')) {
        errorMessage = 'Please check your email and confirm your account before signing in.';
      } else if (err.message?.includes('User already registered')) {
        errorMessage = 'An account with this email already exists. Please sign in instead.';
      }
      
      setError(errorMessage);
    } 
  };

  const resetForm = () => {
    setFormData({
      email: '',
      password: '',
      confirmPassword: '',
      fullName: ''
    });
    setError(null);
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    resetForm();
  };

  // Helper function to check if user needs email confirmation
  const isEmailConfirmationError = (error: string) => {
    return error.includes('Email not confirmed') || error.includes('email_not_confirmed');
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-bone-50 via-white to-teal-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-coral-500 rounded-3xl flex items-center justify-center mx-auto mb-4">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">StrayPaws</h1>
          <p className="text-slate-600">NGO Community Platform</p>
        </div>

        <Card className="p-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              {isLogin ? 'Welcome Back' : 'Join Our Community'}
            </h2>
            <p className="text-slate-600">
              {isLogin 
                ? 'Sign in to help street dogs in your area' 
                : 'Create an account to start making a difference'
              }
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-4 mb-6">
              <p className="text-red-700 text-sm">{error}</p>
              {error.includes('Invalid email or password') && (
                <p className="text-red-600 text-xs mt-2">
                  💡 <strong>Tip:</strong> If you don't have an account yet, click "Sign up" below to create one.
                </p>
              )}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <Input
                label="Full Name"
                placeholder="Your full name"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                icon={User}
                required
              />
            )}

            <Input
              label="Email Address"
              type="email"
              placeholder="your.email@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              icon={Mail}
              required
            />

            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                icon={Lock}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-9 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            {!isLogin && (
              <Input
                label="Confirm Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                icon={Lock}
                required
              />
            )}

            <Button
              type="submit"
              className="w-full"
              size="lg"
              loading={loading}
              disabled={
                !formData.email || 
                !formData.password || 
                (!isLogin && (!formData.fullName || !formData.confirmPassword))
              }
            >
              {isLogin ? 'Sign In' : 'Create Account'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-slate-600">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <button
                onClick={toggleMode}
                className="ml-2 text-teal-600 hover:text-teal-700 font-medium"
              >
                {isLogin ? 'Sign up' : 'Sign in'}
              </button>
            </p>
          </div>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-2xl">
            <h4 className="font-medium text-yellow-800 mb-2">Getting Started</h4>
            <p className="text-yellow-700 text-sm mb-2">
              <strong>New users:</strong> Please create a new account using the form above.
            </p>
            <p className="text-yellow-700 text-sm">
              <strong>Existing users:</strong> Sign in with your registered email and password.
            </p>
            <p className="text-yellow-600 text-xs mt-2">
              🔒 Your account will be securely stored and you can access all StrayPaws features immediately after registration.
            </p>
          </div>
        </Card>

        {/* Features Preview */}
        <div className="mt-8 text-center">
          <p className="text-slate-500 text-sm mb-4">Join thousands helping street dogs through:</p>
          <div className="flex justify-center space-x-6 text-slate-600">
            <div className="text-center">
              <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-1">
                📱
              </div>
              <span className="text-xs">QR Tracking</span>
            </div>
            <div className="text-center">
              <div className="w-8 h-8 bg-coral-100 rounded-full flex items-center justify-center mx-auto mb-1">
                🚨
              </div>
              <span className="text-xs">Incident Reports</span>
            </div>
            <div className="text-center">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-1">
                ❤️
              </div>
              <span className="text-xs">Adoptions</span>
            </div>
            <div className="text-center">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-1">
                🤝
              </div>
              <span className="text-xs">Volunteering</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};