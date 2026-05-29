import { Outlet, Link, useLocation } from 'react-router';
import { Calculator, History, BarChart3 } from 'lucide-react';
import { Toaster } from './ui/sonner';

export function RootLayout() {
  const location = useLocation();

  const isCalculatorPage = location.pathname === '/';
  const isMeetingsPage = location.pathname === '/meetings';
  const isAnalyticsPage = location.pathname === '/analytics';

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Toaster position="top-right" richColors />

      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2 sm:p-3 rounded-xl shadow-lg">
                <Calculator className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">
                  Meeting Cost Calculator
                </h1>
                <p className="text-sm sm:text-base text-gray-600 mt-1 hidden sm:block">
                  Understand the true cost of your meetings
                </p>
              </div>
            </div>

            {/* Navigation Tabs - Responsive */}
            <div className="flex flex-wrap gap-2 w-full sm:w-auto">
              <Link
                to="/"
                className={`flex-1 sm:flex-none px-3 sm:px-4 lg:px-6 py-2 sm:py-2.5 rounded-lg text-sm sm:text-base font-medium transition-all flex items-center justify-center gap-2 ${
                  isCalculatorPage
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                <Calculator className="w-4 h-4" />
                <span className="hidden sm:inline">Calculator</span>
                <span className="sm:hidden">Calc</span>
              </Link>
              <Link
                to="/meetings"
                className={`flex-1 sm:flex-none px-3 sm:px-4 lg:px-6 py-2 sm:py-2.5 rounded-lg text-sm sm:text-base font-medium transition-all flex items-center justify-center gap-2 ${
                  isMeetingsPage
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                <History className="w-4 h-4" />
                <span className="hidden lg:inline">View All Saved Meetings</span>
                <span className="lg:hidden">Meetings</span>
              </Link>
              <Link
                to="/analytics"
                className={`flex-1 sm:flex-none px-3 sm:px-4 lg:px-6 py-2 sm:py-2.5 rounded-lg text-sm sm:text-base font-medium transition-all flex items-center justify-center gap-2 ${
                  isAnalyticsPage
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                <BarChart3 className="w-4 h-4" />
                <span>Analytics</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Page Content */}
      <Outlet />
    </div>
  );
}
