import { Navigate, Route, Routes } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import LandingPage from "./pages/LandingPage";
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";
import FeatureDetailPage from "./pages/FeatureDetailPage";
import ProtectedRoute from "./components/ProtectedRoute";
import ErrorBoundary from "./components/ErrorBoundary";
import { useAuth } from "./context/AuthContext";
import { getPostAuthRedirectPath } from "./utils/featureRouting";
import LogoLoader from "./components/LogoLoader";

const App = () => {
  const { user, loading } = useAuth();
  const authRedirectPath = user ? getPostAuthRedirectPath("/dashboard", { consume: true }) : "/dashboard";

  if (loading) {
    return <LogoLoader label="Loading Populens..." />;
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route
              path="/auth"
              element={user ? <Navigate to={authRedirectPath} replace /> : <AuthPage />}
            />
            <Route path="/login" element={<Navigate to="/auth?mode=login" replace />} />
            <Route path="/register" element={<Navigate to="/auth?mode=signup" replace />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/forecast"
              element={
                <ProtectedRoute>
                  <Dashboard forcedSection="forecasts" />
                </ProtectedRoute>
              }
            />
            <Route
              path="/explore"
              element={
                <ProtectedRoute>
                  <Dashboard forcedSection="explore-data" />
                </ProtectedRoute>
              }
            />
            <Route
              path="/insights"
              element={
                <ProtectedRoute>
                  <FeatureDetailPage featureKey="insights" />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/population-prediction"
              element={
                <ProtectedRoute>
                  <FeatureDetailPage featureKey="population" />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/census"
              element={
                <ProtectedRoute>
                  <FeatureDetailPage featureKey="census" />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/ai-insights"
              element={
                <ProtectedRoute>
                  <FeatureDetailPage featureKey="insights" />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/charts"
              element={
                <ProtectedRoute>
                  <FeatureDetailPage featureKey="charts" />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to={user ? "/dashboard" : "/"} replace />} />
          </Routes>
        </ErrorBoundary>
      </motion.div>
    </AnimatePresence>
  );
};

export default App;
