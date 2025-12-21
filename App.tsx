
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';
import ToastContainer from './components/ToastContainer';
import LeadCaptureModal from './components/LeadCaptureModal';

// Public Pages
import Home from './pages/Home';
import PropertyDetails from './pages/PropertyDetails';
import PropertyListing from './pages/PropertyListing';
import About from './pages/About';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Login from './pages/Admin/Login';
import Register from './pages/Admin/Register';

// Admin Pages
import AdminDashboard from './pages/Admin/Dashboard';
import PropertyForm from './pages/Admin/PropertyForm';
import DatabaseSetup from './pages/Admin/DatabaseSetup';
import BlogManager from './pages/Admin/BlogManager';
import BlogList from './pages/Blog/BlogList';
import BlogPostPage from './pages/Blog/BlogPost';
import UserManagement from './pages/Admin/UserManagement';
import Profile from './pages/Admin/Profile';
import { useStore } from './store/useStore';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';

const PublicLayout = () => {
  const { clientIdentity } = useStore();
  const [isCaptureOpen, setIsCaptureOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Trigger modal após 15 segundos ou se for a primeira visita à home
    if (!clientIdentity && location.pathname === '/') {
      const timer = setTimeout(() => {
        setIsCaptureOpen(true);
      }, 15000);
      return () => clearTimeout(timer);
    }
  }, [clientIdentity, location.pathname]);

  return (
    <div className="flex flex-col min-h-screen bg-background text-text transition-colors duration-300">
      <Navigation />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <LeadCaptureModal
        isOpen={isCaptureOpen}
        onClose={() => setIsCaptureOpen(false)}
        onSubmit={(name, phone) => {
          console.log('Lead Captured:', { name, phone });
          setIsCaptureOpen(false);
        }}
      />
    </div>
  );
};

const AdminLayout = () => {
  const { isAuthenticated } = useStore();
  const location = useLocation();
  if (!isAuthenticated && location.pathname !== '/admin/setup') {
    return <Navigate to="/login" replace />;
  }
  return (
    <div className="flex min-h-screen bg-background text-text font-sans transition-colors duration-300">
      <Sidebar />
      <main className="flex-1 ml-64 relative z-0 bg-background min-h-screen transition-colors duration-300">
        <Outlet />
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Router>
          <ToastContainer />
          <Routes>
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/imovel/:id" element={<PropertyDetails />} />
              <Route
                path="/comprar"
                element={
                  <PropertyListing
                    mode="sale"
                    title="Venda de Alto Padrão"
                    subtitle="Seleção exclusiva de propriedades de alto padrão no litoral."
                  />
                }
              />
              <Route
                path="/locacao"
                element={
                  <PropertyListing
                    mode="seasonal"
                    title="Locação"
                    subtitle="Experiências exclusivas e estadias memoráveis no litoral."
                  />
                }
              />
              <Route
                path="/investimentos"
                element={
                  <PropertyListing
                    mode="investment"
                    title="Investimentos"
                    subtitle="Pousadas, Hotéis e Oportunidades Comerciais Estratégicas."
                  />
                }
              />
              <Route path="/sobre" element={<About />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/blog" element={<BlogList />} />
              <Route path="/blog/:slug" element={<BlogPostPage />} />
            </Route>

            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="novo" element={<PropertyForm />} />
              <Route path="editar/:id" element={<PropertyForm />} />
              <Route path="profile" element={<Profile />} />
              <Route path="setup" element={<DatabaseSetup />} />
              <Route path="blog" element={<BlogManager />} />
              <Route path="users" element={<UserManagement />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;
