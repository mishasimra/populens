import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell
} from "recharts";
import {
  ArrowLeft,
  ArrowRight,
  BrainCircuit,
  ChartColumnIncreasing,
  DatabaseZap,
  Landmark,
  LogOut
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { FEATURE_DETAILS, FEATURE_KEYS, getFeatureRoute } from "../utils/featureRouting";

const revealMotion = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.45, ease: "easeOut" }
};

const tooltipStyle = {
  backgroundColor: "#0b2622",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "16px",
  color: "#f6f1e7"
};

const populationRegionTypes = ["National", "State", "District", "City"];
const scenarioDefinitions = {
  conservative: {
    label: "Conservative",
    multiplier: 0.88,
    note: "Lower migration and moderated urban expansion."
  },
  balanced: {
    label: "Balanced",
    multiplier: 1,
    note: "Balanced baseline using current planning assumptions."
  },
  accelerated: {
    label: "Accelerated",
    multiplier: 1.16,
    note: "Higher mobility, density, and service demand."
  }
};

const densityPalette = ["#E7C873", "#2DD4BF", "#7DD3FC", "#FB7185", "#A78BFA", "#F97316"];
const donutPalette = {
  Urban: "#E7C873",
  Rural: "#2DD4BF"
};

const featureMeta = {
  population: {
    icon: BrainCircuit,
    eyebrow: "Population Prediction",
    title: "Long-range growth modeling for faster demographic planning.",
    description:
      "Explore scenario-based population expansion with premium dashboards, density signals, and state-level forecast surfaces tailored for protected analysis.",
    heroMetric: "2036 outlook",
    heroValue: "1.67B"
  },
  census: {
    icon: Landmark,
    eyebrow: "Census 2011 Base Data",
    title: "Searchable baseline records with richer demographic context.",
    description:
      "Dive into long-form census views, quick lookup controls, and district-level cards built for protected exploration across India.",
    heroMetric: "Seeded records",
    heroValue: "700+"
  },
  insights: {
    icon: DatabaseZap,
    eyebrow: "AI-powered Insights",
    title: "Pattern detection, forecasting guidance, and anomaly surfacing in one stream.",
    description:
      "Use AI-shaped views to inspect trend movement, strategic recommendations, and high-signal anomalies with a premium scrolling experience.",
    heroMetric: "AI confidence",
    heroValue: "91%"
  },
  charts: {
    icon: ChartColumnIncreasing,
    eyebrow: "Interactive Charts",
    title: "Executive-ready visuals for population, birth, and mobility trend reading.",
    description:
      "Browse multiple long-form visualization sections with polished placeholders, animated statistics, and premium chart presentation.",
    heroMetric: "Live modules",
    heroValue: "12"
  }
};

const populationRecords = [
  {
    state: "Maharashtra",
    district: "Pune",
    city: "Pune",
    population: 74,
    density: 603,
    growthRate: 1.22,
    migration: 1.8,
    urbanShare: 59,
    confidence: 90
  },
  {
    state: "Maharashtra",
    district: "Mumbai",
    city: "Mumbai",
    population: 132,
    density: 3650,
    growthRate: 1.17,
    migration: 2.1,
    urbanShare: 68,
    confidence: 88
  },
  {
    state: "Karnataka",
    district: "Bengaluru Urban",
    city: "Bengaluru",
    population: 78,
    density: 470,
    growthRate: 1.28,
    migration: 2,
    urbanShare: 63,
    confidence: 92
  },
  {
    state: "Telangana",
    district: "Hyderabad",
    city: "Hyderabad",
    population: 46,
    density: 18400,
    growthRate: 1.26,
    migration: 1.9,
    urbanShare: 66,
    confidence: 89
  },
  {
    state: "Gujarat",
    district: "Ahmedabad",
    city: "Ahmedabad",
    population: 81,
    density: 890,
    growthRate: 1.18,
    migration: 1.6,
    urbanShare: 54,
    confidence: 87
  },
  {
    state: "Delhi",
    district: "New Delhi",
    city: "New Delhi",
    population: 33,
    density: 11980,
    growthRate: 1.14,
    migration: 2.3,
    urbanShare: 79,
    confidence: 91
  }
];

const censusRecords = [
  {
    state: "Uttar Pradesh",
    district: "Lucknow",
    city: "Lucknow",
    type: "Urban",
    population: 4589838,
    households: 716000,
    literacy: 79.3,
    urbanShare: 77,
    genderRatio: 917
  },
  {
    state: "Maharashtra",
    district: "Pune",
    city: "Pune",
    type: "Urban",
    population: 9429408,
    households: 1930000,
    literacy: 86.1,
    urbanShare: 64,
    genderRatio: 915
  },
  {
    state: "Telangana",
    district: "Hyderabad",
    city: "Hyderabad",
    type: "Urban",
    population: 3943323,
    households: 861000,
    literacy: 83.2,
    urbanShare: 83,
    genderRatio: 954
  },
  {
    state: "Rajasthan",
    district: "Jaipur",
    city: "Jaipur",
    type: "Urban",
    population: 6663971,
    households: 1120000,
    literacy: 75.5,
    urbanShare: 52,
    genderRatio: 909
  },
  {
    state: "Tamil Nadu",
    district: "Chennai",
    city: "Chennai",
    type: "Urban",
    population: 4646732,
    households: 1114000,
    literacy: 90.3,
    urbanShare: 82,
    genderRatio: 989
  },
  {
    state: "Bihar",
    district: "Patna",
    city: "Patna",
    type: "Urban",
    population: 5838465,
    households: 924000,
    literacy: 70.7,
    urbanShare: 44,
    genderRatio: 897
  },
  {
    state: "Kerala",
    district: "Ernakulam",
    city: "Kochi",
    type: "Urban",
    population: 3282388,
    households: 812000,
    literacy: 95.9,
    urbanShare: 61,
    genderRatio: 1028
  },
  {
    state: "Madhya Pradesh",
    district: "Indore",
    city: "Indore",
    type: "Urban",
    population: 3276697,
    households: 681000,
    literacy: 80.9,
    urbanShare: 57,
    genderRatio: 928
  },
  {
    state: "Uttar Pradesh",
    district: "Sitapur",
    city: "Sitapur Rural",
    type: "Rural",
    population: 4447589,
    households: 702000,
    literacy: 63.1,
    urbanShare: 18,
    genderRatio: 888
  },
  {
    state: "Rajasthan",
    district: "Barmer",
    city: "Barmer Rural",
    type: "Rural",
    population: 2604453,
    households: 478000,
    literacy: 56.5,
    urbanShare: 12,
    genderRatio: 902
  }
];

const insightTrend = [
  { period: "Q1", signal: 72, confidence: 82 },
  { period: "Q2", signal: 76, confidence: 84 },
  { period: "Q3", signal: 81, confidence: 87 },
  { period: "Q4", signal: 86, confidence: 91 }
];

const insightHeatmapRows = [
  {
    region: "North Metro",
    values: [
      { period: "Q1", score: 42, note: "Stable demand baseline" },
      { period: "Q2", score: 58, note: "Urban pull rising" },
      { period: "Q3", score: 73, note: "Migration signal strengthening" },
      { period: "Q4", score: 88, note: "High forecast pressure" }
    ]
  },
  {
    region: "West Corridor",
    values: [
      { period: "Q1", score: 51, note: "Industrial growth active" },
      { period: "Q2", score: 67, note: "Demand exceeds baseline" },
      { period: "Q3", score: 79, note: "Transit-linked expansion" },
      { period: "Q4", score: 93, note: "Peak infrastructure stress" }
    ]
  },
  {
    region: "South Cluster",
    values: [
      { period: "Q1", score: 37, note: "Managed density growth" },
      { period: "Q2", score: 55, note: "Commercial uptake increasing" },
      { period: "Q3", score: 69, note: "Housing demand broadening" },
      { period: "Q4", score: 82, note: "High urban absorption" }
    ]
  },
  {
    region: "East Belt",
    values: [
      { period: "Q1", score: 28, note: "Lower-than-average signal" },
      { period: "Q2", score: 46, note: "Moderate recovery pattern" },
      { period: "Q3", score: 61, note: "Growth turning positive" },
      { period: "Q4", score: 77, note: "Opportunity corridor forming" }
    ]
  }
];

