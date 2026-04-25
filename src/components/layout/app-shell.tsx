"use client";

import { useState } from "react";
import Sidebar from "./sidebar";
import Header from "./header";
import { Menu, X } from "lucide-react";

interface AppShellProps {
  children: React.ReactNode;
  title?: string;
}

export default function AppShell({ children, title }: AppShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen w-full max-w-[100vw] overflow-x-hidden bg-background">
      {/* Desktop Sidebar — Fixed on the left */}
      <div className="fixed inset-y-0 left-0 z-40 hidden lg:block">
        <Sidebar />
      </div>

      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 h-full w-[260px] animate-slide-right">
            <Sidebar onNavClick={() => setMobileMenuOpen(false)} className="border-r-0" />
          </div>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="absolute left-[270px] top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-card/80 text-foreground backdrop-blur-md shadow-lg"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 max-w-full flex-1 flex-col overflow-x-hidden transition-all duration-300 lg:pl-[260px]">
        <Header title={title} onMenuClick={() => setMobileMenuOpen(true)} />

        <main className="flex-1 p-2 md:p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

