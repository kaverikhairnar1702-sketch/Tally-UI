import { Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";
import Login from "../pages/Login";

import Dashboard from "../pages/Dashboard";
import Vouchers from "../pages/Vouchers";
import Ledgers from "../pages/Ledgers";
import Inventory from "../pages/Inventory";
import Parties from "../pages/Parties";
import CashBank from "../pages/CashBank";
import Reports from "../pages/Reports";
import Statements from "../pages/Statements";
import Settings from "../pages/Settings";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/vouchers" element={<Vouchers />} />
          <Route path="/ledgers" element={<Ledgers />} />
          <Route path="/parties" element={<Parties />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/cash-bank" element={<CashBank />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/statements" element={<Statements />} />
          <Route path="/settings" element={<Settings />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default AppRoutes;