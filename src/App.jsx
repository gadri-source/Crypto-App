import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import WarningBanner from "./components/common/WarningBanner";
import { AuthProvider } from "./hooks/useAuth.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

const Home = lazy(() => import("./pages/Home"));
const Explore = lazy(() => import("./pages/Explore"));
const AssetDetail = lazy(() => import("./pages/AssetDetail"));
const Learn = lazy(() => import("./pages/Learn"));
const SignIn = lazy(() => import("./pages/SignIn"));
const SignUp = lazy(() => import("./pages/SignUp"));
const Profile = lazy(() => import("./pages/Profile"));

function App() {
  return (
    <Router>
      <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen text-gray-600">
          Loading...
        </div>
      }
      >
        <WarningBanner />
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/asset/:id" element={<AssetDetail />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/profile" element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } />
          </Routes>
        </AuthProvider>
      </Suspense>
    </Router>
  );
}

export default App;
