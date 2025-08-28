import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

// Import all pages
import DashboardPage from "./Pages/DashboardPage";
import CheckPage from "./Pages/CheckPage";
import UsagePage from "./Pages/UsagePage";
import AlertsPage from "./Pages/AlertsPage";
import ForecastPage from "./Pages/ForecastPage";
import AnomaliesPage from "./Pages/AnomaliesPage";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* Navbar visible on all pages */}
        <Navbar />

        {/* Page routes */}
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/check" element={<CheckPage />} />
          <Route path="/usage" element={<UsagePage />} />
          <Route path="/alerts" element={<AlertsPage />} />
          <Route path="/forecast" element={<ForecastPage />} />
          <Route path="/anomalies" element={<AnomaliesPage />} />
        </Routes>
      </div>
    </Router>
  );
}
