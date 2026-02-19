import { Routes, Route, useLocation } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import MasterSetup from "./pages/MasterSetup";
import LoanProcessing from "./pages/LoanProcessing";
import Collection from "./pages/Collection";
import Accounting from "./pages/Accounting";
import Reports from "./pages/Reports";
import Navbar from "./Components/Navbar";
import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
  const location = useLocation();
  const hideNavbar = location.pathname === "/";

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/master-setup" element={<ProtectedRoute><MasterSetup /></ProtectedRoute>} />
        <Route path="/loan-processing" element={<ProtectedRoute><LoanProcessing /></ProtectedRoute>} />
        <Route path="/collection" element={<ProtectedRoute><Collection /></ProtectedRoute>} />
        <Route path="/accounting" element={<ProtectedRoute><Accounting /></ProtectedRoute>} />
        <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
      </Routes>
    </>
  );
}

export default App;