import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  Menu,
  X,
  LayoutGrid,
  Truck,
  ActivitySquare,
  Bell,
  LineChart,
  AlertTriangle,
  ScanLine,
  Settings,
  Search,
} from "lucide-react";

/**
 * Smart Rental System — Navbar
 *
 * Features
 * - Responsive (desktop + mobile drawer)
 * - Active link highlighting via NavLink
 * - Alerts badge (props.alertsCount)
 * - Compact search input (emits onSearch callback)
 * - Accessible: semantic nav/aria roles, keyboard focus styles
 *
 * Usage:
 * <Navbar alertsCount={3} onSearch={(q)=>{...}} />
 */
export default function Navbar({ alertsCount = 0, onSearch }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  const links = [
    { to: "/", label: "Dashboard", icon: LayoutGrid },
    { to: "/check", label: "Check In/Out", icon: ScanLine },
    { to: "/usage", label: "Usage Logs", icon: ActivitySquare },
    { to: "/alerts", label: "Alerts", icon: Bell, badge: alertsCount },
    { to: "/forecast", label: "Forecast", icon: LineChart },
    { to: "/anomalies", label: "Anomalies", icon: AlertTriangle },
    { to: "/trucks", label: "Assets", icon: Truck },
    { to: "/settings", label: "Settings", icon: Settings },
  ];

  const LinkItem = ({ to, label, Icon, badge }) => (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-2 px-3 py-2 rounded-xl transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-500 ` +
        (isActive
          ? "bg-indigo-600 text-white"
          : "text-slate-200 hover:bg-slate-700")
      }
      onClick={() => setOpen(false)}
    >
      <Icon className="w-4 h-4" aria-hidden />
      <span className="text-sm font-medium">{label}</span>
      {badge > 0 && (
        <span className="ml-1 inline-flex items-center justify-center text-[10px] font-semibold w-5 h-5 rounded-full bg-rose-500 text-white">
          {badge}
        </span>
      )}
    </NavLink>
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch?.(q);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800 bg-slate-900/90 backdrop-blur">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between">
          {/* Left: brand + hamburger */}
          <div className="flex items-center gap-3">
            <button
              className="md:hidden inline-flex items-center justify-center rounded-xl p-2 text-slate-200 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 text-white shadow">
                <Truck className="h-4 w-4" />
              </div>
              <div className="leading-tight">
                <div className="text-sm font-semibold text-white">
                  Smart Rental
                </div>
                <div className="text-[11px] text-slate-400">
                  Tracking System
                </div>
              </div>
            </Link>
          </div>

          {/* Center: desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {links.map(({ to, label, icon: Icon, badge }) => (
              <LinkItem
                key={to}
                to={to}
                label={label}
                Icon={Icon}
                badge={badge}
              />
            ))}
          </div>

          {/* Right: search and quick actions */}
          <div className="flex items-center gap-2">
            <form onSubmit={handleSubmit} className="hidden sm:block">
              <label className="sr-only" htmlFor="global-search">
                Search
              </label>
              <div className="relative">
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  id="global-search"
                  type="search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search equipment, site, operator…"
                  className="w-64 rounded-xl border border-slate-700 bg-slate-800 pl-8 pr-3 py-1.5 text-sm text-slate-100 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
                />
              </div>
            </form>

            <Link
              to="/alerts"
              className="relative inline-flex items-center justify-center rounded-xl p-2 text-slate-200 hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-indigo-500"
              aria-label="Alerts"
            >
              <Bell className="h-5 w-5" />
              {alertsCount > 0 && (
                <span className="absolute -right-1 -top-1 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-semibold text-white">
                  {alertsCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile drawer */}
        <div
          className={`md:hidden overflow-hidden transition-[max-height] duration-300 ${
            open ? "max-h-96" : "max-h-0"
          }`}
          aria-hidden={!open}
        >
          <div className="grid grid-cols-2 gap-2 pb-3 pt-2">
            {links.map(({ to, label, icon: Icon, badge }) => (
              <LinkItem
                key={to}
                to={to}
                label={label}
                Icon={Icon}
                badge={badge}
              />
            ))}
          </div>
          <form onSubmit={handleSubmit} className="pb-3">
            <label className="sr-only" htmlFor="global-search-mobile">
              Search
            </label>
            <div className="relative">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                id="global-search-mobile"
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search equipment, site, operator…"
                className="w-full rounded-xl border border-slate-700 bg-slate-800 pl-8 pr-3 py-2 text-sm text-slate-100 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </form>
        </div>
      </nav>
    </header>
  );
}
