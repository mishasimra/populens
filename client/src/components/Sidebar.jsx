import {
  Sparkles,
  LayoutDashboard,
  LineChart,
  Search,
  LogOut,
  Layers3,
  ChevronDown,
  BrainCircuit,
  Landmark,
  DatabaseZap,
  ChartColumnIncreasing,
  Orbit,
  BarChart3
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

const navItems = [
  { icon: LayoutDashboard, label: "Overview", id: "overview" },
  { icon: LineChart, label: "Forecasts", id: "forecasts" },
  { icon: Search, label: "Explore Data", id: "explore-data" }
];

const moreOptions = [
  {
    icon: BrainCircuit,
    label: "Population Prediction",
    to: "/dashboard/population-prediction"
  },
  {
    icon: Landmark,
    label: "Census 2011 Base Data",
    to: "/dashboard/census"
  },
  {
    icon: DatabaseZap,
    label: "AI-powered Insights",
    to: "/dashboard/ai-insights"
  },
  {
    icon: ChartColumnIncreasing,
    label: "Interactive Charts",
    to: "/dashboard/charts"
  }
];

const Sidebar = ({ user, onLogout, activeSection, onNavigate }) => {
  const location = useLocation();
  const [isMoreOptionsOpen, setIsMoreOptionsOpen] = useState(false);
  const isFeatureRouteActive = moreOptions.some((item) => location.pathname === item.to);

  useEffect(() => {
    if (isFeatureRouteActive) {
      setIsMoreOptionsOpen(true);
    }
  }, [isFeatureRouteActive]);

  return (
    <motion.aside
      initial={{ opacity: 0.94, x: -22 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="glass-panel-strong sidebar-glow-border sidebar-dock sticky top-4 hidden h-[calc(100vh-2rem)] w-[19.5rem] shrink-0 overflow-hidden rounded-[38px] p-5 lg:flex lg:flex-col"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(214,181,109,0.16),transparent_28%),radial-gradient(circle_at_80%_25%,rgba(38,129,110,0.2),transparent_34%),linear-gradient(180deg,rgba(255,255,255,0.03),transparent)]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-gold/40 to-transparent opacity-70" />

      <Link to="/" className="premium-logo-shell relative flex items-center gap-3 rounded-[28px] px-4 py-4 transition duration-300 hover:border-gold/24 hover:bg-white/[0.08]">
        <div className="premium-logo-cluster relative flex h-14 w-14 shrink-0 items-center justify-center rounded-[22px] text-ink shadow-[0_18px_36px_rgba(214,181,109,0.18)]">
          <div className="premium-logo-core flex h-full w-full items-center justify-center rounded-[22px] border border-white/12 bg-[linear-gradient(135deg,#f0d599,#b88b31)]">
            <BrainCircuit size={22} />
          </div>
          <div className="premium-logo-ring absolute inset-[5px] rounded-[18px] border border-emerald-300/28" />
          <Orbit size={17} className="premium-logo-orbit absolute text-emerald-100/85" />
          <BarChart3 size={11} className="absolute -bottom-1 -left-1 text-gold" />
          <Sparkles size={11} className="absolute -right-1 -top-1 text-white/90" />
        </div>
        <div className="min-w-0">
          <p className="premium-logo-wordmark bg-gradient-to-r from-[#fff8ea] via-[#efcf86] to-[#d4f3e4] bg-clip-text font-display text-[1.52rem] text-transparent">
            Populens
          </p>
          <p className="truncate text-[10px] uppercase tracking-[0.34em] text-cream/52">
            Population Intelligence Suite
          </p>
        </div>
      </Link>

      <div className="glass-panel-soft relative mt-8 rounded-[30px] p-3.5">
        <div className="mb-3 flex items-center justify-between px-2">
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold/88">Workspace</p>
          <span className="rounded-full border border-white/10 bg-white/8 px-2.5 py-1 text-[10px] text-cream/62">
            Secure
          </span>
        </div>

        <div className="space-y-2.5">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;

            return (
              <motion.button
                key={item.label}
                type="button"
                whileHover={{ x: 12, y: -2 }}
                whileTap={{ scale: 0.995 }}
                onClick={() => onNavigate?.(item.id)}
                className={`group relative flex w-full items-center gap-3 rounded-[22px] border px-3.5 py-3.5 text-left transition duration-300 ${
                  isActive
                    ? "active-soft-pulse border-gold/45 bg-[linear-gradient(135deg,rgba(214,181,109,0.2),rgba(34,122,105,0.14))] text-cream shadow-[0_18px_36px_rgba(214,181,109,0.16),0_0_0_1px_rgba(214,181,109,0.08),inset_0_1px_0_rgba(255,255,255,0.1)]"
                    : "border-white/8 bg-white/[0.035] text-cream/78 hover:border-gold/16 hover:bg-white/[0.08] hover:text-cream hover:shadow-[0_14px_28px_rgba(6,25,22,0.18)]"
                }`}
              >
                <span
                  className={`absolute bottom-2 left-2 top-2 w-[3px] rounded-full transition duration-300 ${
                    isActive ? "bg-gold shadow-[0_0_14px_rgba(214,181,109,0.85)]" : "bg-transparent"
                  }`}
                />
                {isActive ? <span className="sidebar-active-ripple absolute left-1.5 top-1/2 h-7 w-7 -translate-y-1/2 rounded-full" /> : null}
                <span
                  className={`icon-micro-glow flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border transition duration-300 ${
                    isActive
                      ? "border-gold/35 bg-gold/14 text-gold shadow-[0_12px_28px_rgba(214,181,109,0.18)]"
                      : "border-white/10 bg-ink/35 text-gold/90 group-hover:border-gold/20 group-hover:bg-ink/45"
                  }`}
                >
                  <item.icon size={17} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[0.95rem] font-medium">{item.label}</span>
                  <span className="mt-0.5 block text-[11px] uppercase tracking-[0.2em] text-cream/42">
                    Dashboard view
                  </span>
                </span>
                <span
                  className={`h-2.5 w-2.5 rounded-full transition duration-300 ${
                    isActive
                      ? "bg-gold shadow-[0_0_18px_rgba(214,181,109,0.82)]"
                      : "bg-white/12 group-hover:bg-gold/55 group-hover:shadow-[0_0_14px_rgba(214,181,109,0.55)]"
                  }`}
                />
              </motion.button>
            );
          })}

          <div className="overflow-hidden rounded-[26px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.025))] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
            <motion.button
              type="button"
              whileHover={{ x: 8, y: -1 }}
              whileTap={{ scale: 0.995 }}
              onClick={() => setIsMoreOptionsOpen((value) => !value)}
              aria-expanded={isMoreOptionsOpen}
              className={`group flex w-full items-center justify-between gap-3 px-3.5 py-3.5 text-left transition duration-300 ${
                isMoreOptionsOpen || isFeatureRouteActive
                  ? "border-b border-gold/16 bg-[linear-gradient(135deg,rgba(214,181,109,0.22),rgba(255,255,255,0.08))] text-cream shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                  : "text-cream/78 hover:bg-white/[0.06] hover:text-cream"
              }`}
            >
              <span className="flex min-w-0 items-center gap-3">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border ${
                    isMoreOptionsOpen || isFeatureRouteActive
                      ? "border-gold/35 bg-gold/14 text-gold shadow-[0_10px_24px_rgba(214,181,109,0.16)]"
                      : "border-white/10 bg-ink/35 text-gold/90"
                  }`}
                >
                  <Layers3 size={17} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.95rem] font-medium">More Options</span>
                  <span className="mt-0.5 block text-[11px] uppercase tracking-[0.2em] text-cream/42">
                    Feature gallery
                  </span>
                </span>
              </span>
              <ChevronDown
                size={18}
                className={`shrink-0 text-gold transition duration-300 ${isMoreOptionsOpen ? "rotate-180" : ""}`}
              />
            </motion.button>

            <AnimatePresence initial={false}>
              {isMoreOptionsOpen ? (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="overflow-hidden border-t border-white/8"
                >
                  <motion.div
                    initial={{ y: -8, opacity: 0.7 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -8, opacity: 0 }}
                    transition={{ duration: 0.24 }}
                    className="m-3 rounded-[24px] border border-gold/16 bg-[linear-gradient(180deg,rgba(12,42,37,0.84),rgba(7,29,24,0.72))] p-2.5 shadow-[0_22px_42px_rgba(5,23,20,0.24),0_0_0_1px_rgba(214,181,109,0.05)] backdrop-blur-3xl"
                  >
                    <div className="mb-2 px-2 pb-1 text-[10px] uppercase tracking-[0.26em] text-gold/85">
                      Explore more
                    </div>
                    <div className="space-y-2">
                      {moreOptions.map((item, index) => (
                        <motion.div
                          key={item.to}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ delay: index * 0.06, duration: 0.22 }}
                        >
                          <NavLink
                            to={item.to}
                            className={({ isActive }) =>
                              `group flex items-center gap-3 rounded-[18px] border px-3 py-3 text-sm transition duration-300 ${
                                isActive
                                  ? "border-gold/35 bg-[linear-gradient(135deg,rgba(214,181,109,0.18),rgba(34,122,105,0.16))] text-cream shadow-[0_14px_30px_rgba(214,181,109,0.16)]"
                                  : "border-white/10 bg-black/10 text-cream/74 hover:-translate-y-0.5 hover:border-gold/22 hover:bg-white/[0.08] hover:text-cream hover:shadow-[0_0_22px_rgba(214,181,109,0.2)]"
                              }`
                            }
                          >
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl border border-white/8 bg-ink/28 text-gold transition duration-300 group-hover:border-gold/28 group-hover:bg-ink/40 group-hover:shadow-[0_0_18px_rgba(214,181,109,0.22)]">
                              <item.icon size={15} />
                            </span>
                            <span className="min-w-0 flex-1">{item.label}</span>
                          </NavLink>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="glass-panel-soft animated-border relative mt-auto overflow-hidden rounded-[30px] p-5">
        <div className="pointer-events-none absolute right-0 top-0 h-24 w-24 rounded-full bg-gold/12 blur-2xl" />
        <div className="relative flex items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-gold/20 bg-gold/12 text-gold">
            <ShieldBadge />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-[0.2em] text-gold/85">Secure Session</p>
            <p className="mt-2 truncate font-display text-xl text-cream">{user?.name}</p>
            <p className="mt-1 truncate text-sm text-cream/56">{user?.email}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="gold-shine relative mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gold px-4 py-3 font-semibold text-ink transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgba(214,181,109,0.24)] hover:brightness-105"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </motion.aside>
  );
};

const ShieldBadge = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
    <path
      d="M12 3l7 3v5c0 4.5-2.9 8.6-7 10-4.1-1.4-7-5.5-7-10V6l7-3z"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path d="M9.5 12.3l1.7 1.7 3.5-3.9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export default Sidebar;
