import {
  Sparkles,
  LayoutDashboard,
  LineChart,
  Search,
  LogOut,
  Layers3,
  BrainCircuit,
  Landmark,
  DatabaseZap,
  ChartColumnIncreasing,
  Orbit,
  BarChart3,
  X
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { setSelectedFeature } from "../utils/featureRouting";

const navItems = [
  { icon: LayoutDashboard, label: "Overview", id: "overview" },
  { icon: LineChart, label: "Forecasts", id: "forecasts" },
  { icon: Search, label: "Explore Data", id: "explore-data" }
];

const moreOptions = [
  {
    icon: BrainCircuit,
    label: "Population Prediction",
    to: "/dashboard/population-prediction",
    featureKey: "population"
  },
  {
    icon: Landmark,
    label: "Census 2011 Base Data",
    to: "/dashboard/census",
    featureKey: "census"
  },
  {
    icon: DatabaseZap,
    label: "AI-powered Insights",
    to: "/dashboard/ai-insights",
    featureKey: "insights"
  },
  {
    icon: ChartColumnIncreasing,
    label: "Interactive Charts",
    to: "/dashboard/charts",
    featureKey: "charts"
  }
];

const Sidebar = ({ user, onLogout, activeSection, onNavigate }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMoreOptionsOpen, setIsMoreOptionsOpen] = useState(false);

  const isFeatureRouteActive = useMemo(
    () => moreOptions.some((item) => location.pathname === item.to),
    [location.pathname]
  );

  useEffect(() => {
    setIsMoreOptionsOpen(false);
  }, [location.pathname]);

  const handleDrawerNavigation = (item) => {
    setSelectedFeature(item.featureKey);
    setIsMoreOptionsOpen(false);
    navigate(item.to);
  };

  return (
    <>
      <motion.aside
        initial={{ opacity: 0.94, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.42, ease: "easeOut" }}
        className="sidebar-shell glass-panel-strong sidebar-glow-border sticky top-4 hidden h-[calc(100vh-2rem)] w-[17.25rem] shrink-0 overflow-visible rounded-[34px] p-4 lg:flex lg:flex-col"
      >
        <div className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[radial-gradient(circle_at_top,rgba(214,181,109,0.16),transparent_28%),radial-gradient(circle_at_82%_22%,rgba(38,129,110,0.18),transparent_34%),linear-gradient(180deg,rgba(255,255,255,0.03),transparent)]" />

        <Link
          to="/"
          className="premium-logo-shell relative flex items-center gap-3 rounded-[24px] px-3.5 py-3.5 transition duration-300 hover:border-gold/24 hover:bg-white/[0.08]"
        >
          <div className="premium-logo-cluster relative flex h-12 w-12 shrink-0 items-center justify-center rounded-[18px] text-ink shadow-[0_14px_28px_rgba(214,181,109,0.18)]">
            <div className="premium-logo-core flex h-full w-full items-center justify-center rounded-[18px] border border-white/12 bg-[linear-gradient(135deg,#f0d599,#b88b31)]">
              <BrainCircuit size={20} />
            </div>
            <div className="premium-logo-ring absolute inset-[5px] rounded-[14px] border border-emerald-300/28" />
            <Orbit size={15} className="premium-logo-orbit absolute text-emerald-100/85" />
            <BarChart3 size={10} className="absolute -bottom-1 -left-1 text-gold" />
            <Sparkles size={10} className="absolute -right-1 -top-1 text-white/90" />
          </div>
          <div className="min-w-0">
            <p className="premium-logo-wordmark bg-gradient-to-r from-[#fff8ea] via-[#efcf86] to-[#d4f3e4] bg-clip-text font-display text-[1.38rem] text-transparent">
              Populens
            </p>
            <p className="text-[9px] uppercase tracking-[0.26em] text-cream/54">
              Population Intelligence Suite
            </p>
          </div>
        </Link>

        <div className="sidebar-scroll-area mt-5 flex-1 overflow-y-auto pr-1">
          <div className="glass-panel-soft relative rounded-[26px] p-3">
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
                    whileHover={{ x: 8, y: -1 }}
                    whileTap={{ scale: 0.995 }}
                    onClick={() => onNavigate?.(item.id)}
                    className={`group relative flex w-full items-center gap-3 rounded-[20px] border px-3 py-3 text-left transition duration-300 ${
                      isActive
                        ? "active-soft-pulse border-gold/42 bg-[linear-gradient(135deg,rgba(214,181,109,0.18),rgba(34,122,105,0.14))] text-cream shadow-[0_16px_30px_rgba(214,181,109,0.14)]"
                        : "border-white/8 bg-white/[0.035] text-cream/78 hover:border-gold/16 hover:bg-white/[0.08] hover:text-cream"
                    }`}
                  >
                    <span
                      className={`absolute bottom-2 left-2 top-2 w-[3px] rounded-full transition duration-300 ${
                        isActive ? "bg-gold shadow-[0_0_14px_rgba(214,181,109,0.85)]" : "bg-transparent"
                      }`}
                    />
                    <span
                      className={`icon-micro-glow flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border transition duration-300 ${
                        isActive
                          ? "border-gold/35 bg-gold/14 text-gold shadow-[0_10px_24px_rgba(214,181,109,0.18)]"
                          : "border-white/10 bg-ink/35 text-gold/90 group-hover:border-gold/20 group-hover:bg-ink/45"
                      }`}
                    >
                      <item.icon size={17} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.94rem] font-medium">{item.label}</span>
                      <span className="mt-0.5 block text-[10px] uppercase tracking-[0.2em] text-cream/40">
                        Dashboard view
                      </span>
                    </span>
                  </motion.button>
                );
              })}

              <motion.button
                type="button"
                whileHover={{ x: 8, y: -1 }}
                whileTap={{ scale: 0.995 }}
                onClick={() => setIsMoreOptionsOpen(true)}
                className={`group flex w-full items-center gap-3 rounded-[20px] border px-3 py-3 text-left transition duration-300 ${
                  isMoreOptionsOpen || isFeatureRouteActive
                    ? "border-gold/34 bg-[linear-gradient(135deg,rgba(214,181,109,0.16),rgba(255,255,255,0.06))] text-cream shadow-[0_12px_28px_rgba(214,181,109,0.14)]"
                    : "border-white/8 bg-white/[0.035] text-cream/78 hover:border-gold/16 hover:bg-white/[0.08] hover:text-cream"
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border ${
                    isMoreOptionsOpen || isFeatureRouteActive
                      ? "border-gold/35 bg-gold/14 text-gold"
                      : "border-white/10 bg-ink/35 text-gold/90"
                  }`}
                >
                  <Layers3 size={17} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[0.94rem] font-medium">More Options</span>
                  <span className="mt-0.5 block text-[10px] uppercase tracking-[0.2em] text-cream/40">
                    Feature gallery
                  </span>
                </span>
              </motion.button>
            </div>
          </div>
        </div>

        <div className="glass-panel-soft animated-border relative mt-5 overflow-hidden rounded-[28px] p-4">
          <div className="pointer-events-none absolute right-0 top-0 h-24 w-24 rounded-full bg-gold/12 blur-2xl" />
          <div className="relative flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-gold/20 bg-gold/12 text-gold">
              <ShieldBadge />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-[0.2em] text-gold/85">Secure Session</p>
              <p className="mt-2 truncate font-display text-lg text-cream">{user?.name}</p>
              <p className="mt-1 truncate text-sm text-cream/56">{user?.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onLogout}
            className="gold-shine relative mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gold px-4 py-3 font-semibold text-ink transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgba(214,181,109,0.24)] hover:brightness-105"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>

      </motion.aside>

      <AnimatePresence>
        {isMoreOptionsOpen ? (
          <>
            <motion.button
              type="button"
              aria-label="Close More Options"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="sidebar-page-dim fixed inset-0"
              onClick={() => setIsMoreOptionsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, x: 26, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 18, scale: 0.98 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="sidebar-more-panel fixed left-[calc(1rem+17.25rem+1rem)] top-4 w-[20rem] rounded-[30px] p-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.26em] text-gold/88">More Options</p>
                  <h3 className="mt-2 font-display text-2xl text-cream">Feature Drawer</h3>
                  <p className="mt-2 text-sm leading-6 text-cream/66">
                    Open one of the premium analysis modules without crowding the main sidebar.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMoreOptionsOpen(false)}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/6 text-cream/78 transition hover:border-gold/20 hover:text-gold"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="mt-5 space-y-3">
                {moreOptions.map((item, index) => (
                  <motion.button
                    key={item.to}
                    type="button"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ delay: index * 0.05, duration: 0.2 }}
                    onClick={() => handleDrawerNavigation(item)}
                    className={`group flex w-full items-center gap-3 rounded-[20px] border px-4 py-4 text-left transition duration-300 ${
                      location.pathname === item.to
                        ? "border-gold/34 bg-[linear-gradient(135deg,rgba(214,181,109,0.18),rgba(34,122,105,0.16))] text-cream shadow-[0_16px_34px_rgba(214,181,109,0.16)]"
                        : "border-white/10 bg-black/10 text-cream/76 hover:-translate-y-0.5 hover:border-gold/24 hover:bg-white/[0.08] hover:text-cream hover:shadow-[0_0_22px_rgba(214,181,109,0.16)]"
                    }`}
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-ink/30 text-gold transition duration-300 group-hover:border-gold/22 group-hover:bg-ink/40">
                      <item.icon size={16} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium">{item.label}</span>
                      <span className="mt-1 block text-[10px] uppercase tracking-[0.18em] text-cream/42">
                        Open module
                      </span>
                    </span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </>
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
