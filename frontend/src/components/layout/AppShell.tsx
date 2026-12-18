import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';

interface AppShellContextValue {
  sidebarCollapsed: boolean;
  expandSidebar: () => void;
  openMobileSidebar: () => void;
}

const ShellContext = React.createContext<AppShellContextValue>({
  sidebarCollapsed: false,
  expandSidebar: () => {},
  openMobileSidebar: () => {},
});

export function useShellControls() {
  return React.useContext(ShellContext);
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (location.pathname === '/quiz') {
      document.title = 'Safety Quiz | SafeSphere AI';
    } else if (location.pathname === '/settings') {
      document.title = 'Settings | SafeSphere AI';
    } else {
      document.title = 'SafeSphere AI';
    }
  }, [location.pathname]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <ShellContext.Provider
      value={{
        sidebarCollapsed,
        expandSidebar: () => setSidebarCollapsed(false),
        openMobileSidebar: () => setMobileOpen(true),
      }}
    >
      <div className="flex h-dvh w-full overflow-hidden bg-[#0B0F17] text-[#F1F5F9]">
        <a
          href="#main-content"
          className="visually-hidden fixed left-4 top-4 z-50 rounded-lg bg-[#42D9E8] px-3 py-2 text-xs font-semibold text-[#080D18]"
        >
          Skip to main content
        </a>

        <Sidebar
          collapsed={sidebarCollapsed}
          onCollapse={() => setSidebarCollapsed(true)}
          mobileOpen={mobileOpen}
          onCloseMobile={() => setMobileOpen(false)}
        />

        <main
          id="main-content"
          tabIndex={-1}
          className="flex min-w-0 flex-1 flex-col overflow-hidden focus:outline-none"
        >
          {children}
        </main>
      </div>
    </ShellContext.Provider>
  );
}
