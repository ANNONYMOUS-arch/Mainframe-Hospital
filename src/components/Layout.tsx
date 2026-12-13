import { Menu, Phone, Settings2, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { GOOGLE_MAPS_EXTERNAL_URL } from '../config/hospitalConfig';
import { useHospitalConfig } from '../context/HospitalContext';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Us', end: false },
  { to: '/services', label: 'Medical Services', end: false },
  { to: '/team', label: 'Our Team', end: false },
  { to: '/patient-information', label: 'Patient Information', end: false },
  { to: '/contact', label: 'Contact', end: false },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { config, setReviewDrawerOpen } = useHospitalConfig();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-medical-900 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-lg font-bold tracking-tight text-medical-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-medical-700"
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect width="28" height="28" rx="6" fill="#0B3359" />
              <path
                d="M12.25 7.5C12.25 6.94772 12.6977 6.5 13.25 6.5H14.75C15.3023 6.5 15.75 6.94772 15.75 7.5V12.25H20.5C21.0523 12.25 21.5 12.6977 21.5 13.25V14.75C21.5 15.3023 21.0523 15.75 20.5 15.75H15.75V20.5C15.75 21.0523 15.3023 21.5 14.75 21.5H13.25C12.6977 21.5 12.25 21.0523 12.25 20.5V15.75H7.5C6.94772 15.75 6.5 15.3023 6.5 14.75V13.25C6.5 12.6977 6.94772 12.25 7.5 12.25H12.25V7.5Z"
                fill="#FFFFFF"
              />
              <circle cx="20.5" cy="7.5" r="2" fill="#14B8A6" />
            </svg>
            <span>{config.name}</span>
          </Link>

          {/* Zone 2: Clean single-line text navigation links */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 lg:flex"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `shrink-0 whitespace-nowrap border-b-2 py-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-medical-700 ${
                    isActive
                      ? 'border-teal-accent-600 text-medical-950'
                      : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-medical-950'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
          <div className="flex shrink-0 items-center gap-3">
            <Link
              to="/contact"
              className="hidden shrink-0 whitespace-nowrap rounded-lg bg-medical-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-medical-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-medical-900 sm:inline-flex"
            >
              Contact Hospital
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-medical-700 lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {mobileMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile Navigation"
            className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden"
          >
            <div className="mx-auto flex max-w-[1200px] flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-medical-50 text-medical-950 font-semibold'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-medical-950'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="mt-3 flex flex-col gap-2 border-t border-slate-100 pt-3">
                <Link
                  to="/contact"
                  className="flex min-h-[44px] items-center justify-center rounded-lg bg-medical-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-medical-800"
                >
                  Contact Hospital
                </Link>
                <a
                  href={config.telephoneHref}
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-medical-900 transition-colors hover:bg-slate-50"
                >
                  <Phone className="h-4 w-4 text-teal-accent-600" aria-hidden="true" />
                  <span>Call {config.telephoneDisplay}</span>
                </a>
              </div>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="border-t border-slate-200 bg-slate-50 text-slate-700">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <p className="font-display text-lg font-bold tracking-tight text-medical-950">
                {config.name}
              </p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
                {config.addressLine}
                <br />
                {config.cityPostalCountry}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
                <a
                  href={config.telephoneHref}
                  className="inline-flex min-h-[40px] items-center gap-2 font-semibold text-medical-900 underline-offset-4 hover:underline"
                >
                  <Phone className="h-4 w-4 text-teal-accent-600" aria-hidden="true" />
                  <span className="tabular-nums">{config.telephoneDisplay}</span>
                </a>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <a
                  href={GOOGLE_MAPS_EXTERNAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-teal-accent-700 underline-offset-4 hover:underline"
                >
                  View on Google Maps
                </a>
              </div>
              <p className="mt-4 text-xs text-slate-500">
                Listed operating hours: {config.operatingHours}{' '}
                <span className="font-medium text-slate-700">
                  ({config.hoursConfirmed ? 'Confirmed by management' : 'Pending management confirmation'})
                </span>
              </p>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-medical-950">Hospital Pages</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-slate-600 transition-colors hover:text-medical-950 hover:underline underline-offset-4"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-medical-950">Management Preview</h2>
              <p className="mt-3 text-xs leading-relaxed text-slate-600">
                This website preview displays verified contact details and clearly marked
                placeholders awaiting final approval by Mainframe Hospital management.
              </p>
              <button
                type="button"
                onClick={() => setReviewDrawerOpen(true)}
                className="mt-4 inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-medical-950 transition-colors hover:border-medical-700 hover:bg-medical-50 focus-visible:outline-2 focus-visible:outline-medical-700"
              >
                <Settings2 className="h-3.5 w-3.5 text-teal-accent-600" aria-hidden="true" />
                <span>Management Review &amp; Setup</span>
              </button>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>
              &copy; {new Date().getFullYear()} {config.name}. All rights reserved.
            </p>
            <p>
              Online enquiries do not confirm medical appointments. Do not submit sensitive health
              records online.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
