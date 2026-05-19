import { motion } from "framer-motion";
import { Orbit, Sparkles } from "lucide-react";

const orbitTransition = {
  duration: 2.8,
  repeat: Infinity,
  ease: "linear"
};

const pulseTransition = {
  duration: 1.8,
  repeat: Infinity,
  repeatType: "reverse",
  ease: "easeInOut"
};

const LogoLoader = ({ label = "Loading Populens..." }) => {
  return (
    <div className="dashboard-ambient flex min-h-screen items-center justify-center bg-mesh px-6 text-cream">
      <div className="dashboard-noise relative flex w-full max-w-md items-center justify-center">
        <div className="pointer-events-none absolute h-64 w-64 rounded-full bg-gold/14 blur-3xl" />
        <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />

        <motion.div
          initial={{ opacity: 0.92, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="glass-panel-strong relative flex w-full flex-col items-center rounded-[34px] px-8 py-10 text-center"
        >
          <div className="relative flex h-24 w-24 items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={orbitTransition}
              className="absolute inset-0 rounded-full border border-gold/30"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ ...orbitTransition, duration: 3.6 }}
              className="absolute inset-[10px] rounded-full border border-emerald-300/20"
            />
            <motion.div
              animate={{ scale: [0.96, 1.04, 0.96], opacity: [0.75, 1, 0.75] }}
              transition={pulseTransition}
              className="absolute inset-[20px] rounded-full bg-[radial-gradient(circle,rgba(214,181,109,0.28),rgba(214,181,109,0.06),transparent_72%)]"
            />
            <div className="relative flex h-16 w-16 items-center justify-center rounded-[22px] border border-white/10 bg-[linear-gradient(135deg,#f0d599,#b88b31)] text-ink shadow-[0_18px_36px_rgba(214,181,109,0.24)]">
              <Orbit size={28} />
              <motion.span
                animate={{ y: [-1, 3, -1], opacity: [0.55, 1, 0.55] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-1 -top-1 text-white"
              >
                <Sparkles size={12} />
              </motion.span>
            </div>
          </div>

          <p className="mt-6 bg-gradient-to-r from-[#fff7e7] via-[#efcf86] to-[#fff2d5] bg-clip-text font-display text-2xl text-transparent">
            Populens
          </p>
          <p className="mt-2 text-[11px] uppercase tracking-[0.34em] text-cream/54">
            Population Intelligence Suite
          </p>
          <p className="mt-6 text-sm text-cream/74">{label}</p>

          <div className="mt-5 flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-gold/88">
            <motion.span
              animate={{ opacity: [0.35, 1, 0.35] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
              className="h-2 w-2 rounded-full bg-gold shadow-[0_0_14px_rgba(214,181,109,0.8)]"
            />
            Secure workspace handshake
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LogoLoader;
