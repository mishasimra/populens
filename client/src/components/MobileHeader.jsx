import {
  Menu,
  LogOut,
  Sparkles,
  LayoutDashboard,
  LineChart,
  Search,
  Layers3,
  ChevronDown,
  BrainCircuit,
  Landmark,
  DatabaseZap,
  ChartColumnIncreasing,
  X,
  Orbit,
  BarChart3
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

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

const MobileHeader = ({ user, onLogout, activeSection, onNavigate }) => {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [isMoreOptionsOpen, setIsMoreOptionsOpen] = useState(false);
  const isFeatureRouteActive = moreOptions.some((item) => location.pathname === item.to);

  useEffect(() => {
    if (isFeatureRouteActive) {
      setIsMoreOptionsOpen(true);
    }
  }, [isFeatureRouteActive]);

  return (
    <div className="lg:hidden">
      <motion.div
        initial={{ opacity: 0.94, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="glass-panel-strong relative overflow-hidden rounded-[30px] p-4"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(214,181,109,0.14),transparent_26%),radial-gradient(circle_at_bottom_left,rgba(30,122,105,0.16),transparent_32%)]" />
        <div className="flex items-center justify-between gap-3">
          <Link to="/" className="premium-logo-shell relative flex min-w-0 items-center gap-3 rounded-[24px] px-2 py-1.5">
            <div className="premium-logo-cluster relative flex h-12 w-12 shrink-0 items-center justify-center rounded-[20px] text-ink shadow-[0_14px_28px_rgba(214,181,109,0.18)]">
              <div className="premium-logo-core flex h-full w-full items-center justify-center rounded-[20px] border border-white/12 bg-[linear-gradient(135deg,#f0d599,#b88b31)]">
                <BrainCircuit size={18} />
              </div>
              <div className="premium-logo-ring absolute inset-[4px] rounded-[16px] border border-emerald-300/28" />
              <Orbit size={14} className="premium-logo-orbit absolute text-emerald-100/85" />
              <BarChart3 size={9} className="absolute -bottom-1 -left-1 text-gold" />
              <Sparkles size={10} className="absolute -right-1 -top-1 text-white/90" />
            </div>
            <div className="min-w-0">
              <p className="premium-logo-wordmark bg-gradient-to-r from-[#fff8ea] via-[#efcf86] to-[#d4f3e4] bg-clip-text font-display text-lg text-transparent">
                Populens
              </p>
              <p className="truncate text-xs uppercase tracking-[0.22em] text-cream/50">
                Population Intelligence Suite
              </p>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            className="relative rounded-2xl border border-white/10 bg-white/8 p-3 text-cream transition duration-300 hover:border-gold/18 hover:bg-white/12"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0.96, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0.94, y: -8 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="glass-panel-strong mt-3 overflow-hidden rounded-[30px] p-4"
          >
            <div className="pointer-events-none absolute right-0 top-0 h-24 w-24 rounded-full bg-gold/12 blur-2xl" />

            <div className="glass-panel-soft relative rounded-[24px] p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-gold/20 bg-gold/12 text-gold">
                  <Orbit size={16} />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-gold/85">Secure Session</p>
                  <p className="mt-2 truncate font-display text-lg text-cream">{user?.name}</p>
                  <p className="mt-1 truncate text-sm text-cream/60">{user?.email}</p>
                </div>
              </div>
            </div>

            <div className="relative mt-4">
              <div className="mb-2 px-1 text-[11px] uppercase tracking-[0.24em] text-gold/82">
                Workspace
              </div>
              <div className="grid grid-cols-1 gap-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onNavigate?.(item.id);
                      setOpen(false);
                    }}
                    className={`group relative flex items-center gap-3 rounded-[22px] border px-4 py-3 text-left transition duration-300 ${
                      activeSection === item.id
                        ? "border-gold/35 bg-[linear-gradient(135deg,rgba(214,181,109,0.18),rgba(255,255,255,0.06))] text-cream shadow-[0_14px_28px_rgba(214,181,109,0.16)]"
                        : "border-white/10 bg-white/5 text-cream/78 hover:border-gold/18 hover:bg-white/8 hover:text-cream"
                    }`}
                  >
                    <span
                      className={`absolute bottom-2 left-2 top-2 w-[3px] rounded-full ${
                        activeSection === item.id ? "bg-gold shadow-[0_0_14px_rgba(214,181,109,0.85)]" : "bg-transparent"
                      }`}
                    />
                    <span className="icon-micro-glow flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-ink/25 text-gold">
                      <item.icon size={15} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium">{item.label}</span>
                      <span className="mt-0.5 block text-[10px] uppercase tracking-[0.18em] text-cream/42">
                        Dashboard view
                      </span>
                    </span>
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        activeSection === item.id
                          ? "bg-gold shadow-[0_0_16px_rgba(214,181,109,0.78)]"
                          : "bg-white/12"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="relative mt-2 overflow-hidden rounded-[24px] border border-white/10 bg-white/5">
              <button
                type="button"
                onClick={() => setIsMoreOptionsOpen((value) => !value)}
                aria-expanded={isMoreOptionsOpen}
                className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition duration-300 ${
                  isMoreOptionsOpen || isFeatureRouteActive
                    ? "bg-gold/10 text-cream shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                    : "text-cream/78 hover:bg-white/8 hover:text-cream"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl border border-white/8 bg-ink/25 text-gold">
                    <Layers3 size={15} className="text-gold" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium">More Options</span>
                    <span className="mt-0.5 block text-[10px] uppercase tracking-[0.18em] text-cream/42">
                      Feature gallery
                    </span>
                  </span>
                </span>
                <ChevronDown
                  size={16}
                  className={`text-gold transition duration-300 ${isMoreOptionsOpen ? "rotate-180" : ""}`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isMoreOptionsOpen ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="overflow-hidden border-t border-white/8"
                  >
                    <motion.div
                      initial={{ y: -8, opacity: 0.94 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -6, opacity: 0.92 }}
                      transition={{ duration: 0.22 }}
                      className="m-3 rounded-[20px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.1),rgba(255,255,255,0.04))] p-2.5 shadow-[0_18px_36px_rgba(5,23,20,0.18)] backdrop-blur-2xl"
                    >
                      <div className="mb-2 px-2 text-[10px] uppercase tracking-[0.24em] text-gold/82">
                        Explore more
                      </div>
                      <div className="space-y-2">
                        {moreOptions.map((item, index) => (
                          <motion.div
                            key={item.to}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 6 }}
                            transition={{ delay: index * 0.05, duration: 0.2 }}
                          >
                            <NavLink
                              to={item.to}
                              onClick={() => setOpen(false)}
                              className={({ isActive }) =>
                                `flex items-center gap-3 rounded-[18px] border px-4 py-3 text-sm transition duration-300 ${
                                  isActive
                                    ? "border-gold/35 bg-[linear-gradient(135deg,rgba(214,181,109,0.18),rgba(255,255,255,0.06))] text-cream shadow-[0_14px_28px_rgba(214,181,109,0.14)]"
                                    : "border-white/10 bg-ink/18 text-cream/72 hover:-translate-y-0.5 hover:border-gold/18 hover:bg-white/8 hover:text-cream"
                                }`
                              }
                            >
                              <span className="icon-micro-glow flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl border border-white/8 bg-ink/28 text-gold">
                                <item.icon size={15} className="text-gold" />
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
            <button
              type="button"
              onClick={onLogout}
              className="gold-shine relative mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gold px-4 py-3 font-semibold text-ink transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgba(214,181,109,0.24)] hover:brightness-105"
            >
              <LogOut size={16} />
              Logout
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
};

export default MobileHeader;
