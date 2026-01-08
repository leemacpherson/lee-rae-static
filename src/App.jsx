import "./App.css";

// Components
import Navigation from "./components/Navigation";

// Routing
import { BrowserRouter, Route, Routes } from "react-router-dom";

// Pages
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";
import ContactPage from "./pages/ContactPage";
import SuppliesPage from "./pages/SuppliesPage";
import DashboardLayout from "./pages/Dashboard/DashboardLayout";
import DashboardHome from "./pages/Dashboard/DashboardHome";
import DashboardProfile from "./pages/Dashboard/DashboardProfile";
import DashboardSettings from "./pages/Dashboard/DashboardSettings";
import SuppliesDetailPage from "./pages/SuppliesDetailPage";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
        <Navigation />
        <main className="flex-grow: 1 container mx-auto p-6 mt-6 bg-white shadow-xl rounded-lg">
          <Routes>
            <Route path="*" element={<NotFoundPage></NotFoundPage>} />
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/supplies" element={<SuppliesPage />} />
            <Route path="supplies/:supplyId" element={<SuppliesDetailPage />} />
            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<DashboardHome />} />
              <Route path="profile" element={<DashboardProfile />} />
              <Route path="settings" element={<DashboardSettings />} />
            </Route>
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <footer className="bg-gray-800 text-white p-4 mt-8">
          <div className="container mx-auto text-center text-sm">
            &copy; {new Date().getFullYear()} React Router Demo. All rights
            reserved.
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
