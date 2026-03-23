'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth-store';
import {
  LogOut,
  Calendar,
  Users,
  LayoutDashboard,
  Menu,
  X,
  Bell,
  ChevronDown,
  Activity,
  Shield,
  User,
  Settings,
} from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

const mainNavigation = [
  { href: '/activities', label: 'Actividades', icon: Activity },
  { href: '/community',  label: 'Comunidad',   icon: Users },
  { href: '/calendar',   label: 'Mi Agenda',    icon: Calendar },
];

function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5f27cd] rounded-lg"
      aria-label="Club 55+ — Inicio"
    >
      {/* SVG icon */}
      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5f27cd] to-[#7c3aed] flex items-center justify-center shadow-md flex-shrink-0">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C8.5 2 5.5 4.5 5.5 8C5.5 10.5 7 12.5 9 13.5C7 14.5 5 16.5 5 19.5C5 20.3 5.7 21 6.5 21H17.5C18.3 21 19 20.3 19 19.5C19 16.5 17 14.5 15 13.5C17 12.5 18.5 10.5 18.5 8C18.5 4.5 15.5 2 12 2Z" fill="white" fillOpacity="0.9"/>
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-[1.3rem] font-black tracking-tight text-[#1e1b26] group-hover:text-[#5f27cd] transition-colors">
          Club <span className="text-[#5f27cd]">55+</span>
        </span>
        <span className="text-[0.7rem] font-semibold tracking-widest text-[#9b93b0] uppercase">
          Comunidad Digital
        </span>
      </div>
    </Link>
  );
}

