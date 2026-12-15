import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import NavigationTracker from '@/lib/NavigationTracker'
import { pagesConfig } from './pages.config'
import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ProtectedRoute from '@/components/ProtectedRoute';
import ProjectDetails from './pages/ProjectDetails';
import USAPilotProject from './pages/USAPilotProject';
import Roadmap from './pages/Roadmap';
import WaterWars from './pages/WaterWars';

const { Pages, Layout, mainPage } = pagesConfig;
const mainPageKey = mainPage ?? Object.keys(Pages)[0];
const MainPage = mainPageKey ? Pages[mainPageKey] : <></>;

const LayoutWrapper = ({ children, currentPageName }) => Layout ?
  <Layout currentPageName={currentPageName}>{children}</Layout>
  : <>{children}</>;

// Pages only the admin can open; everyone else is sent home.
const ADMIN_ONLY_PAGES = new Set([
  'Funding',
  'Partnerships',
  'CRM',
  'CapTable',
  'Projects',
  'UserManagement',
  'ContactSubmissions',
]);

// Pages that require a logged-in user (internal/admin tools).
// All other pages remain publicly accessible when the app is set to Public.
const PROTECTED_PAGES = new Set(['TaskManager', 'Conferences', 'Profile']);
const STAFF_PAGES = new Set(['TaskManager', 'Conferences']);

const AuthenticatedApp = () => {
  const { user, isAuthenticated, isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  // Show loading spinner while checking app public settings or auth
  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Handle authentication errors
  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      // Redirect to login automatically
      navigateToLogin();
      return null;
    }
  }

  // Render the main app
  return (
    <Routes>
      <Route path="/" element={
        <LayoutWrapper currentPageName={mainPageKey}>
          <MainPage />
        </LayoutWrapper>
      } />
      {Object.entries(Pages).map(([path, Page]) => (
        <Route
          key={path}
          path={`/${path}`}
          element={
            <LayoutWrapper currentPageName={path}>
              {ADMIN_ONLY_PAGES.has(path) ? (
                isAuthenticated && user?.role === 'admin' ? <Page /> : <Navigate to="/" replace />
              ) : PROTECTED_PAGES.has(path) ? (
                <ProtectedRoute requireCompany={STAFF_PAGES.has(path)}>
                  <Page />
                </ProtectedRoute>
              ) : (
                <Page />
              )}
            </LayoutWrapper>
          }
        />
      ))}
      <Route path="/project/:id" element={<LayoutWrapper currentPageName="ProjectDetails"><ProjectDetails /></LayoutWrapper>} />
      <Route path="/usa-pilot-project" element={<LayoutWrapper currentPageName="USAPilotProject"><USAPilotProject /></LayoutWrapper>} />
      <Route path="/roadmap" element={<LayoutWrapper currentPageName="Roadmap"><Roadmap /></LayoutWrapper>} />
      <Route path="/WaterWars" element={<LayoutWrapper currentPageName="WaterWars"><WaterWars /></LayoutWrapper>} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};


function App() {

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <NavigationTracker />
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App