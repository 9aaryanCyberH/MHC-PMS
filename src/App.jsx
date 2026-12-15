import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { Toast } from './components/common/Toast';
import { ActionLoader } from './components/common/ActionLoader';
import { LandingView } from './components/modules/LandingView';
import { LoginView } from './components/modules/LoginView';
import { DashboardView } from './components/modules/DashboardView';
import { AvailabilityView } from './components/modules/AvailabilityView';
import { AppointmentsView } from './components/modules/AppointmentsView';
import { PatientRecordsView } from './components/modules/PatientRecordsView';
import { PrescriptionsLabView } from './components/modules/PrescriptionsLabView';
import { DoctorsView } from './components/modules/DoctorsView';
import { ProfileView } from './components/modules/ProfileView';
import { BookAppointmentModal } from './components/modules/BookAppointmentModal';
import { DoctorClinicalView } from './components/modules/DoctorClinicalView';
import { ReceptionistDeskView } from './components/modules/ReceptionistDeskView';
import { AdminGovernanceView } from './components/modules/AdminGovernanceView';

const MainLayout = () => {
  const { 
    isAuthenticated, 
    publicView,
    currentRole,
    activeTab, 
    isBookingModalOpen, 
    setIsBookingModalOpen,
    slotToBook,
    setSlotToBook,
    isSidebarCollapsed 
  } = useApp();

  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // If unauthenticated, show either public landing page or login view
  if (!isAuthenticated) {
    if (publicView === 'landing') {
      return (
        <>
          <LandingView />
          <ActionLoader />
          <Toast />
        </>
      );
    }

    return (
      <>
        <LoginView />
        <ActionLoader />
        <Toast />
      </>
    );
  }

  const renderActiveModule = () => {
    // Universal profile route for all authenticated stakeholders
    if (activeTab === 'profile') {
      return <ProfileView />;
    }

    // Role-specific routing
    if (currentRole === 'doctor') {
      if (activeTab === 'doctors') return <DoctorsView />;
      if (activeTab === 'records') return <PatientRecordsView />;
      if (activeTab === 'doc-sync' || activeTab === 'adm-sync') return <AdminGovernanceView />;
      if (activeTab === 'prescriptions-lab') return <PrescriptionsLabView />;
      if (activeTab === 'appointments') return <AppointmentsView />;
      return <DoctorClinicalView />;
    }

    if (currentRole === 'receptionist') {
      if (activeTab === 'doctors') return <DoctorsView />;
      if (activeTab === 'appointments') return <AppointmentsView />;
      if (activeTab === 'records') return <PatientRecordsView />;
      if (activeTab === 'rec-sync' || activeTab === 'adm-sync') return <AdminGovernanceView />;
      return <ReceptionistDeskView />;
    }

    if (currentRole === 'admin') {
      if (activeTab === 'doctors') return <DoctorsView />;
      if (activeTab === 'records') return <PatientRecordsView />;
      return <AdminGovernanceView />;
    }

    // Default: Patient Role
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView />;
      case 'availability':
      case 'book-appointment':
        return <AvailabilityView />;
      case 'appointments':
        return <AppointmentsView />;
      case 'records':
        return <PrescriptionsLabView />;
      case 'prescriptions-lab':
        return <PrescriptionsLabView />;
      case 'doctors':
        return <DoctorsView />;
      case 'profile':
        return <ProfileView />;
      default:
        return <DashboardView />;
    }
  };

  const getRoleFooterLabel = () => {
    switch (currentRole) {
      case 'admin':
        return 'System Administration & Governance Console • Central Database Synchronized';
      case 'doctor':
        return 'Attending Clinician Consultation Suite • Confidential Psychiatric Records';
      case 'receptionist':
        return 'Front Desk Admissions & Scheduling Terminal • Active Clinic Node';
      default:
        return 'Confidential Patient Health Portal • 256-Bit Encrypted Healthcare Records';
    }
  };

  return (
    <div className="min-h-screen bg-slate-200/55 flex flex-col selection:bg-indigo-600 selection:text-white">
      <div className="flex flex-1">
        {/* Left Navigation Sidebar */}
        <Sidebar isMobileOpen={isMobileOpen} setIsMobileOpen={setIsMobileOpen} />

        {/* Main Application Area */}
        <div className="flex-1 flex flex-col min-w-0 lg:pl-[19rem]">
          {/* Top Bar / Header */}
          <Header setIsMobileOpen={setIsMobileOpen} />

          {/* Primary View Area */}
          <main className="flex-1 mx-2 my-2 lg:mx-4 lg:my-3 p-4 sm:p-6 lg:p-7 bg-white/95 border border-slate-200/90 rounded-3xl shadow-[0_12px_32px_-8px_rgba(15,23,42,0.14),0_4px_12px_-4px_rgba(15,23,42,0.08)]">
            <div className="max-w-7xl w-full mx-auto">
              {renderActiveModule()}
            </div>
          </main>

          {/* Footer */}
          <footer className="mx-2 mb-2 lg:mx-4 lg:mb-3 rounded-2xl border border-slate-200/90 bg-white/95 py-4 px-6 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2 shadow-[0_8px_24px_-8px_rgba(15,23,42,0.08)]">
            <p>
              <strong>MHC-PMS</strong> — Mental Health Care Patient Management System
            </p>
            <p className="text-[11px] text-slate-400">
              {getRoleFooterLabel()}
            </p>
          </footer>
        </div>
      </div>

      {/* Global Booking Modal */}
      <BookAppointmentModal
        isOpen={isBookingModalOpen}
        onClose={() => {
          setIsBookingModalOpen(false);
          setSlotToBook(null);
        }}
        initialData={slotToBook}
      />

      {/* Global Action Loader (1.25s) */}
      <ActionLoader />

      {/* Global Toast */}
      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
