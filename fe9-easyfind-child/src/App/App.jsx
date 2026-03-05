import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "../contexts/AuthContext";

import RoleSelect from "../components/RoleSelect";
import Layout from "../layouts/Layout";
import Dashboard from "../components/UserHome";
import UserProfile from "../components/UserProfile";
import ReportItem from "../components/ReportItem";
import SearchItem from "../components/SearchItem";
import NotifyLostItem from "../components/NotifyLostItem";

import ProtectedRoute from "../contexts/ProtectedRoute";

const App = () => {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Role selection landing — the new "home" entrypoint */}
          <Route path="/role-select" element={<RoleSelect />} />

          {/* Protected student dashboard routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="user-profile" element={<UserProfile />} />
            <Route path="report-item" element={<ReportItem />} />
            <Route path="search-item" element={<SearchItem />} />
            <Route path="lost-item" element={<NotifyLostItem />} />
          </Route>

          {/* Catch-all: send unauthenticated users to role-select */}
          <Route path="*" element={<Navigate to="/role-select" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
};

export default App;