const insightFeed = [
  { title: "Migration spike detected in western corridor", tag: "Trend", confidence: 92 },
  { title: "Delhi density pressure exceeds planning benchmark", tag: "Risk", confidence: 88 },
  { title: "Tier-2 cities show stronger than expected uptake", tag: "Opportunity", confidence: 85 },
  { title: "Healthcare demand pockets clustering near growth belt", tag: "Planning", confidence: 83 }
];

const anomalyStream = [
  { zone: "North Metro Ring", variance: "+14.8%", severity: "High" },
  { zone: "Western Growth Arc", variance: "+10.2%", severity: "Medium" },
  { zone: "Eastern District Cluster", variance: "-6.4%", severity: "Watch" },
  { zone: "Southern Industrial Belt", variance: "+8.7%", severity: "Medium" }
];

const chartSeries = [
  { year: "2021", population: 1408, births: 23, mobility: 8.2 },
  { year: "2022", population: 1421, births: 22, mobility: 8.7 },
  { year: "2023", population: 1435, births: 21, mobility: 9.1 },
  { year: "2024", population: 1450, births: 21, mobility: 9.6 },
  { year: "2025", population: 1468, births: 20, mobility: 10.4 }
];

const chartComposition = [
  { name: "Forecast", value: 38 },
  { name: "Census", value: 27 },
  { name: "AI Insight", value: 19 },
  { name: "Charts", value: 16 }
];

const GlassPanel = ({ children, className = "" }) => (
  <div className={`rounded-[28px] border border-white/10 bg-white/8 shadow-panel backdrop-blur-2xl ${className}`}>
    {children}
  </div>
);

const ChartWrap = ({ children, className = "" }) => (
  <div className={`rounded-[24px] border border-white/8 bg-ink/35 p-3 ${className}`}>{children}</div>
);

const EmptyStateCard = ({ title, body }) => (
  <GlassPanel className="p-6">
    <p className="text-xs uppercase tracking-[0.24em] text-gold">Fallback Ready</p>
    <h3 className="mt-3 font-display text-2xl text-cream">{title}</h3>
    <p className="mt-3 text-sm leading-7 text-cream/70">{body}</p>
  </GlassPanel>
);

const toSafeArray = (value, fallback = []) => (Array.isArray(value) ? value : fallback);
const average = (values) => (values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0);
const formatCompactNumber = (value) => Intl.NumberFormat("en-IN", { notation: "compact", maximumFractionDigits: 1 }).format(value);
const formatPlainNumber = (value) => Number(value || 0).toLocaleString("en-IN");

const getHeatmapCellStyle = (score) => {
  if (score >= 80) {
    return {
      background: "linear-gradient(135deg, rgba(249,115,22,0.95), rgba(45,212,191,0.78))",
      borderColor: "rgba(255,196,108,0.62)",
      boxShadow: "0 0 24px rgba(249,115,22,0.24)"
    };
  }

  if (score >= 55) {
    return {
      background: "linear-gradient(135deg, rgba(231,200,115,0.92), rgba(202,153,49,0.72))",
      borderColor: "rgba(231,200,115,0.46)",
      boxShadow: "0 0 18px rgba(231,200,115,0.18)"
    };
  }

  return {
    background: "linear-gradient(135deg, rgba(12,74,68,0.96), rgba(45,212,191,0.34))",
    borderColor: "rgba(45,212,191,0.24)",
    boxShadow: "0 0 14px rgba(45,212,191,0.12)"
  };
};

const buildProjectionSeries = ({ basePopulation, densityBase, growthRate, scenarioKey }) => {
  const safeScenario = scenarioDefinitions[scenarioKey] || scenarioDefinitions.balanced;
  const years = [2024, 2027, 2030, 2033, 2036];

  return years.map((year, index) => {
    const multiplier = 1 + (growthRate - 1) * safeScenario.multiplier * index;
    return {
      year: String(year),
      population: Number((basePopulation * multiplier).toFixed(1)),
      density: Math.round(densityBase * (1 + ((growthRate - 1) * safeScenario.multiplier * index) / 1.6))
    };
  });
};

const AnimatedCounter = ({ value, label, suffix = "", prefix = "" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.65 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView) {
      return undefined;
    }

    const duration = 1100;
    let animationFrameId = 0;
    const startTime = performance.now();

    const step = (timestamp) => {
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setDisplayValue(value * progress);

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      }
    };

    animationFrameId = window.requestAnimationFrame(step);

    return () => window.cancelAnimationFrame(animationFrameId);
  }, [inView, value]);

  return (
    <div ref={ref} className="rounded-[24px] border border-white/10 bg-ink/32 p-5">
      <p className="text-xs uppercase tracking-[0.24em] text-cream/45">{label}</p>
      <p className="mt-4 font-display text-3xl text-cream">
        {prefix}
        {Math.round(displayValue).toLocaleString("en-IN")}
        {suffix}
      </p>
    </div>
  );
};

