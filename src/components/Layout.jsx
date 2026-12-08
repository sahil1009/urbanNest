import React, { useEffect } from 'react';
import { NavLink, Link, Outlet, useLocation } from 'react-router-dom';

function Layout() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  // Instantly scroll to the top of the window on every route change
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  const navLinkClass = ({ isActive }) =>
    `transition-opacity hover:opacity-70 ${
      isActive ? 'border-b border-current pb-0.5 font-medium' : ''
    }`;

  return (
    <div className="flex min-h-dvh flex-col bg-[#F6F4F0] font-sans text-stone-900">
      {/* Shared Top Navigation */}
      <header
        className={`z-30 flex items-center justify-between px-6 py-7 md:px-12 md:py-9 ${
          isHome
            ? 'absolute top-0 right-0 left-0 text-white'
            : 'border-b border-stone-300 bg-[#F6F4F0] text-stone-900'
        }`}
      >
        <Link
          to="/"
          className="text-xs font-semibold tracking-[0.24em] uppercase"
        >
          URBANNEST
        </Link>

        <nav className="flex items-center gap-7 text-sm font-medium md:gap-9">
          <NavLink to="/projects" className={navLinkClass}>
            Projects
          </NavLink>
          <NavLink to="/studio" className={navLinkClass}>
            Studio
          </NavLink>
          <NavLink to="/enquire" className={navLinkClass}>
            Enquire
          </NavLink>
        </nav>
      </header>

      {/* Active Route Page Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Minimal Shared Footer */}
      {!isHome && (
        <footer className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 border-t border-stone-300 px-6 py-8 text-xs text-stone-500 sm:flex-row md:px-12">
          <p>&copy; {new Date().getFullYear()} UrbanNest Architecture &amp; Interiors.</p>
          <div className="flex gap-6 font-medium">
            <Link to="/" className="hover:text-stone-900">Home</Link>
            <Link to="/projects" className="hover:text-stone-900">Projects</Link>
            <Link to="/studio" className="hover:text-stone-900">Studio</Link>
            <Link to="/enquire" className="hover:text-stone-900">Enquire</Link>
          </div>
        </footer>
      )}
    </div>
  );
}

export default Layout;