import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminPengguna from "./pages/admin/AdminPengguna";
import AdminPeralatan from "./pages/admin/AdminPeralatan";
import AdminAnalitik from "./pages/admin/AdminAnalitik";
import AdminFeedback from "./pages/admin/AdminFeedback";
import Home from "./pages/Home";
import Equipment from "./pages/Equipment";
import AdminDelivery from './pages/Admin/AdminDelivery';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/equipment" element={<Equipment />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/admin-pengguna" element={<AdminPengguna />} />
        <Route path="/admin-delivery" element={<AdminDelivery />} />
        <Route path="/admin-peralatan" element={<AdminPeralatan />} />
        <Route path="/admin-analitik" element={<AdminAnalitik />} />
        <Route path="/admin-feedback" element={<AdminFeedback />} />
      </Routes>
    </Router>
  );
}

export default App;