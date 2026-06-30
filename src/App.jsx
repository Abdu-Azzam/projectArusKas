import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import LupaPassword from "./pages/LupaPassword";
import Dashboard from "./pages/Dashboard";
import Pemasukan from "./pages/Pemasukan";
import Pengeluaran from "./pages/Pengeluaran";
import Riwayat from "./pages/Riwayat";

import MainLayout from "./layout/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";


function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC */}
        <Route path="/" element={<Login />} />
        <Route path="/LupaPassword" element={<LupaPassword />} />

        {/* PRIVATE */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Dashboard />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/pemasukan"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Pemasukan />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/pengeluaran"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Pengeluaran />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/riwayat"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Riwayat />
              </MainLayout>
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;