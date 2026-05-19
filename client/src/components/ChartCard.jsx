import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const ChartCard = ({ title, subtitle, badge = "AI-powered insights", metric, children }) => {
  return (
    <motion.section
      initial={{ opacity: 0.94, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, scale: 1.004 }}
      transition={{ duration: 0.38 }}
      className="animated-border hover-gold-glow card-3d card-sweep group relative overflow-hidden rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(11,39,34,0.82),rgba(7,28,24,0.68))] p-5 shadow-[0_24px_56px_rgba(6,25,22,0.24)] backdrop-blur-[24px] xl:p-6"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent opacity-55" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(214,181,109,0.14),transparent_34%),radial-gradient(circle_at_bottom_left,rgba(30,122,105,0.2),transparent_30%)] opacity-90" />
      <div className="absolute -right-10 top-6 h-28 w-28 rounded-full bg-gold/10 blur-3xl transition duration-500 group-hover:bg-gold/14" />
      <div className="relative mb-6 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-gold/88">Live analytical view</p>
          <h3 className="mt-2 font-display text-[1.72rem] leading-tight text-cream xl:text-[1.95rem]">{title}</h3>
          <p className="mt-3 max-w-2xl text-[13px] leading-6 text-cream/62">{subtitle}</p>
        </div>
        <div className="flex flex-col items-start gap-2 md:items-end">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/20 bg-gold/10 px-2.5 py-1 text-[9px] uppercase tracking-[0.22em] text-gold/92 shadow-[0_10px_20px_rgba(214,181,109,0.08)]">
            <Sparkles size={11} />
            {badge}
          </span>
          {metric ? (
            <span className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-[11px] text-cream/66">
              {metric}
            </span>
          ) : null}
        </div>
      </div>
      <div className="relative rounded-[24px] border border-white/6 bg-black/10 p-0.5">{children}</div>
    </motion.section>
  );
};

export default ChartCard;
