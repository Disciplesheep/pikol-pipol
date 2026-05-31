import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import { Layout }             from '@/components/layout/Layout';
import { ProtectedRoute }     from '@/components/auth/ProtectedRoute';
import { GuestRoute }         from '@/components/auth/GuestRoute';
import { AdminRoute } from '@/components/auth/AdminRoute';
import { RouteErrorBoundary } from '@/components/errors/RouteErrorBoundary';
import { SkeletonList }       from '@/components/ui/Skeleton';
import { useOnboarding }      from '@/hooks/useOnboarding';
import { useDeepLink }        from '@/hooks/useDeepLink';
import { useTheme }           from '@/hooks/useTheme';

const Login          = lazy(() => import('./pages/auth/Login'));
const Register       = lazy(() => import('./pages/auth/Register'));
const ForgotPassword = lazy(() => import('./pages/auth/ForgotPassword'));
const Onboarding     = lazy(() => import('./pages/onboarding/Onboarding'));
const Home           = lazy(() => import('./pages/Home'));
const LiveMatches    = lazy(() => import('./pages/LiveMatches'));
const Scoreboard     = lazy(() => import('./pages/Scoreboard'));
const Courts         = lazy(() => import('./pages/Courts'));
const Schedule       = lazy(() => import('./pages/Schedule'));
const Tournaments    = lazy(() => import('./pages/Tournaments'));
const Feed           = lazy(() => import('./pages/Feed'));
const Profile        = lazy(() => import('./pages/Profile'));
const Matchmaking    = lazy(() => import('./pages/Matchmaking'));
const OpenPlay       = lazy(() => import('./pages/OpenPlay'));
const MatchDetail    = lazy(() => import('./pages/MatchDetail'));
const Settings       = lazy(() => import('./pages/Settings'));
const Search         = lazy(() => import('./pages/Search'));
const Notifications  = lazy(() => import('./pages/Notifications'));
const Admin          = lazy(() => import('./pages/admin/Admin'));
const PlayerProfile  = lazy(() => import('./pages/PlayerProfile'));
const NotFound       = lazy(() => import('./pages/NotFound'));

function PageLoader() {
  return <div className="pt-4"><SkeletonList count={3}/></div>;
}

function OnboardingGuard({ children }: { children: React.ReactNode }) {
  const { needsOnboarding } = useOnboarding();
  if (needsOnboarding) return <Navigate to="/onboarding" replace/>;
  return <>{children}</>;
}

/** Inner component so hooks run inside BrowserRouter context */
function AppRoutes() {
  useDeepLink();
  useTheme();

  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/login"           element={<GuestRoute><Login /></GuestRoute>} />
        <Route path="/register"        element={<GuestRoute><Register /></GuestRoute>} />
        <Route path="/forgot-password" element={<GuestRoute><ForgotPassword /></GuestRoute>} />
        <Route path="/onboarding"      element={<ProtectedRoute><Onboarding /></ProtectedRoute>} />

        <Route element={<Layout/>}>
          <Route path="/"             element={<ProtectedRoute><OnboardingGuard><RouteErrorBoundary><Home /></RouteErrorBoundary></OnboardingGuard></ProtectedRoute>} />
          <Route path="/live"         element={<ProtectedRoute><RouteErrorBoundary><LiveMatches /></RouteErrorBoundary></ProtectedRoute>} />
          <Route path="/scoreboard"   element={<ProtectedRoute><RouteErrorBoundary><Scoreboard /></RouteErrorBoundary></ProtectedRoute>} />
          <Route path="/courts"       element={<ProtectedRoute><RouteErrorBoundary><Courts /></RouteErrorBoundary></ProtectedRoute>} />
          <Route path="/schedule"     element={<ProtectedRoute><RouteErrorBoundary><Schedule /></RouteErrorBoundary></ProtectedRoute>} />
          <Route path="/schedule/:id" element={<ProtectedRoute><RouteErrorBoundary><MatchDetail /></RouteErrorBoundary></ProtectedRoute>} />
          <Route path="/tournaments"  element={<ProtectedRoute><RouteErrorBoundary><Tournaments /></RouteErrorBoundary></ProtectedRoute>} />
          <Route path="/feed"         element={<ProtectedRoute><RouteErrorBoundary><Feed /></RouteErrorBoundary></ProtectedRoute>} />
          <Route path="/profile"      element={<ProtectedRoute><RouteErrorBoundary><Profile /></RouteErrorBoundary></ProtectedRoute>} />
          <Route path="/matchmaking"  element={<ProtectedRoute><RouteErrorBoundary><Matchmaking /></RouteErrorBoundary></ProtectedRoute>} />
          <Route path="/open-play"    element={<ProtectedRoute><RouteErrorBoundary><OpenPlay /></RouteErrorBoundary></ProtectedRoute>} />
          <Route path="/search"       element={<ProtectedRoute><RouteErrorBoundary><Search /></RouteErrorBoundary></ProtectedRoute>} />
          <Route path="/players/:id"      element={<ProtectedRoute><RouteErrorBoundary><PlayerProfile /></RouteErrorBoundary></ProtectedRoute>} />
          <Route path="/notifications" element={<ProtectedRoute><RouteErrorBoundary><Notifications /></RouteErrorBoundary></ProtectedRoute>} />
          <Route path="/settings"     element={<ProtectedRoute><RouteErrorBoundary><Settings /></RouteErrorBoundary></ProtectedRoute>} />
          <Route path="/admin" element={<AdminRoute><RouteErrorBoundary><Admin /></RouteErrorBoundary></AdminRoute>} />
          <Route path="*"             element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}





