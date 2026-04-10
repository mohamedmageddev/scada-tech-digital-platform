
import React, { useState } from 'react';
import { Lock, Mail, ArrowRight, ShieldCheck, Home, FileText, CheckCircle } from 'lucide-react';
import { Language } from '../types';

interface LoginProps {
  lang: Language;
  onLogin: (role: 'admin' | 'client') => void;
  onNavigate: (page: string) => void;
}

const Login: React.FC<LoginProps> = ({ lang, onLogin, onNavigate }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const isRTL = lang === 'ar';
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!agreed) {
      alert(lang === 'en' ? 'Please agree to the terms and policies.' : 'يرجى الموافقة على الشروط والسياسات.');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Credentials updated per user request
      if (email === 'admin@scada.com' && password === '123456@') {
        onLogin('admin');
      } else {
        // Any other login is treated as client for simulation
        onLogin('client');
      }
    }, 1000);
  };

  const inputClasses = `focus:ring-blue-500 focus:border-blue-500 block w-full ${isRTL ? 'pr-10' : 'pl-10'} sm:text-sm border-gray-300 rounded-md py-3 border bg-white text-black font-bold outline-none transition-all`;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col pt-12 sm:pt-20 pb-12 sm:px-6 lg:px-8 relative">
      
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="h-16 w-16 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg">
             <ShieldCheck className="h-10 w-10" />
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          {lang === 'en' ? 'Sign in to your account' : 'تسجيل الدخول إلى حسابك'}
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          {lang === 'en' ? 'Scada Tech Digital Platform' : 'منصة سكاد تيك الرقمية'}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-10 px-4 shadow-xl sm:rounded-2xl sm:px-10 border border-gray-100">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2">
                {lang === 'en' ? 'Email address' : 'البريد الإلكتروني'}
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className={`absolute inset-y-0 ${isRTL ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none z-10`}>
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClasses}
                  placeholder="admin@scada.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-bold text-gray-700 mb-2">
                {lang === 'en' ? 'Password' : 'كلمة المرور'}
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className={`absolute inset-y-0 ${isRTL ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none z-10`}>
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={inputClasses}
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex items-center h-5">
                <input
                  id="terms"
                  name="terms"
                  type="checkbox"
                  required
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
              </div>
              <div className={`text-sm ${isRTL ? 'mr-3' : 'ml-3'}`}>
                <label htmlFor="terms" className="font-medium text-gray-700">
                  {lang === 'en' ? 'I agree to the ' : 'أوافق على '}
                  <a href="#" className="text-blue-600 hover:text-blue-500 underline">
                    {lang === 'en' ? 'Terms & Privacy Policy' : 'شروط الخدمة وسياسة الخصوصية'}
                  </a>
                </label>
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-lg text-sm font-black uppercase tracking-widest text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all active:scale-95"
              >
                {isLoading 
                  ? (lang === 'en' ? 'Verifying...' : 'جاري التحقق...') 
                  : (
                    <span className="flex items-center gap-2">
                      {lang === 'en' ? 'Sign in' : 'تسجيل الدخول'} 
                      {isRTL ? <ArrowRight className="h-4 w-4 rotate-180" /> : <ArrowRight className="h-4 w-4" />}
                    </span>
                  )
                }
              </button>
            </div>
          </form>
        </div>

        {/* Home Button moved to bottom */}
        <div className="mt-8 text-center">
            <button 
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 transition-colors font-bold p-2 rounded-lg hover:bg-gray-100"
            >
              <Home className="w-5 h-5" />
              <span>{lang === 'en' ? 'Back to Home' : 'العودة للرئيسية'}</span>
            </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