function UserDropdown({ user, role, onLogout }: { user: { firstName?: string; email?: string } | null; role: string | null; onLogout: () => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const dashboardHref =
    role === 'ADMIN' ? '/admin' :
    role === 'PROVIDER' ? '/providers/dashboard' :
    '/dashboard';

  const roleLabel =
    role === 'ADMIN' ? 'Coordinador' :
    role === 'PROVIDER' ? 'Aliado Proveedor' :
    'Miembro 55+';

  const initial = user?.firstName?.charAt(0)?.toUpperCase() ?? 'U';

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2.5 pl-3 pr-4 py-2 rounded-full border-2 border-[#ede8fb] hover:border-[#5f27cd] hover:bg-[#f7f4fe] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5f27cd]"
        aria-expanded={open}
        aria-haspopup="true"
      >
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#5f27cd] to-[#7c3aed] flex items-center justify-center text-white font-bold text-sm">
          {initial}
        </div>
        <div className="hidden sm:flex flex-col text-left leading-none">
          <span className="text-[0.875rem] font-bold text-[#1e1b26]">{user?.firstName ?? 'Usuario'}</span>
          <span className="text-[0.7rem] font-semibold text-[#5f27cd] uppercase tracking-wide">{roleLabel}</span>
        </div>
        <ChevronDown className={`w-4 h-4 text-[#9b93b0] transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-60 bg-white border border-[#e4dff5] rounded-2xl shadow-2xl z-50 overflow-hidden animate-fade-in">
          {/* Header */}
          <div className="px-4 py-3 bg-[#f7f4fe] border-b border-[#e4dff5]">
            <p className="font-bold text-[0.95rem] text-[#1e1b26]">{user?.firstName} {user?.email ? '' : ''}</p>
            <p className="text-xs text-[#9b93b0] mt-0.5">{user?.email}</p>
          </div>

          <div className="py-1.5">
            <Link
              href={dashboardHref}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-4 py-3 text-[0.95rem] font-semibold text-[#42394f] hover:bg-[#f7f4fe] hover:text-[#5f27cd] transition-colors"
            >
              <LayoutDashboard className="w-4 h-4" /> Mi Panel
            </Link>
            <Link
              href="/profile"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-4 py-3 text-[0.95rem] font-semibold text-[#42394f] hover:bg-[#f7f4fe] hover:text-[#5f27cd] transition-colors"
            >
              <User className="w-4 h-4" /> Mi Perfil
            </Link>
            <Link
              href="/notifications"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-4 py-3 text-[0.95rem] font-semibold text-[#42394f] hover:bg-[#f7f4fe] hover:text-[#5f27cd] transition-colors"
            >
              <Bell className="w-4 h-4" /> Notificaciones
            </Link>
            {role === 'ADMIN' && (
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-4 py-3 text-[0.95rem] font-semibold text-[#42394f] hover:bg-[#f7f4fe] hover:text-[#5f27cd] transition-colors"
              >
                <Shield className="w-4 h-4" /> Administración
              </Link>
            )}
          </div>

          <div className="border-t border-[#e4dff5] py-1.5">
            <button
              onClick={() => { setOpen(false); onLogout(); }}
              className="flex items-center gap-3 w-full px-4 py-3 text-[0.95rem] font-semibold text-red-600 hover:bg-red-50 transition-colors"
            >
              <LogOut className="w-4 h-4" /> Cerrar sesión
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, role, clearSession } = useAuthStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setIsMobileMenuOpen(false); }, [pathname]);

  function onLogout() { clearSession(); router.push('/auth/login'); }

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-white/98 backdrop-blur-md border-b border-[#e4dff5] shadow-[0_2px_12px_rgba(30,27,38,0.07)] py-3'
          : 'bg-white/95 backdrop-blur-sm border-b border-[#f0ecfa] py-4'
      }`}
    >
      <div className="container-wide flex items-center justify-between gap-4">
        <Logo />

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Navegación principal">
          {mainNavigation.map((link) => {
            const isActive = pathname?.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative flex items-center gap-2 font-semibold text-[1rem] transition-all px-4 py-2.5 rounded-xl ${
                  isActive
                    ? 'text-[#5f27cd] bg-[#f7f4fe]'
                    : 'text-[#6b6080] hover:text-[#5f27cd] hover:bg-[#f7f4fe]'
                }`}
              >
                <link.icon className={`w-4 h-4 ${isActive ? 'text-[#5f27cd]' : 'text-[#9b93b0]'}`} />
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-[#5f27cd] rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          {role ? (
            <UserDropdown user={user} role={role} onLogout={onLogout} />
          ) : (
            <>
              <Link
                href="/auth/login"
                className="font-semibold text-[1rem] text-[#6b6080] hover:text-[#5f27cd] px-4 py-2 rounded-xl hover:bg-[#f7f4fe] transition-all"
              >
                Ingresar
              </Link>
              <Link href="/auth/register" className="btn btn-primary !min-h-[44px] !text-[0.95rem] !px-5">
                Unirme Gratis
              </Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden flex items-center justify-center w-11 h-11 rounded-xl text-[#6b6080] hover:bg-[#f7f4fe] hover:text-[#5f27cd] border border-[#e4dff5] transition-all"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-expanded={isMobileMenuOpen}
          aria-label="Abrir menú"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-[#e4dff5] shadow-2xl z-50">
          <div className="px-4 py-5 flex flex-col gap-2">
            <nav className="flex flex-col gap-1">
              {mainNavigation.map((link) => {
                const isActive = pathname?.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center gap-4 px-4 py-4 rounded-xl font-semibold text-[1.05rem] transition-all ${
                      isActive
                        ? 'bg-[#f7f4fe] text-[#5f27cd]'
                        : 'text-[#42394f] hover:bg-[#f7f4fe] hover:text-[#5f27cd]'
                    }`}
                  >
                    <link.icon className={`w-5 h-5 ${isActive ? 'text-[#5f27cd]' : 'text-[#9b93b0]'}`} />
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="border-t border-[#f0ecfa] my-2" />

            {role ? (
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3 px-4 py-3 bg-[#f7f4fe] rounded-xl">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#5f27cd] to-[#7c3aed] flex items-center justify-center text-white font-bold text-lg">
                    {user?.firstName?.charAt(0)?.toUpperCase() ?? 'U'}
                  </div>
                  <div>
                    <p className="font-bold text-[#1e1b26]">{user?.firstName}</p>
                    <p className="text-xs font-semibold text-[#5f27cd] uppercase tracking-wide">
                      {role === 'ADMIN' ? 'Coordinador' : role === 'PROVIDER' ? 'Aliado' : 'Miembro 55+'}
                    </p>
                  </div>
                </div>
                <Link
                  href={role === 'ADMIN' ? '/admin' : role === 'PROVIDER' ? '/providers/dashboard' : '/dashboard'}
                  className="btn btn-secondary w-full !justify-start"
                >
                  <LayoutDashboard className="w-5 h-5" /> Mi Panel
                </Link>
                <Link href="/profile" className="btn btn-ghost w-full !justify-start">
                  <User className="w-5 h-5" /> Mi Perfil
                </Link>
                <button
                  onClick={onLogout}
                  className="flex items-center gap-3 w-full px-5 py-4 rounded-xl text-red-600 font-bold bg-red-50 hover:bg-red-100 transition-colors mt-1"
                >
                  <LogOut className="w-5 h-5" /> Cerrar sesión
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <Link href="/auth/register" className="btn btn-primary w-full text-[1.05rem]">
                  Unirme Gratis
                </Link>
                <Link href="/auth/login" className="btn btn-secondary w-full text-[1.05rem]">
                  Ya tengo cuenta — Ingresar
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}