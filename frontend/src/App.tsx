import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import SellerDashboard from "./pages/SellerDashboard";
import BuyerDashboard from "./pages/BuyerDashboard";
import TraderDashboard from "./pages/TraderDashboard";
import TransportDashboard from "./pages/TransportDashboard";
import AdminDashboard from "./pages/AdminDashboard";

import DemoSitesModal from "./components/DemoSitesModal";

function AppContent() {
  const location = useLocation();

  return (
    <>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route path="/seller" element={<SellerDashboard />} />
        <Route path="/buyer" element={<BuyerDashboard />} />
        <Route path="/trader" element={<TraderDashboard />} />
        <Route path="/transport" element={<TransportDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />

        {/* Default route */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Unknown routes */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>

      {/* Show demo portal button only on login page */}
      {location.pathname === "/login" && (
        <div className="fixed bottom-6 right-6 z-50">
          <DemoSitesModal />
        </div>
      )}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