const FeatureDetailPage = ({ featureKey }) => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [activeSection, setActiveSection] = useState("");
  const [showLoader, setShowLoader] = useState(true);
  const [selectedRegionType, setSelectedRegionType] = useState("National");
  const [selectedState, setSelectedState] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedScenario, setSelectedScenario] = useState("balanced");
  const [searchCity, setSearchCity] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [censusSelectedState, setCensusSelectedState] = useState("");
  const [censusSelectedDistrict, setCensusSelectedDistrict] = useState("");
  const [censusSearchCity, setCensusSearchCity] = useState("");
  const [censusSelectedType, setCensusSelectedType] = useState("");

  const baseConfig = useMemo(() => featureMeta[featureKey], [featureKey]);
  const safePopulationRecords = useMemo(() => toSafeArray(populationRecords), []);
  const safeCensusRecords = useMemo(() => toSafeArray(censusRecords), []);

  const populationStates = useMemo(
    () => [...new Set(safePopulationRecords.map((item) => item.state))],
    [safePopulationRecords]
  );

  useEffect(() => {
    if (featureKey !== "population") {
      return;
    }

    if (!selectedState && populationStates.length) {
      setSelectedState(populationStates[0]);
    }
  }, [featureKey, populationStates, selectedState]);

  const populationDistricts = useMemo(
    () => [...new Set(safePopulationRecords.filter((item) => item.state === selectedState).map((item) => item.district))],
    [safePopulationRecords, selectedState]
  );

  useEffect(() => {
    if (featureKey !== "population") {
      return;
    }

    if (populationDistricts.length && !populationDistricts.includes(selectedDistrict)) {
      setSelectedDistrict(populationDistricts[0]);
    }
  }, [featureKey, populationDistricts, selectedDistrict]);

  const activePopulationScenario = scenarioDefinitions[selectedScenario] || scenarioDefinitions.balanced;

  const activePopulationRecords = useMemo(() => {
    if (selectedRegionType === "National") {
      return safePopulationRecords;
    }

    if (selectedRegionType === "State") {
      return safePopulationRecords.filter((item) => item.state === selectedState);
    }

    if (selectedRegionType === "District") {
      return safePopulationRecords.filter((item) => item.state === selectedState && item.district === selectedDistrict);
    }

    return safePopulationRecords.filter((item) => item.district === selectedDistrict);
  }, [safePopulationRecords, selectedRegionType, selectedState, selectedDistrict]);

  const populationAnchorRecord = activePopulationRecords[0] || safePopulationRecords[0];
  const populationProjectionSeries = useMemo(() => {
    if (selectedRegionType === "National") {
      return buildProjectionSeries({
        basePopulation: 1443,
        densityBase: 491,
        growthRate: 1.04,
        scenarioKey: selectedScenario
      });
    }

    if (!populationAnchorRecord) {
      return [];
    }

    return buildProjectionSeries({
      basePopulation: populationAnchorRecord.population,
      densityBase: populationAnchorRecord.density,
      growthRate: populationAnchorRecord.growthRate,
      scenarioKey: selectedScenario
    });
  }, [populationAnchorRecord, selectedRegionType, selectedScenario]);

  const populationSummaryCards = useMemo(() => {
    if (!activePopulationRecords.length) {
      return [];
    }

    return activePopulationRecords.slice(0, 4).map((item) => {
      const projected = Math.round(item.population * (1 + (item.growthRate - 1) * activePopulationScenario.multiplier * 4));
      return {
        key: `${item.state}-${item.district}-${item.city}`,
        title: selectedRegionType === "City" ? item.city : item.state,
        subtitle: `${item.district} • ${item.city}`,
        growth: `${(((item.growthRate - 1) * 100) * activePopulationScenario.multiplier).toFixed(1)}%`,
        forecast: `${projected}M`,
        migration: `${item.migration.toFixed(1)}%`,
        density: item.density,
        confidence: item.confidence
      };
    });
  }, [activePopulationRecords, activePopulationScenario.multiplier, selectedRegionType]);

  const densityChartData = useMemo(() => {
    const source = selectedRegionType === "National" ? safePopulationRecords : activePopulationRecords;
    return source.map((item, index) => ({
      label: selectedRegionType === "City" ? item.city : item.state,
      density: item.density,
      fill: densityPalette[index % densityPalette.length]
    }));
  }, [activePopulationRecords, safePopulationRecords, selectedRegionType]);

  const scenarioComparisonData = useMemo(() => {
    const baseSeries = buildProjectionSeries({
      basePopulation: populationAnchorRecord?.population || 1443,
      densityBase: populationAnchorRecord?.density || 491,
      growthRate: populationAnchorRecord?.growthRate || 1.04,
      scenarioKey: "balanced"
    });

    const finalBasePopulation = baseSeries.at(-1)?.population || 0;

    return Object.entries(scenarioDefinitions).map(([key, value]) => ({
      name: value.label,
      value: Number((finalBasePopulation * value.multiplier).toFixed(1)),
      key
    }));
  }, [populationAnchorRecord]);

  const censusStates = useMemo(() => [...new Set(safeCensusRecords.map((item) => item.state))], [safeCensusRecords]);
  const censusDistricts = useMemo(
    () => [...new Set(safeCensusRecords.filter((item) => !censusSelectedState || item.state === censusSelectedState).map((item) => item.district))],
    [censusSelectedState, safeCensusRecords]
  );

  const filteredCensusRecords = useMemo(() => {
    const term = censusSearchCity.trim().toLowerCase();

    return safeCensusRecords.filter((item) => {
      const matchState = !censusSelectedState || item.state === censusSelectedState;
      const matchDistrict = !censusSelectedDistrict || item.district === censusSelectedDistrict;
      const matchType = !censusSelectedType || item.type === censusSelectedType;
      const matchCity = !term || item.city.toLowerCase().includes(term);

      return matchState && matchDistrict && matchType && matchCity;
    });
  }, [censusSearchCity, censusSelectedDistrict, censusSelectedState, censusSelectedType, safeCensusRecords]);

  const censusTotals = useMemo(() => {
    const activeRecords = filteredCensusRecords.length ? filteredCensusRecords : safeCensusRecords;
    const totalPopulation = activeRecords.reduce((sum, item) => sum + item.population, 0);
    const totalHouseholds = activeRecords.reduce((sum, item) => sum + item.households, 0);
    const averageLiteracy = average(activeRecords.map((item) => item.literacy));
    const averageUrbanShare = average(activeRecords.map((item) => item.urbanShare));
    const averageGenderRatio = average(activeRecords.map((item) => item.genderRatio));
    const urbanPopulation = activeRecords
      .filter((item) => item.type === "Urban")
      .reduce((sum, item) => sum + item.population, 0);
    const ruralPopulation = Math.max(totalPopulation - urbanPopulation, 0);

    return {
      totalPopulation,
      totalHouseholds,
      averageLiteracy,
      averageUrbanShare,
      averageGenderRatio,
      urbanPopulation,
      ruralPopulation,
      statesCovered: new Set(activeRecords.map((item) => item.state)).size,
      districtsCovered: new Set(activeRecords.map((item) => item.district)).size
    };
  }, [filteredCensusRecords, safeCensusRecords]);

  const censusMix = useMemo(() => {
    const total = censusTotals.urbanPopulation + censusTotals.ruralPopulation;
    if (!total) {
      return [];
    }

    return [
      {
        name: "Urban",
        value: Number(((censusTotals.urbanPopulation / total) * 100).toFixed(1)),
        fill: donutPalette.Urban
      },
      {
        name: "Rural",
        value: Number(((censusTotals.ruralPopulation / total) * 100).toFixed(1)),
        fill: donutPalette.Rural
      }
    ];
  }, [censusTotals]);

  const censusBreakdown = useMemo(
    () => [
      { label: "Literacy", value: Number(censusTotals.averageLiteracy.toFixed(1)), fill: "#E7C873" },
      { label: "Urban Share", value: Number(censusTotals.averageUrbanShare.toFixed(1)), fill: "#2DD4BF" },
      { label: "Gender Ratio", value: Number((censusTotals.averageGenderRatio / 10).toFixed(1)), fill: "#7DD3FC" },
      { label: "District Coverage", value: Math.min(censusTotals.districtsCovered * 8, 100), fill: "#FB7185" }
    ],
    [censusTotals]
  );

  useEffect(() => {
    if (!safePopulationRecords.length && featureKey === "population") {
      console.error("Population dataset missing. Using empty fallback view.");
    }

    if (!safeCensusRecords.length && featureKey === "census") {
      console.error("Census dataset missing. Using empty fallback view.");
    }
  }, [featureKey, safeCensusRecords.length, safePopulationRecords.length]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setShowLoader(false);
    }, 500);

    return () => window.clearTimeout(timeoutId);
  }, [featureKey]);

  const config = useMemo(() => {
    if (!baseConfig) {
      return null;
    }

    if (featureKey === "population") {
      return {
        ...baseConfig,
        stats: [
          { label: "Projected growth", value: 15.6, suffix: "%" },
          { label: "Scenario modes", value: Object.keys(scenarioDefinitions).length },
          { label: "Region records", value: safePopulationRecords.length },
          { label: "Density alerts", value: 142 }
        ],
        sections: [
          {
            id: "future-growth",
            label: "Future Growth",
            eyebrow: "Projection Engine",
            title: "Future population growth trajectory",
            description: "The forecast surface updates safely as region mode and scenario selections change.",
            content: populationProjectionSeries.length ? (
              <div className="grid gap-5 xl:grid-cols-[minmax(0,1.1fr)_330px]">
                <GlassPanel className="p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs uppercase tracking-[0.26em] text-gold">{selectedRegionType} outlook</p>
                      <h3 className="mt-2 font-display text-2xl text-cream">
                        {selectedRegionType === "National" ? "India-wide growth overview" : `${populationAnchorRecord?.state || "Region"} forecast lens`}
                      </h3>
                    </div>
                    <span className="rounded-full border border-gold/20 bg-gold/10 px-3 py-1 text-xs text-gold">
                      {activePopulationScenario.label}
                    </span>
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                    {populationRegionTypes.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setSelectedRegionType(item)}
                        className={`rounded-full border px-3 py-2 text-sm transition ${
                          selectedRegionType === item
                            ? "border-gold/32 bg-gold/12 text-gold shadow-[0_0_26px_rgba(214,181,109,0.16)]"
                            : "border-white/10 bg-white/5 text-cream/72 hover:border-gold/18 hover:text-cream"
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>

                  <div className="mt-4 grid gap-3 md:grid-cols-2">
                    <select
                      value={selectedState}
                      onChange={(event) => setSelectedState(event.target.value)}
                      className="emerald-focus rounded-2xl border border-white/10 bg-ink/40 px-4 py-3 text-sm text-cream outline-none"
                    >
                      {populationStates.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                    <select
                      value={selectedDistrict}
                      onChange={(event) => setSelectedDistrict(event.target.value)}
                      className="emerald-focus rounded-2xl border border-white/10 bg-ink/40 px-4 py-3 text-sm text-cream outline-none"
                    >
                      {populationDistricts.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <ChartWrap className="mt-5 h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={populationProjectionSeries}>
                        <defs>
                          <linearGradient id="populationAreaPremium" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#E7C873" stopOpacity={0.36} />
                            <stop offset="100%" stopColor="#E7C873" stopOpacity={0.04} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                        <XAxis dataKey="year" stroke="#dce8e0" tickLine={false} axisLine={false} />
                        <YAxis stroke="#dce8e0" tickLine={false} axisLine={false} />
                        <Tooltip contentStyle={tooltipStyle} />
                        <Area
                          type="monotone"
                          dataKey="population"
                          stroke="#E7C873"
                          fill="url(#populationAreaPremium)"
                          strokeWidth={3}
                          isAnimationActive
                        />
                        <Line type="monotone" dataKey="density" stroke="#2DD4BF" strokeWidth={2.5} dot={false} isAnimationActive />
                      </AreaChart>
                    </ResponsiveContainer>
                  </ChartWrap>
                </GlassPanel>

                <div className="space-y-4">
                  {[
                    ["Forecast summary", `${populationProjectionSeries.at(-1)?.population || 0}M by 2036`],
                    ["Growth indicator", `${(((populationAnchorRecord?.growthRate || 1.04) - 1) * 100 * activePopulationScenario.multiplier).toFixed(1)}% scenario lift`],
                    ["Migration insight", `${(populationAnchorRecord?.migration || 1.4).toFixed(1)}% mobility intensity`],
                    ["Future density", `${populationProjectionSeries.at(-1)?.density || 0} people/km2`]
                  ].map(([title, body]) => (
                    <GlassPanel key={title} className="p-5 transition duration-300 hover:-translate-y-1 hover:border-gold/25">
                      <p className="text-xs uppercase tracking-[0.22em] text-gold">{title}</p>
                      <p className="mt-3 font-display text-2xl text-cream">{body}</p>
                    </GlassPanel>
                  ))}
                </div>
              </div>
            ) : (
              <EmptyStateCard
                title="Population forecast fallback"
                body="Population prediction data is temporarily unavailable, so the page stays alive with a safe fallback shell instead of a blank screen."
              />
            )
          },
          {
            id: "state-lens",
            label: "State Lens",
            eyebrow: "Comparison Grid",
            title: "State-wise prediction cards",
            description: "Cards rerender from the selected region mode, state, district, and scenario.",
            content: populationSummaryCards.length ? (
              <div className="grid gap-4 md:grid-cols-2">
                {populationSummaryCards.map((item) => (
                  <motion.div key={item.key} layout className="rounded-[28px] border border-white/10 bg-white/8 p-5 shadow-panel backdrop-blur-2xl transition duration-300 hover:-translate-y-1 hover:border-gold/24 hover:shadow-[0_0_34px_rgba(214,181,109,0.14)]">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs uppercase tracking-[0.22em] text-cream/46">{item.subtitle}</p>
                        <h3 className="mt-2 font-display text-2xl text-cream">{item.title}</h3>
                      </div>
                      <span className="rounded-full border border-emerald-300/15 bg-emerald-300/10 px-3 py-1 text-xs text-emerald-200">
                        {item.growth}
                      </span>
                    </div>
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-2xl border border-white/10 bg-ink/28 p-4">
                        <p className="text-xs uppercase tracking-[0.18em] text-cream/40">2036 Forecast</p>
                        <p className="mt-2 text-xl text-cream">{item.forecast}</p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-ink/28 p-4">
                        <p className="text-xs uppercase tracking-[0.18em] text-cream/40">Migration</p>
                        <p className="mt-2 text-xl text-cream">{item.migration}</p>
                      </div>
                    </div>
                    <div className="mt-4">
                      <div className="flex items-center justify-between text-sm text-cream/64">
                        <span>Signal confidence</span>
                        <span>{item.confidence}%</span>
                      </div>
                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/8">
                        <div
                          className="h-full rounded-full bg-[linear-gradient(90deg,#2DD4BF,#E7C873)] shadow-[0_0_18px_rgba(214,181,109,0.24)]"
                          style={{ width: `${item.confidence}%` }}
                        />
                      </div>
                      <p className="mt-3 text-sm text-cream/68">Density benchmark: {formatPlainNumber(item.density)} people/km2</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <EmptyStateCard
                title="No matching region cards"
                body="Try another state or district selection. The page keeps rendering and won’t fail even if the filtered set is empty."
              />
            )
          },
          {
            id: "density-chart",
            label: "Density Chart",
            eyebrow: "Pressure Mapping",
            title: "Population density comparison",
            description: "Colorful state and district density bars update with the current filters and remain readable on the dark theme.",
            content: densityChartData.length ? (
              <GlassPanel className="p-5">
                <ChartWrap className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={densityChartData} margin={{ top: 12, right: 12, left: 0, bottom: 12 }}>
                      <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                      <XAxis dataKey="label" stroke="#dce8e0" tickLine={false} axisLine={false} interval={0} tick={{ fontSize: 11 }} />
                      <YAxis stroke="#dce8e0" tickLine={false} axisLine={false} />
                      <Tooltip formatter={(value) => [`${value} people/km2`, "Density"]} contentStyle={tooltipStyle} />
                      <Bar dataKey="density" radius={[12, 12, 0, 0]} isAnimationActive>
                        {densityChartData.map((item) => (
                          <Cell key={item.label} fill={item.fill} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </ChartWrap>
                <div className="mt-4 flex flex-wrap gap-3">
                  {densityChartData.map((item) => (
                    <div key={item.label} className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-cream/72">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.fill }} />
                      {item.label}
                    </div>
                  ))}
                </div>
              </GlassPanel>
            ) : (
              <EmptyStateCard
                title="Density chart fallback"
                body="Density chart data is unavailable, so the section stays visible with a safe fallback instead of crashing."
              />
            )
          },
          {
            id: "scenario-lab",
            label: "Scenario Lab",
            eyebrow: "Forecast Design",
            title: "Growth comparison graphs and scenario controls",
            description: "Scenario controls now drive live comparison cards, mini analytics, migration insight, and future density metrics.",
            content: (
              <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
                <GlassPanel className="p-5">
                  <div className="grid gap-3 md:grid-cols-3">
                    {Object.entries(scenarioDefinitions).map(([key, value]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setSelectedScenario(key)}
                        className={`rounded-[22px] border p-4 text-left transition ${
                          selectedScenario === key
                            ? "border-gold/32 bg-gold/10 text-cream shadow-[0_0_28px_rgba(214,181,109,0.12)]"
                            : "border-white/10 bg-white/5 text-cream/74 hover:border-gold/16 hover:text-cream"
                        }`}
                      >
                        <p className="text-xs uppercase tracking-[0.18em] text-gold">{value.label}</p>
                        <p className="mt-3 text-sm leading-6">{value.note}</p>
                      </button>
                    ))}
                  </div>

                  <div className="mt-5 grid gap-4 md:grid-cols-3">
                    {[
                      ["Comparison", `${scenarioComparisonData.find((item) => item.key === selectedScenario)?.value || 0}M`],
                      ["Migration insights", `${(populationAnchorRecord?.migration || 1.4).toFixed(1)}% mobility`],
                      ["Future density", `${populationProjectionSeries.at(-1)?.density || 0} people/km2`]
                    ].map(([label, value]) => (
                      <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-xs uppercase tracking-[0.18em] text-cream/42">{label}</p>
                        <p className="mt-3 font-display text-2xl text-cream">{value}</p>
                      </div>
                    ))}
                  </div>

                  <ChartWrap className="mt-5 h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={scenarioComparisonData}>
                        <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                        <XAxis dataKey="name" stroke="#dce8e0" tickLine={false} axisLine={false} />
                        <YAxis stroke="#dce8e0" tickLine={false} axisLine={false} />
                        <Tooltip formatter={(value) => [`${value}M`, "Projected population"]} contentStyle={tooltipStyle} />
                        <Bar dataKey="value" radius={[12, 12, 0, 0]} isAnimationActive>
                          {scenarioComparisonData.map((item, index) => (
                            <Cell key={item.key} fill={densityPalette[index]} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartWrap>
                </GlassPanel>

                <GlassPanel className="p-5">
                  <p className="text-xs uppercase tracking-[0.26em] text-gold">Decision notes</p>
                  <div className="mt-4 space-y-4">
                    {[
                      `${selectedRegionType} mode now reacts with live projection cards and chart updates.`,
                      `${activePopulationScenario.label} scenario raises or lowers long-range service demand safely.`,
                      `Selected state: ${selectedState || "Not selected"} • District: ${selectedDistrict || "Not selected"}.`
                    ].map((item) => (
                      <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-7 text-cream/72">
                        {item}
                      </div>
                    ))}
                  </div>
                </GlassPanel>
              </div>
            )
          }
        ]
      };
    }

    if (featureKey === "census") {
      return {
        ...baseConfig,
        stats: [
          { label: "States covered", value: censusTotals.statesCovered || 0 },
          { label: "Filtered records", value: filteredCensusRecords.length || safeCensusRecords.length },
          { label: "Urban share", value: Math.round(censusTotals.averageUrbanShare), suffix: "%" },
          { label: "Avg literacy", value: Math.round(censusTotals.averageLiteracy), suffix: "%" }
        ],
        sections: [
          {
            id: "records",
            label: "Records",
            eyebrow: "Census Library",
            title: "Census 2011 records",
            description: "All filters are now interactive, controlled, and safe even when the filtered set is empty.",
            content: (
              <div className="grid gap-5 lg:grid-cols-[320px_minmax(0,1fr)]">
                <div className="border-b border-t border-white/10 py-5">
                  <p className="text-xs uppercase tracking-[0.28em] text-gold">Search filters</p>
                  <div className="mt-5 space-y-3">
                    <select
                      value={censusSelectedState}
                      onChange={(event) => {
                        setCensusSelectedState(event.target.value);
                        setCensusSelectedDistrict("");
                      }}
                      className="emerald-focus w-full rounded-2xl border border-white/10 bg-ink/40 px-4 py-3 text-sm text-cream outline-none"
                    >
                      <option value="">All states</option>
                      {censusStates.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>

                    <select
                      value={censusSelectedDistrict}
                      onChange={(event) => setCensusSelectedDistrict(event.target.value)}
                      className="emerald-focus w-full rounded-2xl border border-white/10 bg-ink/40 px-4 py-3 text-sm text-cream outline-none"
                    >
                      <option value="">All districts</option>
                      {censusDistricts.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>

                    <input
                      value={censusSearchCity}
                      onChange={(event) => setCensusSearchCity(event.target.value)}
                      placeholder="Search city or town"
                      className="emerald-focus w-full rounded-2xl border border-white/10 bg-ink/40 px-4 py-3 text-sm text-cream outline-none placeholder:text-cream/34"
                    />

                    <select
                      value={censusSelectedType}
                      onChange={(event) => setCensusSelectedType(event.target.value)}
                      className="emerald-focus w-full rounded-2xl border border-white/10 bg-ink/40 px-4 py-3 text-sm text-cream outline-none"
                    >
                      <option value="">All types</option>
                      <option value="Urban">Urban</option>
                      <option value="Rural">Rural</option>
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setCensusSelectedState("");
                      setCensusSelectedDistrict("");
                      setCensusSearchCity("");
                      setCensusSelectedType("");
                    }}
                    className="mt-4 inline-flex w-full items-center justify-center rounded-2xl border border-gold/24 bg-gold/10 px-4 py-3 text-sm font-medium text-gold transition hover:-translate-y-0.5 hover:bg-gold/14"
                  >
                    Clear / Reset Filters
                  </button>
                </div>

                <div className="divide-y divide-white/10 border-b border-t border-white/10">
                  {[
                    {
                      title: "Population baseline",
                      value: formatCompactNumber(censusTotals.totalPopulation),
                      label: "Total population in filtered scope",
                      accent: `${Math.min((censusTotals.totalPopulation / 50000000) * 100, 100)}%`
                    },
                    {
                      title: "Household records",
                      value: formatCompactNumber(censusTotals.totalHouseholds),
                      label: "Verified households in active filter",
                      accent: `${Math.min((censusTotals.totalHouseholds / 10000000) * 100, 100)}%`
                    },
                    {
                      title: "District depth",
                      value: `${censusTotals.statesCovered} states • ${censusTotals.districtsCovered} districts`,
                      label: "Regional coverage in current result set",
                      accent: `${Math.min(censusTotals.districtsCovered * 10, 100)}%`
                    },
                    {
                      title: "Demographic mix",
                      value: `${censusTotals.averageLiteracy.toFixed(1)}% literacy`,
                      label: `Gender ratio ${Math.round(censusTotals.averageGenderRatio)} • Urban ${censusTotals.averageUrbanShare.toFixed(1)}%`,
                      accent: `${Math.min(censusTotals.averageLiteracy, 100)}%`
                    }
                  ].map((item, index) => (
                    <div key={item.title} className="grid gap-3 py-5 md:grid-cols-[minmax(0,1fr)_110px] md:items-start">
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-xs uppercase tracking-[0.24em] text-gold">{item.title}</p>
                            <h3 className="mt-3 font-display text-2xl text-cream">{item.value}</h3>
                          </div>
                          <span className="text-xs uppercase tracking-[0.18em] text-cream/56 md:hidden">0{index + 1}</span>
                        </div>
                        <p className="mt-4 text-sm leading-7 text-cream/70">{item.label}</p>
                      </div>
                      <div className="md:justify-self-end">
                        <span className="hidden text-xs uppercase tracking-[0.18em] text-cream/56 md:block">0{index + 1}</span>
                        <div className="mt-3 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-cream/44 md:mt-0">
                          <span>Signal</span>
                          <span>{item.accent}</span>
                        </div>
                        <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/8">
                          <div
                            className="h-full rounded-full bg-[linear-gradient(90deg,#2DD4BF,#E7C873)] shadow-[0_0_18px_rgba(214,181,109,0.18)]"
                            style={{ width: item.accent }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          },
          {
            id: "district-table",
            label: "District Table",
            eyebrow: "District Lens",
            title: "District tables and lookup views",
            description: "Filtered rows update directly from the selected state, district, city search, and type.",
            content: filteredCensusRecords.length ? (
              <div className="border-b border-t border-white/10">
                <div className="max-h-[34rem] overflow-auto">
                  <table className="min-w-full divide-y divide-white/10 text-left text-sm">
                    <thead className="sticky top-0 z-10 bg-[rgba(8,29,25,0.96)] text-cream/62">
                      <tr>
                        {["District", "State", "City", "Type", "Population", "Households", "Literacy", "Gender Ratio"].map((item) => (
                          <th key={item} className="px-5 py-4 font-medium uppercase tracking-[0.18em]">
                            {item}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/8">
                      {filteredCensusRecords.map((row, index) => (
                        <tr
                          key={`${row.state}-${row.city}-${row.type}`}
                          className={`transition ${
                            index % 2 === 0 ? "bg-ink/20" : "bg-white/[0.03]"
                          } hover:bg-[rgba(231,200,115,0.08)]`}
                        >
                          <td className="px-5 py-4 text-cream">{row.district}</td>
                          <td className="px-5 py-4 text-cream/74">{row.state}</td>
                          <td className="px-5 py-4 text-cream/74">{row.city}</td>
                          <td className="px-5 py-4 text-cream/74">{row.type}</td>
                          <td className="px-5 py-4 text-cream/74">{formatCompactNumber(row.population)}</td>
                          <td className="px-5 py-4 text-cream/74">{formatCompactNumber(row.households)}</td>
                          <td className="px-5 py-4 text-cream/74">{row.literacy}%</td>
                          <td className="px-5 py-4 text-cream/74">{row.genderRatio}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <EmptyStateCard
                title="No census records match these filters"
                body="Reset the filters to repopulate the district table. The page stays stable and readable even when no rows match."
              />
            )
          },
          {
            id: "demographics",
            label: "Demographics",
            eyebrow: "Breakdown Board",
            title: "Demographic breakdown and visualization cards",
            description: "The donut chart now uses stronger contrasting colors, visible labels, clearer separation, and a brighter legend.",
            content: (
              <div className="grid gap-5 xl:grid-cols-2">
                <GlassPanel className="p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-gold">Urban-rural mix</p>
                      <h3 className="mt-2 font-display text-2xl text-cream">National composition</h3>
                    </div>
                  </div>
                  <ChartWrap className="mt-5 h-80">
                    {censusMix.length ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <defs>
                            <filter id="donutGlow">
                              <feDropShadow dx="0" dy="0" stdDeviation="8" floodColor="#E7C873" floodOpacity="0.35" />
                            </filter>
                          </defs>
                          <Pie
                            data={censusMix}
                            dataKey="value"
                            innerRadius={62}
                            outerRadius={114}
                            paddingAngle={3}
                            stroke="rgba(246,241,231,0.82)"
                            strokeWidth={3}
                            isAnimationActive
                            label={({ name, value }) => `${name} ${value}%`}
                            labelLine={false}
                            filter="url(#donutGlow)"
                          >
                            {censusMix.map((entry) => (
                              <Cell key={entry.name} fill={entry.fill} fillOpacity={1} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value) => [`${value}%`, "Share"]} contentStyle={tooltipStyle} />
                        </PieChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-cream/62">
                        Demographic composition will appear here when records are available.
                      </div>
                    )}
                  </ChartWrap>
                  <div className="mt-4 flex flex-wrap justify-center gap-3">
                    {censusMix.map((item) => (
                      <div key={item.name} className="flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3 py-2 text-sm text-cream/82">
                        <span className="h-3 w-3 rounded-full shadow-[0_0_14px_rgba(255,255,255,0.22)]" style={{ backgroundColor: item.fill }} />
                        <span>{item.name}</span>
                        <span className="text-cream/58">{item.value}%</span>
                      </div>
                    ))}
                  </div>
                </GlassPanel>

                <GlassPanel className="p-5">
                  <ChartWrap className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={censusBreakdown} layout="vertical" margin={{ top: 10, right: 10, left: 12, bottom: 10 }}>
                        <CartesianGrid stroke="rgba(255,255,255,0.06)" horizontal={false} />
                        <XAxis type="number" stroke="#dce8e0" tickLine={false} axisLine={false} />
                        <YAxis dataKey="label" type="category" stroke="#dce8e0" tickLine={false} axisLine={false} width={110} />
                        <Tooltip formatter={(value) => [`${value}`, "Metric"]} contentStyle={tooltipStyle} />
                        <Bar dataKey="value" radius={[0, 12, 12, 0]} isAnimationActive>
                          {censusBreakdown.map((entry) => (
                            <Cell key={entry.label} fill={entry.fill} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartWrap>
                </GlassPanel>
              </div>
            )
          },
          {
            id: "quality",
            label: "Quality Signals",
            eyebrow: "Dataset Confidence",
            title: "Search, validation, and data visualization readiness",
            description: "Richer summary metrics make the Census page feel alive instead of sparse placeholders.",
            content: (
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {[
                  ["Population indexed", formatCompactNumber(censusTotals.totalPopulation), "Filtered population is available for reporting views."],
                  ["Household coverage", formatCompactNumber(censusTotals.totalHouseholds), "Household counts remain visible under every filter combination."],
                  ["Average literacy", `${censusTotals.averageLiteracy.toFixed(1)}%`, "Literacy distribution helps compare district readiness."],
                  ["Gender ratio", `${Math.round(censusTotals.averageGenderRatio)}`, "Balanced ratio metrics stay readable in the premium layout."]
                ].map(([label, value, body]) => (
                  <GlassPanel key={label} className="p-5 transition duration-300 hover:-translate-y-1 hover:border-gold/25">
                    <p className="text-xs uppercase tracking-[0.22em] text-cream/45">{label}</p>
                    <p className="mt-4 font-display text-3xl text-cream">{value}</p>
                    <p className="mt-3 text-sm leading-7 text-cream/68">{body}</p>
                  </GlassPanel>
                ))}
              </div>
            )
          }
        ]
      };
    }

    if (featureKey === "insights") {
      return {
        ...baseConfig,
        stats: [
          { label: "Signals monitored", value: 128 },
          { label: "Trend detections", value: 42 },
          { label: "Recommendations", value: 18 },
          { label: "Anomalies flagged", value: 7 }
        ],
        sections: [
          {
            id: "analysis",
            label: "Analysis",
            eyebrow: "Live Insight Feed",
            title: "AI-generated analysis and trend detection",
            description: "A scrolling intelligence feed tuned for quick strategic interpretation.",
            content: (
              <div className="grid gap-4 md:grid-cols-2">
                {insightFeed.map((item) => (
                  <GlassPanel key={item.title} className="p-5 transition duration-300 hover:-translate-y-1 hover:border-gold/25">
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-gold">
                        {item.tag}
                      </span>
                      <span className="text-sm text-cream/58">{item.confidence}% confidence</span>
                    </div>
                    <p className="mt-5 text-lg leading-8 text-cream">{item.title}</p>
                  </GlassPanel>
                ))}
              </div>
            )
          },
          {
            id: "heatmap",
            label: "Heatmap",
            eyebrow: "Signal Density",
            title: "Heatmaps and forecast summary",
            description: "A real AI forecast heatmap with region labels, quarter labels, intensity legend, and hover-ready insight cells.",
            content: (
              <div className="grid gap-5 xl:grid-cols-[minmax(0,1.18fr)_minmax(280px,0.82fr)] xl:items-start">
                <GlassPanel className="p-5">
                  <div className="grid grid-cols-[108px_repeat(4,minmax(0,1fr))] gap-2.5 sm:grid-cols-[124px_repeat(4,minmax(0,1fr))]">
                    <div />
                    {["Q1", "Q2", "Q3", "Q4"].map((column) => (
                      <div
                        key={column}
                        className="rounded-xl border border-white/10 bg-white/6 px-2 py-2 text-center text-[11px] uppercase tracking-[0.18em] text-gold"
                      >
                        {column}
                      </div>
                    ))}

                    {insightHeatmapRows.map((row) => (
                      <Fragment key={row.region}>
                        <div className="flex min-h-[78px] items-center rounded-xl border border-white/10 bg-ink/28 px-3 py-3 text-[12px] font-medium leading-5 text-cream sm:text-sm">
                          {row.region}
                        </div>
                        {row.values.map((cell) => {
                          const cellStyle = getHeatmapCellStyle(cell.score);

                          return (
                            <div
                              key={`${row.region}-${cell.period}`}
                              title={`${row.region} ${cell.period}: ${cell.score} - ${cell.note}`}
                              className="group relative min-h-[78px] overflow-hidden rounded-xl border px-2.5 py-2.5 text-center transition duration-300 hover:-translate-y-0.5"
                              style={cellStyle}
                            >
                              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.14),transparent_52%)] opacity-80" />
                              <div className="relative flex h-full flex-col justify-center">
                                <p className="text-[10px] uppercase tracking-[0.14em] text-white/78">{cell.period}</p>
                                <p className="mt-1 font-display text-xl leading-none text-white sm:text-2xl">{cell.score}</p>
                                <p className="mt-1 line-clamp-2 text-[10px] leading-4 text-white/80 sm:text-[11px]">
                                  {cell.note}
                                </p>
                              </div>
                              <div className="pointer-events-none absolute inset-x-1.5 bottom-1.5 rounded-lg border border-white/10 bg-[#02100e]/88 px-2 py-1.5 text-left text-[9px] leading-4 text-cream opacity-0 shadow-[0_10px_26px_rgba(0,0,0,0.24)] transition duration-200 group-hover:opacity-100">
                                <p className="uppercase tracking-[0.14em] text-gold/88">{row.region}</p>
                                <p className="mt-0.5">{cell.note}</p>
                              </div>
                            </div>
                          );
                        })}
                      </Fragment>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <span className="text-xs uppercase tracking-[0.22em] text-cream/48">Intensity</span>
                    <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3 py-2 text-xs text-cream/78">
                      <span className="h-3 w-3 rounded-full bg-[linear-gradient(135deg,#0c4a44,#2dd4bf)]" />
                      Low
                    </div>
                    <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3 py-2 text-xs text-cream/78">
                      <span className="h-3 w-3 rounded-full bg-[linear-gradient(135deg,#e7c873,#ca9931)]" />
                      Medium
                    </div>
                    <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3 py-2 text-xs text-cream/78">
                      <span className="h-3 w-3 rounded-full bg-[linear-gradient(135deg,#f97316,#2dd4bf)]" />
                      High
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-cream/68">
                    This AI heatmap compares quarterly forecast pressure across high-growth regional clusters, helping examiners read where migration, density, and service demand are intensifying fastest.
                  </p>
                </GlassPanel>
                <GlassPanel className="p-5 xl:p-4">
                  <div className="mb-3">
                    <p className="text-xs uppercase tracking-[0.2em] text-gold">Forecast Summary</p>
                    <h3 className="mt-2 font-display text-2xl text-cream">Signal and confidence trend</h3>
                  </div>
                  <ChartWrap className="h-64 xl:h-[17rem]">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={insightTrend}>
                        <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                        <XAxis dataKey="period" stroke="#dce8e0" tickLine={false} axisLine={false} />
                        <YAxis stroke="#dce8e0" tickLine={false} axisLine={false} />
                        <Tooltip contentStyle={tooltipStyle} />
                        <Line type="monotone" dataKey="signal" stroke="#d6b56d" strokeWidth={3} dot={false} />
                        <Line type="monotone" dataKey="confidence" stroke="#2d9f89" strokeWidth={2.5} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartWrap>
                  <p className="mt-3 text-sm leading-6 text-cream/66">
                    The side trend card stays compact so the heatmap remains the primary visual in this section.
                  </p>
                </GlassPanel>
              </div>
            )
          },
          {
            id: "recommendations",
            label: "Recommendations",
            eyebrow: "Smart Actions",
            title: "Smart recommendations for planners",
            description: "Clear action cards translating AI outputs into planning direction.",
            content: (
              <div className="grid gap-4 md:grid-cols-3">
                {[
                  ["Expand transport capacity", "Migration corridors now outpace prior assumptions in top metro rings."],
                  ["Pre-stage healthcare assets", "High-density clusters show compounding service demand risk."],
                  ["Prioritize Tier-2 monitoring", "Secondary cities now contribute more to growth upside than expected."]
                ].map(([title, body]) => (
                  <GlassPanel key={title} className="p-5 transition duration-300 hover:-translate-y-1 hover:border-gold/25">
                    <h3 className="font-display text-2xl text-cream">{title}</h3>
                    <p className="mt-4 text-sm leading-7 text-cream/70">{body}</p>
                  </GlassPanel>
                ))}
              </div>
            )
          },
          {
            id: "anomalies",
            label: "Anomalies",
            eyebrow: "Risk Watch",
            title: "Population anomaly detection",
            description: "High-signal cards highlighting regions that diverge from the baseline model.",
            content: (
              <div className="grid gap-4 md:grid-cols-2">
                {anomalyStream.map((item) => (
                  <GlassPanel key={item.zone} className="p-5 transition duration-300 hover:-translate-y-1 hover:border-gold/25">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-display text-2xl text-cream">{item.zone}</p>
                      <span className="rounded-full border border-gold/20 bg-gold/10 px-3 py-1 text-xs text-gold">
                        {item.severity}
                      </span>
                    </div>
                    <p className="mt-4 text-sm text-cream/70">Variance from forecast baseline</p>
                    <p className="mt-2 font-display text-4xl text-cream">{item.variance}</p>
                  </GlassPanel>
                ))}
              </div>
            )
          }
        ]
      };
    }

    return {
      ...baseConfig,
      stats: [
        { label: "Chart families", value: 4 },
        { label: "Trend layers", value: 16 },
        { label: "Animated stats", value: 24 },
        { label: "Presentation cards", value: 8 }
      ],
      sections: [
        {
          id: "gallery",
          label: "Chart Gallery",
          eyebrow: "Visualization Deck",
          title: "Bar, line, and growth trend views",
          description: "A mixed gallery for interactive chart sections and presentation-ready insights.",
          content: (
            <div className="space-y-8 border-b border-t border-white/10 py-5">
              <div className="pb-6">
                <div className="mb-3">
                  <p className="text-xs uppercase tracking-[0.22em] text-gold">Population trend</p>
                  <p className="mt-2 text-sm text-cream/64">Historical population movement in a clean line view.</p>
                </div>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartSeries}>
                      <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                      <XAxis dataKey="year" stroke="#dce8e0" tickLine={false} axisLine={false} />
                      <YAxis stroke="#dce8e0" tickLine={false} axisLine={false} />
                      <Tooltip contentStyle={tooltipStyle} />
                      <Line type="monotone" dataKey="population" stroke="#d6b56d" strokeWidth={3} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div>
                <div className="mb-3">
                  <p className="text-xs uppercase tracking-[0.22em] text-gold">Birth trend</p>
                  <p className="mt-2 text-sm text-cream/64">Year-wise births shown in a flat chart panel.</p>
                </div>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartSeries}>
                      <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                      <XAxis dataKey="year" stroke="#dce8e0" tickLine={false} axisLine={false} />
                      <YAxis stroke="#dce8e0" tickLine={false} axisLine={false} />
                      <Tooltip contentStyle={tooltipStyle} />
                      <Bar dataKey="births" fill="#1e7a67" radius={[12, 12, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )
        },
        {
          id: "composition",
          label: "Composition",
          eyebrow: "Pie Board",
          title: "Pie charts and module composition",
          description: "A premium donut layout showing how chart modules can frame the product story.",
          content: (
            <div className="grid gap-6 border-b border-t border-white/10 py-5 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
              <div>
                <div className="mb-3">
                  <p className="text-xs uppercase tracking-[0.22em] text-gold">Module composition</p>
                  <p className="mt-2 text-sm text-cream/64">Share distribution across major chart modules.</p>
                </div>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={chartComposition} dataKey="value" innerRadius={74} outerRadius={112} paddingAngle={4}>
                        {chartComposition.map((item, index) => (
                          <Cell key={item.name} fill={densityPalette[index]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => [`${value}%`, "Share"]} contentStyle={tooltipStyle} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="divide-y divide-white/10">
                {chartComposition.map((item, index) => (
                  <div key={item.name} className="flex items-center justify-between gap-4 py-4">
                    <div className="flex items-center gap-3">
                      <span className="h-3 w-3 rounded-full" style={{ backgroundColor: densityPalette[index] }} />
                      <p className="text-sm uppercase tracking-[0.18em] text-cream/52">{item.name}</p>
                    </div>
                    <p className="font-display text-4xl text-cream">{item.value}%</p>
                  </div>
                ))}
              </div>
            </div>
          )
        },
        {
          id: "animated-stats",
          label: "Animated Stats",
          eyebrow: "Stat Stream",
          title: "Animated statistics and growth metrics",
          description: "Glassmorphism stat cards that reinforce the premium charting experience.",
          content: (
            <div className="divide-y divide-white/10 border-b border-t border-white/10">
              {[
                ["Population line", "5 layers", "Historical, projected, and confidence overlays"],
                ["Birth trend", "20 pts", "Multi-year comparisons for distribution reading"],
                ["Mobility curve", "+10.4", "Migration intensity marker"],
                ["Export presets", "8", "Board-ready visual presentation states"]
              ].map(([label, value, body]) => (
                <div key={label} className="grid gap-3 py-5 md:grid-cols-[220px_160px_minmax(0,1fr)] md:items-center">
                  <p className="text-xs uppercase tracking-[0.22em] text-cream/45">{label}</p>
                  <p className="font-display text-3xl text-cream">{value}</p>
                  <p className="text-sm leading-7 text-cream/68">{body}</p>
                </div>
              ))}
            </div>
          )
        },
        {
          id: "trends",
          label: "Trend Deck",
          eyebrow: "Growth Trends",
          title: "Interactive growth trend placeholders",
          description: "An area chart module for motion-rich, stakeholder-friendly trend reading.",
          content: (
            <div className="border-b border-t border-white/10 py-5">
              <div className="mb-3">
                <p className="text-xs uppercase tracking-[0.22em] text-gold">Mobility trend</p>
                <p className="mt-2 text-sm text-cream/64">A flat area chart view for growth and movement reading.</p>
              </div>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartSeries}>
                    <defs>
                      <linearGradient id="chartTrendArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#2d9f89" stopOpacity={0.32} />
                        <stop offset="100%" stopColor="#2d9f89" stopOpacity={0.04} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                    <XAxis dataKey="year" stroke="#dce8e0" tickLine={false} axisLine={false} />
                    <YAxis stroke="#dce8e0" tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Area type="monotone" dataKey="mobility" stroke="#2d9f89" fill="url(#chartTrendArea)" strokeWidth={3} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          )
        }
      ]
    };
  }, [
    activePopulationRecords,
    activePopulationScenario,
    baseConfig,
    censusBreakdown,
    censusDistricts,
    censusMix,
    censusStates,
    censusTotals,
    densityChartData,
    featureKey,
    filteredCensusRecords,
    populationAnchorRecord,
    populationDistricts,
    populationProjectionSeries,
    populationStates,
    populationSummaryCards,
    safeCensusRecords.length,
    safePopulationRecords.length,
    searchCity,
    selectedDistrict,
    selectedRegionType,
    selectedScenario,
    selectedState,
    selectedType,
    scenarioComparisonData
  ]);

  useEffect(() => {
    if (!config?.sections?.length) {
      return undefined;
    }

    const sectionIds = config.sections.map((section) => section.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];

        if (visibleEntry?.target?.id) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.2, 0.45, 0.7]
      }
    );

    sectionIds.forEach((sectionId) => {
      const sectionElement = document.getElementById(sectionId);
      if (sectionElement) {
        observer.observe(sectionElement);
      }
    });

    setActiveSection(sectionIds[0]);

    return () => observer.disconnect();
  }, [config]);

  if (!config) {
    return (
      <div className="min-h-screen bg-mesh px-4 py-12 text-cream sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-[32px] border border-white/10 bg-white/8 p-8 shadow-panel backdrop-blur-2xl">
          <p className="text-xs uppercase tracking-[0.26em] text-gold">Safe Fallback</p>
          <h1 className="mt-3 font-display text-4xl text-cream">This feature page is not available.</h1>
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="mt-6 rounded-full bg-gold px-5 py-3 font-semibold text-ink transition hover:-translate-y-0.5 hover:brightness-105"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const FeatureIcon = config.icon;
  const activeFeatureDetail = FEATURE_DETAILS[featureKey] || FEATURE_DETAILS.population;

  return (
    <div className="min-h-screen bg-mesh font-body text-cream">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(214,181,109,0.16),transparent_22%),radial-gradient(circle_at_right_center,rgba(34,122,105,0.14),transparent_28%)]" />

      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: showLoader ? 1 : 0, pointerEvents: showLoader ? "auto" : "none" }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#04110f]/90 backdrop-blur-xl"
      >
        <div className="rounded-[28px] border border-white/10 bg-white/8 px-8 py-7 text-center shadow-glow">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gold text-ink">
            <FeatureIcon size={24} />
          </div>
          <p className="mt-4 text-xs uppercase tracking-[0.28em] text-gold">{config.eyebrow}</p>
          <p className="mt-2 font-display text-2xl text-cream">Preparing immersive view</p>
        </div>
      </motion.div>

      <header className="sticky top-0 z-30 border-b border-white/8 bg-ink/45 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-cream transition hover:border-white/20 hover:bg-white/10"
            >
              <ArrowLeft size={16} />
              Dashboard
            </button>
            <div className="hidden items-center gap-3 sm:flex">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold text-ink">
                <FeatureIcon size={18} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-gold">{config.eyebrow}</p>
                <p className="font-display text-xl text-cream">{activeFeatureDetail.label}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <span className="ai-pulse-badge hidden items-center gap-2 rounded-full border border-gold/22 bg-gold/10 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-gold md:inline-flex">
              <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(110,231,183,0.8)]" />
              AI Active
            </span>
            <span className="hidden rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-cream/70 md:inline-flex">
              {user?.name || "Populens Analyst"}
            </span>
            <button
              type="button"
              onClick={() => {
                logout();
                navigate("/login", { replace: true });
              }}
              className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:brightness-105"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <motion.section
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative overflow-hidden rounded-[34px] border border-white/10 bg-white/10 p-6 shadow-glow backdrop-blur-2xl lg:p-8"
        >
          <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-gold/14 blur-3xl" />
          <div className="grid gap-8 xl:grid-cols-[minmax(0,1.1fr)_330px]">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.28em] text-gold">
                <FeatureIcon size={14} />
                {config.eyebrow}
              </div>
              <h1 className="mt-6 max-w-4xl font-display text-4xl leading-tight text-cream sm:text-5xl lg:text-6xl">
                {config.title}
              </h1>
              <p className="mt-5 max-w-3xl text-sm leading-8 text-cream/74 sm:text-base">{config.description}</p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {toSafeArray(config.stats).map((item) => (
                  <AnimatedCounter key={item.label} label={item.label} value={item.value} suffix={item.suffix || ""} />
                ))}
              </div>
            </div>

            <GlassPanel className="p-6">
              <p className="text-xs uppercase tracking-[0.26em] text-gold">{config.heroMetric}</p>
              <p className="mt-4 font-display text-5xl text-cream">{config.heroValue}</p>
              <div className="mt-6 grid gap-3">
                {[
                  ["Secure route", activeFeatureDetail.route],
                  ["Experience", "Long-scroll premium dashboard"],
                  ["Focus", activeFeatureDetail.label]
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-ink/32 p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-cream/42">{label}</p>
                    <p className="mt-2 text-sm text-cream/80">{value}</p>
                  </div>
                ))}
              </div>
            </GlassPanel>
          </div>
        </motion.section>

        <div className="mt-8 grid gap-8 lg:grid-cols-[250px_minmax(0,1fr)]">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <GlassPanel className="p-4">
              <p className="px-2 text-xs uppercase tracking-[0.28em] text-gold">Sections</p>
              <nav className="mt-4 space-y-2">
                {toSafeArray(config.sections).map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm transition ${
                      activeSection === section.id
                        ? "border border-gold/30 bg-gold/10 text-gold"
                        : "border border-transparent bg-white/5 text-cream/72 hover:border-white/10 hover:text-cream"
                    }`}
                  >
                    <span>{section.label}</span>
                    <ArrowRight size={15} />
                  </a>
                ))}
              </nav>

              <div className="mt-5 rounded-[22px] border border-white/10 bg-ink/28 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-cream/45">Explore next</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {FEATURE_KEYS.filter((item) => item !== featureKey).map((item) => (
                    <Link
                      key={item}
                      to={getFeatureRoute(item)}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-cream/72 transition hover:border-gold/25 hover:text-gold"
                    >
                      {FEATURE_DETAILS[item].label}
                    </Link>
                  ))}
                </div>
              </div>
            </GlassPanel>
          </aside>

          <div className="space-y-6">
            {toSafeArray(config.sections).map((section) => (
              <motion.section key={section.id} id={section.id} {...revealMotion} className="scroll-mt-24">
                <div className="mb-4">
                  <p className="text-xs uppercase tracking-[0.28em] text-gold">{section.eyebrow}</p>
                  <h2 className="mt-3 font-display text-3xl text-cream sm:text-4xl">{section.title}</h2>
                  <p className="mt-3 max-w-3xl text-sm leading-8 text-cream/70 sm:text-base">{section.description}</p>
                </div>
                {section.content}
              </motion.section>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default FeatureDetailPage;
