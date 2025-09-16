import React, { useState } from 'react';
import Navbar from './Navigation/Navbar';
import HeroSection from './Home/HeroSection';
import FeaturesSection from './Home/FeaturesSection';
import TestimonialsSection from './Home/TestimonialsSection';
import Footer from './Layout/Footer';
import LoginPage from './Auth/LoginPage';
import UploadModule from './Verification/UploadModule';
import InstitutionsPage from './Institutions/InstitutionsPage';
import EmployersPage from './Employers/EmployersPage';
import AdminDashboard from './Admin/AdminDashboard';

const AppLayout: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [showAuth, setShowAuth] = useState(false);

  const handlePageChange = (page: string) => {
    setCurrentPage(page);
    setShowAuth(false);
  };

  const handleAuthClick = () => {
    setShowAuth(true);
  };

  const renderPage = () => {
    if (showAuth) {
      return <LoginPage />;
    }

    switch (currentPage) {
      case 'home':
        return (
          <>
            <HeroSection 
              onVerifyClick={() => setCurrentPage('verify')}
              onInstitutionsClick={() => setCurrentPage('institutions')}
              onEmployersClick={() => setCurrentPage('employers')}
            />
            <FeaturesSection />
            <TestimonialsSection />
          </>
        );
      case 'verify':
        return (
          <div className="min-h-screen bg-gray-50 py-12">
            <UploadModule />
          </div>
        );
      case 'institutions':
        return (
          <div className="min-h-screen bg-gray-50 py-12">
            <InstitutionsPage />
          </div>
        );
      case 'employers':
        return (
          <div className="min-h-screen bg-gray-50 py-12">
            <EmployersPage />
          </div>
        );
      case 'admin':
        return (
          <div className="min-h-screen bg-gray-50 py-12">
            <AdminDashboard />
          </div>
        );
      default:
        return (
          <>
            <HeroSection 
              onVerifyClick={() => setCurrentPage('verify')}
              onInstitutionsClick={() => setCurrentPage('institutions')}
              onEmployersClick={() => setCurrentPage('employers')}
            />
            <FeaturesSection />
            <TestimonialsSection />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {!showAuth && (
        <Navbar 
          currentPage={currentPage}
          onPageChange={handlePageChange}
          onAuthClick={handleAuthClick}
        />
      )}
      
      <main>
        {renderPage()}
      </main>

      {!showAuth && <Footer />}
    </div>
  );
};

export default AppLayout;