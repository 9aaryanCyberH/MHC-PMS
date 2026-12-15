import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  CalendarClock, 
  CalendarPlus, 
  CalendarCheck, 
  FileSpreadsheet, 
  FileText, 
  Stethoscope, 
  User, 
  LogOut, 
  HeartPulse, 
  ChevronRight, 
  PanelLeftClose,
  X,
  Users,
  ShieldCheck,
  Building,
  Shield,
  ArrowRightLeft,
  Clock,
  Pill,
  FlaskConical,
  ShieldAlert,
  CreditCard,
  HeartHandshake,
  UserCheck,
  UserCog,
  BarChart3,
  RefreshCw,
  BellRing,
  Edit3
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AarogyamLogo } from '../common/AarogyamLogo';

export const Sidebar = ({ isMobileOpen, setIsMobileOpen }) => {
  const { 
    activeTab, 
    setActiveTab, 
    logout, 
    currentRole,
    currentUser,
    patientProfile,
    appointments,
    isSidebarCollapsed,
    setIsSidebarCollapsed 
  } = useApp();

  // Strict role & patient data isolation for upcoming appointments badge
  const userUpcomingAppointments = React.useMemo(() => {
    if (currentRole === 'patient') {
      const activeId = patientProfile?.id || currentUser?.id;
      const activeName = patientProfile?.fullName || currentUser?.fullName || currentUser?.name;
      if (!activeId && !activeName) return [];
      return appointments.filter(a => 
        a.status === 'Upcoming' && 
        ((activeId && a.patientId === activeId) || (activeName && a.patientName === activeName))
      );
    }
    if (currentRole === 'doctor') {
      return appointments.filter(a => a.status === 'Upcoming');
    }
    return appointments.filter(a => a.status === 'Upcoming');
  }, [appointments, currentRole, currentUser, patientProfile]);

  // Hide badge if the user is actively viewing their appointments
  const upcomingCount = activeTab === 'appointments' ? 0 : userUpcomingAppointments.length;

  const handleNav = (tabId) => {
    setActiveTab(tabId);
    if (setIsMobileOpen) setIsMobileOpen(false);
  };

  const handleCloseSidebar = () => {
    if (setIsMobileOpen) setIsMobileOpen(false);
    setIsSidebarCollapsed(true);
  };

  // Define role-specific navigation menus with explicit use case features
  const getNavSections = () => {
    if (currentRole === 'doctor') {
      return [
        {
          title: 'CLINICAL SUITE',
          items: [
            { id: 'doc-queue', label: 'Consultation Queue', icon: Clock, badge: upcomingCount > 0 ? upcomingCount : null },
            { id: 'doc-patients', label: 'Psychiatric EHR Dossiers', icon: FileText },
            { id: 'doc-prescriptions', label: 'e-Prescribing & Treatments', icon: Pill },
            { id: 'doc-labs', label: 'Diagnostic & Lab Scales', icon: FlaskConical },
            { id: 'doc-alerts', label: 'Health Risk Alerts', icon: ShieldAlert, highlight: true },
            { id: 'doc-speciality', label: 'My Speciality Profile', icon: Stethoscope }
          ]
        },
        {
          title: 'HOSPITAL & EHR',
          items: [
            { id: 'records', label: 'EHR Records (Excel)', icon: FileSpreadsheet, highlight: true },
            { id: 'doc-sync', label: 'Cloud & Database Sync', icon: RefreshCw },
            { id: 'doctors', label: 'Specialist Directory', icon: Users }
          ]
        },
        {
          title: 'ACCOUNT',
          items: [
            { id: 'profile', label: 'Doctor Profile & Photo', icon: User }
          ]
        }
      ];
    }

    if (currentRole === 'receptionist') {
      return [
        {
          title: 'FRONT DESK',
          items: [
            { id: 'rec-schedule', label: 'Book & Cancel Appointments', icon: CalendarPlus, badge: upcomingCount > 0 ? upcomingCount : null },
            { id: 'rec-patients', label: 'Patient Intake & Records', icon: Users },
            { id: 'rec-visitors', label: 'Visitor Details & Lounge', icon: UserCheck },
            { id: 'rec-billing', label: 'Payments & Billing', icon: CreditCard },
            { id: 'rec-counselling', label: 'Counselling Sessions', icon: HeartHandshake }
          ]
        },
        {
          title: 'HOSPITAL & EHR',
          items: [
            { id: 'records', label: 'EHR Records (Excel)', icon: FileSpreadsheet, highlight: true },
            { id: 'rec-sync', label: 'Cloud & Database Sync', icon: RefreshCw },
            { id: 'doctors', label: 'Specialist Directory', icon: Stethoscope }
          ]
        },
        {
          title: 'ACCOUNT',
          items: [
            { id: 'profile', label: 'Front Desk Profile & Photo', icon: User }
          ]
        }
      ];
    }

    if (currentRole === 'admin') {
      return [
        {
          title: 'GOVERNANCE',
          items: [
            { id: 'adm-accounts', label: 'User Account Governance', icon: UserCog },
            { id: 'adm-reports', label: 'Clinical & Legal Reports', icon: BarChart3 },
            { id: 'adm-sync', label: 'Cloud & Database Sync', icon: RefreshCw },
            { id: 'adm-audit', label: 'Security & Audit Trail', icon: ShieldAlert, highlight: true },
            { id: 'adm-broadcasts', label: 'Broadcast Announcements', icon: BellRing }
          ]
        },
        {
          title: 'HOSPITAL & EHR',
          items: [
            { id: 'records', label: 'EHR Records (Excel)', icon: FileSpreadsheet, highlight: true },
            { id: 'doctors', label: 'Specialist Directory', icon: Stethoscope }
          ]
        },
        {
          title: 'ACCOUNT',
          items: [
            { id: 'profile', label: 'Admin Profile & Photo', icon: User }
          ]
        }
      ];
    }

    // Default: Patient
    return [
      {
        title: null,
        items: [
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard }
        ]
      },
      {
        title: 'APPOINTMENTS',
        items: [
          { 
            id: 'availability', 
            label: 'Check Doctor Availability', 
            icon: CalendarClock,
            highlight: true
          },
          { id: 'book-appointment', label: 'Book Appointment', icon: CalendarPlus },
          { 
            id: 'appointments', 
            label: 'My Appointments', 
            icon: CalendarCheck,
            badge: upcomingCount > 0 ? upcomingCount : null
          }
        ]
      },
      {
        title: 'CARE & PRESCRIPTIONS',
        items: [
          { id: 'prescriptions-lab', label: 'Prescriptions & Lab Reports', icon: FileText }
        ]
      },
      {
        title: 'SPECIALISTS',
        items: [
          { id: 'doctors', label: 'Doctor Information', icon: Stethoscope }
        ]
      },
      {
        title: 'ACCOUNT',
        items: [
          { id: 'profile', label: 'Profile & Settings', icon: User }
        ]
      }
    ];
  };

  const navSections = getNavSections();

  return (
    <>
      {/* Mobile backdrop */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-xs lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      <aside className={`
        fixed top-0 bottom-0 left-0 z-40 w-72 bg-white text-slate-700 flex flex-col border-r border-slate-200/80 transition-all duration-300 ease-in-out
        ${isMobileOpen ? 'translate-x-0' : isSidebarCollapsed ? '-translate-x-full' : 'translate-x-0'}
      `}>
        {/* Brand Header with Collapse Button */}
        <div className="h-16 px-5 flex items-center justify-between border-b border-slate-100">
          <AarogyamLogo size="sm" variant="light" subtitle={null} />

          <button
            onClick={handleCloseSidebar}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
            title="Close sidebar navigation"
            aria-label="Close sidebar"
          >
            <PanelLeftClose className="w-4 h-4 hidden lg:block" />
            <X className="w-4 h-4 lg:hidden" />
          </button>
        </div>

        {/* Navigation List */}
        <nav className="flex-1 overflow-y-auto px-3.5 py-4 space-y-6 scrollbar-thin">
          {navSections.map((section, idx) => (
            <div key={idx}>
              {section.title && (
                <p className="px-2.5 text-[11px] font-semibold tracking-wider text-slate-400 uppercase mb-2">
                  {section.title}
                </p>
              )}
              <div className="space-y-0.5">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNav(item.id)}
                      className={`
                        w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-[13px] transition-colors group cursor-pointer
                        ${isActive 
                          ? 'bg-slate-100 text-slate-950 font-semibold' 
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium'
                        }
                      `}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon className={`w-[18px] h-[18px] shrink-0 transition-colors ${
                          isActive ? 'text-slate-900' : 'text-slate-400 group-hover:text-slate-600'
                        }`} />
                        <span className="truncate">{item.label}</span>
                      </div>

                      {item.badge && (
                        <span className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${
                          isActive ? 'bg-slate-200 text-slate-800' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Minimalist Footer: User Profile & Sign Out */}
        <div className="p-3.5 border-t border-slate-100 flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleNav('profile')}
            className="flex-1 min-w-0 flex items-center gap-2.5 p-2 rounded-xl hover:bg-slate-50 transition text-left cursor-pointer group"
            title="View & edit profile"
          >
            <img 
              src={currentUser?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200'} 
              alt={currentUser?.fullName || currentUser?.name || 'User'} 
              className="w-8 h-8 rounded-full object-cover border border-slate-200 shrink-0"
            />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-slate-900 truncate">{currentUser?.fullName || currentUser?.name}</p>
              <p className="text-[11px] text-slate-400 truncate capitalize">{currentRole} • {currentUser?.id}</p>
            </div>
          </button>

          <button
            type="button"
            onClick={logout}
            title="Sign Out"
            aria-label="Sign Out"
            className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer shrink-0"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>
    </>
  );
};
