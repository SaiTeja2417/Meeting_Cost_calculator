import { createBrowserRouter } from 'react-router';
import { RootLayout } from './components/RootLayout';
import { CalculatorPage } from './pages/CalculatorPage';
import { ViewMeetingsPage } from './pages/ViewMeetingsPage';
import { AnalyticsPage } from './pages/AnalyticsPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      { index: true, Component: CalculatorPage },
      { path: 'meetings', Component: ViewMeetingsPage },
      { path: 'analytics', Component: AnalyticsPage },
    ],
  },
]);
