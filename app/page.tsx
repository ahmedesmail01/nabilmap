"use client";

import {
  ArrowDownRight,
  ArrowUpRight,
  Building2,
  Compass,
  ExternalLink,
  Globe2,
  GraduationCap,
  HandCoins,
  Lightbulb,
  MapPin,
  Maximize2,
  Menu,
  Minus,
  Network,
  Plus,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import {
  TransformComponent,
  TransformWrapper,
  useControls,
} from "react-zoom-pan-pinch";

type PillarKey = "talent" | "funding" | "support" | "growth" | "networking";

type Pillar = {
  key: PillarKey;
  label: string;
  count: string;
  color: string;
  soft: string;
  icon: typeof GraduationCap;
  position: { left: string; top: string };
};

type Organization = {
  id: number;
  name: string;
  country: string;
  services: string[];
  description: string;
  url: string;
  initials: string;
  tone: string;
};

type MapOrg = Organization & {
  pillar: PillarKey;
  mapPosition: { left: string; top: string };
};

const pillars: Pillar[] = [
  {
    key: "talent",
    label: "Talent",
    count: "6,136",
    color: "#1967d2",
    soft: "#eaf2ff",
    icon: GraduationCap,
    position: { left: "51%", top: "37%" },
  },
  {
    key: "funding",
    label: "Funding",
    count: "9,288",
    color: "#a21caf",
    soft: "#fbecff",
    icon: HandCoins,
    position: { left: "66%", top: "47%" },
  },
  {
    key: "support",
    label: "Support",
    count: "13,859",
    color: "#075985",
    soft: "#e8f7ff",
    icon: Users,
    position: { left: "43%", top: "58%" },
  },
  {
    key: "growth",
    label: "Growth",
    count: "4,113",
    color: "#08783e",
    soft: "#e8f8ef",
    icon: Lightbulb,
    position: { left: "34%", top: "45%" },
  },
  {
    key: "networking",
    label: "Networking",
    count: "5,197",
    color: "#d92d20",
    soft: "#fff0ee",
    icon: Network,
    position: { left: "42%", top: "39%" },
  },
];

const organizations: Organization[] = [
  { id: 2, name: "European Bank for Reconstruction and Development", country: "United Kingdom", services: ["Education", "Funding"], description: "An international financial institution supporting open and sustainable market economies through investment, advice, and partnerships.", url: "https://www.nabilmap.com/organizations/2", initials: "EBRD", tone: "#155eef" },
  { id: 3, name: "European Investment Bank", country: "Luxembourg", services: ["Education", "Funding"], description: "The European Union's long-term lending institution, backing projects that advance innovation, skills, and sustainable economic growth.", url: "https://www.nabilmap.com/organizations/3", initials: "EIB", tone: "#075985" },
  { id: 5, name: "Deutsche Gesellschaft für Internationale Zusammenarbeit", country: "Germany", services: ["Education", "Training"], description: "A global development organization working with partners on education, economic development, employment, and institutional capacity.", url: "https://www.nabilmap.com/organizations/5", initials: "GIZ", tone: "#c71f37" },
  { id: 7, name: "Danish International Development Agency", country: "Denmark", services: ["Education", "Support"], description: "Denmark's development cooperation organization, advancing knowledge, opportunity, and inclusive growth through international partnerships.", url: "https://www.nabilmap.com/organizations/7", initials: "DANIDA", tone: "#b42318" },
  { id: 8, name: "Canadian International Development Agency", country: "Canada", services: ["Education", "Support"], description: "A Canadian development organization supporting education, skills, and sustainable progress in communities around the world.", url: "https://www.nabilmap.com/organizations/8", initials: "CIDA", tone: "#d92d20" },
  { id: 11, name: "Islamic Corporation for the Insurance of Investment and Export Credit", country: "Saudi Arabia", services: ["Education", "Funding"], description: "A multilateral institution that strengthens trade and investment through risk mitigation, knowledge, and financial support.", url: "https://www.nabilmap.com/organizations/11", initials: "ICIEC", tone: "#0c6c47" },
  { id: 19, name: "Jameel Investment Management Co.", country: "Monaco", services: ["Education", "Seed", "Venture Capital"], description: "A global investment company supporting ambitious ventures across multiple growth stages and areas of innovation.", url: "https://www.nabilmap.com/organizations/19", initials: "JIMCO", tone: "#7f56d9" },
  { id: 20, name: "King Abdullah University of Science and Technology", country: "Saudi Arabia", services: ["Education", "Innovation", "Venture Capital"], description: "A graduate research university advancing science, technology, entrepreneurship, and innovation through world-class research and talent.", url: "https://www.nabilmap.com/organizations/20", initials: "KAUST", tone: "#b54708" },
  { id: 38, name: "iGene", country: "Saudi Arabia", services: ["Education", "Innovation", "Training"], description: "A biotechnology company combining molecular biology, advanced diagnostics, practical training, and entrepreneurial incubation.", url: "https://www.nabilmap.com/organizations/38", initials: "iG", tone: "#0e9384" },
  { id: 69, name: "Catholic Entrepreneurial University Institute of Buea", country: "Cameroon", services: ["Education", "Innovation", "Events"], description: "An entrepreneurial university institute connecting education with practical innovation, skills, competitions, and ecosystem events.", url: "https://www.nabilmap.com/organizations/69", initials: "CEUIB", tone: "#1d4ed8" },
  { id: 70, name: "Cordaid", country: "Burkina Faso", services: ["Education", "Culture", "Grants"], description: "An international development organization working with communities and partners to build resilience, opportunity, and inclusive systems.", url: "https://www.nabilmap.com/organizations/70", initials: "CD", tone: "#eaaa08" },
  { id: 76, name: "ILM Group", country: "Brazil", services: ["Education", "Legal", "Accounting"], description: "A multidisciplinary organization connecting learning with practical business, legal, accounting, and professional support.", url: "https://www.nabilmap.com/organizations/76", initials: "ILM", tone: "#475467" },
  { id: 82, name: "StartHub Hessen", country: "Germany", services: ["Education", "Innovation", "Marketing"], description: "A startup ecosystem hub helping founders connect with knowledge, information, marketing support, and high-value networks.", url: "https://www.nabilmap.com/organizations/82", initials: "SH", tone: "#e04f16" },
  { id: 89, name: "The Philippine Development Foundation", country: "Philippines", services: ["Education", "Innovation", "Incubators"], description: "A development foundation enabling technology, talent, entrepreneurship, and innovation through education and ecosystem programs.", url: "https://www.nabilmap.com/organizations/89", initials: "PDF", tone: "#175cd3" },
];

const mapOrganizations: MapOrg[] = [
  // ── Networking ──
  { id: 201, name: "Startup Grind Egypt", initials: "SG", country: "Egypt", services: ["Events", "Networking"], description: "A global startup community connecting entrepreneurs through flagship events, mentorship, and partnerships with Google for Startups.", url: "https://www.nabilmap.com/organizations/201", tone: "#d92d20", pillar: "networking", mapPosition: { left: "28%", top: "3%" } },
  { id: 202, name: "IbtikarKhana", initials: "IK", country: "Egypt", services: ["Innovation", "Coworking"], description: "A creative innovation space empowering entrepreneurs to prototype, collaborate, and launch ventures in a supportive maker community.", url: "https://www.nabilmap.com/organizations/202", tone: "#e04f16", pillar: "networking", mapPosition: { left: "15%", top: "3%" } },
  { id: 203, name: "RiseUp", initials: "RU", country: "Egypt", services: ["Events", "Competitions"], description: "The largest entrepreneurship summit in the MENA region, hosting pitch competitions, panels, and networking opportunities for startups.", url: "https://www.nabilmap.com/organizations/203", tone: "#1d4ed8", pillar: "networking", mapPosition: { left: "24%", top: "11%" } },
  { id: 204, name: "GEN Egypt", initials: "GE", country: "Egypt", services: ["Networking", "Platforms"], description: "Part of the Global Entrepreneurship Network, fostering a connected entrepreneurship ecosystem through policy, programs, and events.", url: "https://www.nabilmap.com/organizations/204", tone: "#08783e", pillar: "networking", mapPosition: { left: "32%", top: "19%" } },
  { id: 205, name: "Pioneers", initials: "PI", country: "Egypt", services: ["Competitions", "Events"], description: "An entrepreneurship-focused organization running pitch competitions and innovation challenges to surface high-potential founders.", url: "https://www.nabilmap.com/organizations/205", tone: "#7f56d9", pillar: "networking", mapPosition: { left: "21%", top: "19%" } },
  { id: 206, name: "FAB LAB Egypt", initials: "FL", country: "Egypt", services: ["Coworking", "MakerSpaces"], description: "A digital fabrication laboratory providing tools, training, and collaborative space for makers, inventors, and entrepreneurs.", url: "https://www.nabilmap.com/organizations/206", tone: "#b54708", pillar: "networking", mapPosition: { left: "23%", top: "27%" } },
  { id: 207, name: "The B-HUB", initials: "BH", country: "Egypt", services: ["Coworking", "Media"], description: "A business hub offering co-working spaces, media production facilities, and networking events for entrepreneurs and freelancers.", url: "https://www.nabilmap.com/organizations/207", tone: "#155eef", pillar: "networking", mapPosition: { left: "16%", top: "15%" } },
  // ── Talent ──
  { id: 208, name: "GIZ Egypt", initials: "GIZ", country: "Germany", services: ["Education", "Training"], description: "Germany's development agency supporting education, employment, and economic development through international cooperation.", url: "https://www.nabilmap.com/organizations/208", tone: "#c71f37", pillar: "talent", mapPosition: { left: "73%", top: "14%" } },
  { id: 209, name: "IFC", initials: "IFC", country: "United States", services: ["Education", "Funding"], description: "A member of the World Bank Group focused on private sector development, investment, and advisory services in emerging markets.", url: "https://www.nabilmap.com/organizations/209", tone: "#155eef", pillar: "talent", mapPosition: { left: "79%", top: "11%" } },
  { id: 210, name: "Endeavor Egypt", initials: "EN", country: "Egypt", services: ["Education", "Innovation"], description: "A global high-impact entrepreneurship organization selecting, mentoring, and accelerating the best entrepreneurs worldwide.", url: "https://www.nabilmap.com/organizations/210", tone: "#e04f16", pillar: "talent", mapPosition: { left: "66%", top: "16%" } },
  { id: 211, name: "Enactus Egypt", initials: "EA", country: "Egypt", services: ["Education", "Events"], description: "A community of student and academic leaders using entrepreneurial action to transform lives and shape a sustainable world.", url: "https://www.nabilmap.com/organizations/211", tone: "#eaaa08", pillar: "talent", mapPosition: { left: "48%", top: "17%" } },
  { id: 212, name: "TIEC", initials: "TI", country: "Egypt", services: ["Education", "Innovation"], description: "The Technology Innovation and Entrepreneurship Center, an Egyptian government initiative supporting tech startups and innovation.", url: "https://www.nabilmap.com/organizations/212", tone: "#d92d20", pillar: "talent", mapPosition: { left: "56%", top: "21%" } },
  { id: 213, name: "icealex", initials: "IA", country: "Egypt", services: ["Education", "Innovation"], description: "Alexandria's innovation hub providing training, mentorship, and workspace for early-stage entrepreneurs and tech innovators.", url: "https://www.nabilmap.com/organizations/213", tone: "#0e9384", pillar: "talent", mapPosition: { left: "43%", top: "20%" } },
  { id: 214, name: "KAMELIZER", initials: "KM", country: "Egypt", services: ["Education", "Culture"], description: "A platform connecting education with culture and creative industries, empowering entrepreneurs through knowledge and networking.", url: "https://www.nabilmap.com/organizations/214", tone: "#08783e", pillar: "talent", mapPosition: { left: "55%", top: "13%" } },
  // ── Funding ──
  { id: 215, name: "fundrs.vc", initials: "FV", country: "Egypt", services: ["Venture Capital", "Seed"], description: "A venture capital firm investing in early-stage startups across MENA, focused on technology and innovation-driven companies.", url: "https://www.nabilmap.com/organizations/215", tone: "#1d4ed8", pillar: "funding", mapPosition: { left: "84%", top: "24%" } },
  { id: 216, name: "ORBIS Ventures", initials: "OR", country: "Egypt", services: ["Private Equity", "Investment"], description: "An investment firm deploying growth-stage capital in technology, healthcare, and consumer sectors across the region.", url: "https://www.nabilmap.com/organizations/216", tone: "#475467", pillar: "funding", mapPosition: { left: "88%", top: "32%" } },
  { id: 217, name: "Beltone Financial", initials: "BT", country: "Egypt", services: ["Investment", "Private Equity"], description: "A leading regional investment bank providing asset management, brokerage, and advisory services to growing enterprises.", url: "https://www.nabilmap.com/organizations/217", tone: "#b42318", pillar: "funding", mapPosition: { left: "86%", top: "27%" } },
  { id: 218, name: "DEN.", initials: "DN", country: "Egypt", services: ["Seed", "Preseed"], description: "A pre-seed and seed stage venture fund backing founders building transformative companies in the Middle East and Africa.", url: "https://www.nabilmap.com/organizations/218", tone: "#7f56d9", pillar: "funding", mapPosition: { left: "77%", top: "28%" } },
  { id: 219, name: "DisrupTech Ventures", initials: "DT", country: "Egypt", services: ["Venture Capital", "Seed"], description: "An early-stage VC firm investing in disruptive technology startups across MENA with hands-on operational support.", url: "https://www.nabilmap.com/organizations/219", tone: "#0c6c47", pillar: "funding", mapPosition: { left: "82%", top: "31%" } },
  { id: 220, name: "Shekra", initials: "SK", country: "Egypt", services: ["Crowd Funding", "Seed"], description: "A crowdfunding and angel investment platform enabling community-driven funding for early-stage Egyptian startups.", url: "https://www.nabilmap.com/organizations/220", tone: "#b54708", pillar: "funding", mapPosition: { left: "81%", top: "37%" } },
  { id: 221, name: "Cairo Angels", initials: "CA", country: "Egypt", services: ["Business Angels", "Seed"], description: "Egypt's leading angel investment network connecting high-net-worth individuals with promising startup investment opportunities.", url: "https://www.nabilmap.com/organizations/221", tone: "#155eef", pillar: "funding", mapPosition: { left: "74%", top: "36%" } },
  // ── Growth ──
  { id: 222, name: "MAGNiTT", initials: "MG", country: "UAE", services: ["Research", "R&D"], description: "The leading startup data and intelligence platform for MENA, providing research, analytics, and ecosystem insights.", url: "https://www.nabilmap.com/organizations/222", tone: "#1d4ed8", pillar: "growth", mapPosition: { left: "6%", top: "36%" } },
  { id: 223, name: "UNICA", initials: "UN", country: "Egypt", services: ["Science Parks", "Export"], description: "A university consortium fostering research commercialization, science park development, and international academic partnerships.", url: "https://www.nabilmap.com/organizations/223", tone: "#7f56d9", pillar: "growth", mapPosition: { left: "10%", top: "40%" } },
  { id: 224, name: "CinemaTech", initials: "CT", country: "Egypt", services: ["Innovation", "IP & TTOs"], description: "A creative technology company bridging cinema, tech, and entrepreneurship through IP development and startup incubation.", url: "https://www.nabilmap.com/organizations/224", tone: "#e04f16", pillar: "growth", mapPosition: { left: "9%", top: "45%" } },
  { id: 225, name: "ICRP", initials: "IC", country: "Egypt", services: ["Research", "Policy"], description: "The International Centre for Research and Policy, supporting evidence-based policymaking and academic research partnerships.", url: "https://www.nabilmap.com/organizations/225", tone: "#0c6c47", pillar: "growth", mapPosition: { left: "5%", top: "42%" } },
  { id: 226, name: "NICHE", initials: "NI", country: "Egypt", services: ["Mentoring", "Training"], description: "A business development organization providing mentorship, capacity building, and specialized training for entrepreneurs.", url: "https://www.nabilmap.com/organizations/226", tone: "#155eef", pillar: "growth", mapPosition: { left: "13%", top: "24%" } },
  { id: 227, name: "ERRADA", initials: "ER", country: "Egypt", services: ["Export", "IP & TTOs"], description: "An export-focused initiative connecting Egyptian startups with global markets through trade facilitation and IP advisory.", url: "https://www.nabilmap.com/organizations/227", tone: "#b42318", pillar: "growth", mapPosition: { left: "4%", top: "33%" } },
  { id: 228, name: "Digital Center", initials: "DC", country: "Egypt", services: ["R&D", "Science Parks"], description: "A digital transformation hub offering R&D facilities, tech training, and innovation programs for emerging enterprises.", url: "https://www.nabilmap.com/organizations/228", tone: "#475467", pillar: "growth", mapPosition: { left: "11%", top: "48%" } },
  // ── Support ──
  { id: 229, name: "SME Consulting", initials: "SC", country: "Egypt", services: ["Consulting", "Tech Advice"], description: "A management consulting firm specializing in SME growth strategy, digital transformation, and operational excellence.", url: "https://www.nabilmap.com/organizations/229", tone: "#0c6c47", pillar: "support", mapPosition: { left: "78%", top: "76%" } },
  { id: 230, name: "NTRA", initials: "NT", country: "Egypt", services: ["Information", "Legal"], description: "The National Telecom Regulatory Authority, providing regulatory information and compliance support for tech enterprises.", url: "https://www.nabilmap.com/organizations/230", tone: "#1d4ed8", pillar: "support", mapPosition: { left: "58%", top: "78%" } },
  { id: 231, name: "OrbScope", initials: "OS", country: "Egypt", services: ["Marketing", "Information"], description: "A market intelligence platform delivering insights, competitor analysis, and marketing strategy for MENA-based startups.", url: "https://www.nabilmap.com/organizations/231", tone: "#7f56d9", pillar: "support", mapPosition: { left: "63%", top: "82%" } },
  { id: 232, name: "WealthGrid", initials: "WG", country: "Egypt", services: ["Accounting", "Finance"], description: "A fintech advisory firm offering accounting, financial planning, and wealth management services tailored for startups.", url: "https://www.nabilmap.com/organizations/232", tone: "#08783e", pillar: "support", mapPosition: { left: "48%", top: "85%" } },
  { id: 233, name: "Bridge Capital", initials: "BC", country: "Egypt", services: ["Accelerators", "Incubators"], description: "A startup accelerator and investment firm bridging the gap between ideation and market with structured programs and funding.", url: "https://www.nabilmap.com/organizations/233", tone: "#b54708", pillar: "support", mapPosition: { left: "71%", top: "72%" } },
  { id: 234, name: "SWAT", initials: "SW", country: "Egypt", services: ["Strategy", "Valuation"], description: "A strategic advisory firm providing business valuation, due diligence, and growth strategy for startups and investors.", url: "https://www.nabilmap.com/organizations/234", tone: "#d92d20", pillar: "support", mapPosition: { left: "55%", top: "74%" } },
  { id: 235, name: "Hekouky", initials: "HK", country: "Egypt", services: ["Legal", "Compliance"], description: "A legal technology platform simplifying corporate legal services, compliance, and contract management for businesses.", url: "https://www.nabilmap.com/organizations/235", tone: "#155eef", pillar: "support", mapPosition: { left: "68%", top: "67%" } },
];

const serviceFilters = ["All", "Education", "Innovation", "Training", "Funding"];

function MapControls({ onExpand }: { onExpand: () => void }) {
  const { zoomIn, zoomOut, resetTransform } = useControls();

  return (
    <div className="map-controls" aria-label="Map controls">
      <button onClick={() => zoomIn()} aria-label="Zoom in">
        <Plus size={18} strokeWidth={2.2} />
      </button>
      <button onClick={() => zoomOut()} aria-label="Zoom out">
        <Minus size={18} strokeWidth={2.2} />
      </button>
      <button onClick={() => resetTransform()} aria-label="Reset map position">
        <RotateCcw size={17} strokeWidth={2.2} />
      </button>
      <button onClick={onExpand} aria-label="Expand map">
        <Maximize2 size={17} strokeWidth={2.2} />
      </button>
    </div>
  );
}

export default function Home() {
  const [activePillar, setActivePillar] = useState<PillarKey>("talent");
  const [isExpanded, setIsExpanded] = useState(false);
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("All countries");
  const [serviceFilter, setServiceFilter] = useState("All");
  const [selectedOrganization, setSelectedOrganization] = useState<Organization | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = pillars.find((pillar) => pillar.key === activePillar)!;
  const ActiveIcon = active.icon;
  const countries = ["All countries", ...Array.from(new Set(organizations.map((organization) => organization.country))).sort()];
  const filteredOrganizations = organizations.filter((organization) => {
    const normalizedQuery = query.trim().toLowerCase();
    const matchesQuery = !normalizedQuery || [organization.name, organization.initials, organization.country, organization.description, ...organization.services]
      .join(" ")
      .toLowerCase()
      .includes(normalizedQuery);
    const matchesCountry = country === "All countries" || organization.country === country;
    const matchesService = serviceFilter === "All" || organization.services.includes(serviceFilter);
    return matchesQuery && matchesCountry && matchesService;
  });

  return (
    <main>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Nabil Map home">
          <span className="brand-mark"><Compass size={21} /></span>
          <span>NABIL<span>MAP</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a className="active" href="#explore">Explore</a>
          <a href="#directory">Organizations</a>
          <a href="#about">About the map</a>
        </nav>
        <div className="header-actions">
          <button className="language-button" type="button">EN <span>⌄</span></button>
          <a className="join-button" href="https://www.nabilmap.com/add/organization" target="_blank" rel="noreferrer">
            Join ecosystem <ArrowUpRight size={16} />
          </a>
          <button className="mobile-menu" type="button" aria-label="Open navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <a href="#explore" onClick={() => setMenuOpen(false)}>Explore map <ArrowDownRight size={17} /></a>
          <a href="#directory" onClick={() => setMenuOpen(false)}>Organizations <ArrowDownRight size={17} /></a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About the map <ArrowDownRight size={17} /></a>
          <a href="https://www.nabilmap.com/add/organization" target="_blank" rel="noreferrer">Join ecosystem <ArrowUpRight size={17} /></a>
        </nav>
      )}

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={14} /> The global entrepreneurship ecosystem</div>
          <h1>Find the right support.<br /><em>Move your idea forward.</em></h1>
          <p>
            Discover the organizations, capital, talent, and networks that help
            founders build—organized into one living, explorable map.
          </p>
          <div className="hero-actions">
            <a className="primary-cta" href="#explore">
              Explore the ecosystem <ArrowDownRight size={18} />
            </a>
            <div className="proof-stack" aria-label="Platform reach">
              <div className="avatar-stack" aria-hidden="true">
                <span>EB</span><span>GZ</span><span>IF</span>
              </div>
              <div><strong>38,593</strong><small>organizations mapped</small></div>
            </div>
          </div>
        </div>

        <div className={`map-shell ${isExpanded ? "expanded" : ""}`} id="explore">
          <div className="map-topbar">
            <div>
              <span className="live-dot" />
              <span className="map-kicker">Interactive ecosystem map</span>
            </div>
            <span className="drag-hint">Scroll to zoom · drag to move</span>
            {isExpanded && (
              <button className="close-map" onClick={() => setIsExpanded(false)}>Close</button>
            )}
          </div>

          <div className="pillar-tabs" role="tablist" aria-label="Ecosystem pillars">
            {pillars.map((pillar) => (
              <button
                key={pillar.key}
                role="tab"
                aria-selected={activePillar === pillar.key}
                className={activePillar === pillar.key ? "selected" : ""}
                style={{ "--pillar": pillar.color } as React.CSSProperties}
                onClick={() => setActivePillar(pillar.key)}
              >
                {pillar.label}<span>{pillar.count}</span>
              </button>
            ))}
          </div>

          <div className="map-stage">
            <TransformWrapper
              initialScale={0.78}
              minScale={0.5}
              maxScale={4}
              centerOnInit
              limitToBounds={false}
              wheel={{ step: 0.08 }}
              doubleClick={{ step: 0.45 }}
            >
              <MapControls onExpand={() => setIsExpanded(true)} />
              <TransformComponent wrapperClass="transform-wrapper" contentClass="transform-content">
                <div className="map-artboard">
                  <Image
                    className="map-image"
                    src="/arenho-map.webp"
                    alt="Egyptian entrepreneurship ecosystem infographic showing five pillars and their organizations"
                    width={1800}
                    height={2546}
                    priority
                    unoptimized
                    draggable={false}
                  />
                  {mapOrganizations.map((org) => (
                    <button
                      key={org.id}
                      className={`org-marker ${org.pillar === activePillar ? "highlighted" : "dimmed"}`}
                      style={{
                        left: org.mapPosition.left,
                        top: org.mapPosition.top,
                        "--tone": org.tone,
                      } as React.CSSProperties}
                      onClick={() => setSelectedOrganization(org)}
                      aria-label={`View ${org.name}`}
                    >
                      <span className="marker-dot">{org.initials}</span>
                      <span className="marker-tooltip">
                        {org.name}
                        <small>{org.country}</small>
                      </span>
                    </button>
                  ))}
                </div>
              </TransformComponent>
            </TransformWrapper>

            <div className="active-pillar-card" style={{ "--pillar": active.color, "--soft": active.soft } as React.CSSProperties}>
              <span className="pillar-card-icon"><ActiveIcon size={20} /></span>
              <div><small>Selected pillar</small><strong>{active.label}</strong></div>
              <span className="pillar-total">{active.count}<small>organizations</small></span>
              <button
                aria-label={`Open ${active.label} directory`}
                onClick={() => document.getElementById("directory")?.scrollIntoView({ behavior: "smooth" })}
              >
                <ArrowUpRight size={17} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="impact-strip" aria-label="Nabil Map platform overview">
        <div><strong>05</strong><span>Core pillars</span></div>
        <div><strong>45</strong><span>Specialized pathways</span></div>
        <div><strong>38.5K+</strong><span>Mapped organizations</span></div>
        <div><strong>01</strong><span>Connected ecosystem</span></div>
      </section>

      <section className="directory-section" id="directory">
        <div className="directory-head">
          <div>
            <span className="section-index">01 / TALENT</span>
            <h2>Education organizations,<br /><em>without the endless search.</em></h2>
          </div>
          <p>
            Service 01 brings 2,168 education-focused organizations into one
            clear view. Search by name, country, or the support you need.
          </p>
        </div>

        <div className="directory-toolbar">
          <label className="search-field">
            <Search size={19} />
            <span className="sr-only">Search organizations</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search organizations, countries, services..."
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} aria-label="Clear search">
                <X size={16} />
              </button>
            )}
          </label>
          <label className="country-field">
            <Globe2 size={18} />
            <span className="sr-only">Filter by country</span>
            <select value={country} onChange={(event) => setCountry(event.target.value)}>
              {countries.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <button
            className="clear-filters"
            type="button"
            onClick={() => {
              setQuery("");
              setCountry("All countries");
              setServiceFilter("All");
            }}
          >
            <SlidersHorizontal size={17} /> Reset
          </button>
        </div>

        <div className="directory-meta">
          <div className="service-filters" role="group" aria-label="Filter by service">
            {serviceFilters.map((service) => (
              <button
                key={service}
                className={serviceFilter === service ? "active" : ""}
                onClick={() => setServiceFilter(service)}
              >
                {service}
              </button>
            ))}
          </div>
          <span>Showing <strong>{filteredOrganizations.length}</strong> featured organizations</span>
        </div>

        {filteredOrganizations.length > 0 ? (
          <div className="organization-grid">
            {filteredOrganizations.map((organization, index) => (
              <button
                className="organization-card"
                key={organization.id}
                onClick={() => setSelectedOrganization(organization)}
                style={{ "--delay": `${index * 35}ms` } as React.CSSProperties}
              >
                <div className="organization-card-top">
                  <span className="organization-logo" style={{ "--tone": organization.tone } as React.CSSProperties}>
                    {organization.initials}
                  </span>
                  <span className="card-arrow"><ArrowUpRight size={18} /></span>
                </div>
                <div className="organization-card-copy">
                  <h3>{organization.name}</h3>
                  <span className="organization-country"><MapPin size={14} /> {organization.country}</span>
                </div>
                <div className="organization-services">
                  {organization.services.slice(0, 3).map((service) => <span key={service}>{service}</span>)}
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span><Search size={24} /></span>
            <h3>No organizations match those filters</h3>
            <p>Try a broader search or reset the filters to see the featured directory.</p>
            <button onClick={() => { setQuery(""); setCountry("All countries"); setServiceFilter("All"); }}>Reset filters</button>
          </div>
        )}
      </section>

      <section className="about-section" id="about">
        <div className="about-visual" aria-hidden="true">
          <div className="orbit orbit-one"><span>Talent</span></div>
          <div className="orbit orbit-two"><span>Funding</span></div>
          <div className="orbit orbit-three"><span>Support</span></div>
          <div className="about-core"><Compass size={31} /><strong>NABIL<br />MAP</strong></div>
        </div>
        <div className="about-copy">
          <span className="section-index light">WHY THE MAP EXISTS</span>
          <h2>A clearer route through a fragmented ecosystem.</h2>
          <p>
            Founders and MSMEs should not need dozens of tabs to find reliable
            support. Nabil Map turns a complex global landscape into five
            understandable pillars and 45 specialized pathways.
          </p>
          <div className="about-points">
            <div><span>01</span><p><strong>Choose a pillar</strong>Start with the type of help your venture needs now.</p></div>
            <div><span>02</span><p><strong>Narrow the pathway</strong>Move from a broad goal to a specific service.</p></div>
            <div><span>03</span><p><strong>Meet the right organizations</strong>Compare credible ecosystem stakeholders in one place.</p></div>
          </div>
          <a href="https://www.nabilmap.com/about" target="_blank" rel="noreferrer">Read the Nabil Map story <ArrowUpRight size={17} /></a>
        </div>
      </section>

      <section className="join-banner">
        <div>
          <span><Building2 size={18} /> BUILD THE ECOSYSTEM WITH US</span>
          <h2>Put your organization on the map.</h2>
        </div>
        <p>Help founders discover your programs, services, capital, and community.</p>
        <a href="https://www.nabilmap.com/add/organization" target="_blank" rel="noreferrer">
          Add an organization <ArrowUpRight size={18} />
        </a>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#top" aria-label="Nabil Map home">
          <span className="brand-mark"><Compass size={21} /></span>
          <span>NABIL<span>MAP</span></span>
        </a>
        <p>Making entrepreneurial support easier to find, understand, and access.</p>
        <div>
          <a href="https://www.nabilmap.com/privacy" target="_blank" rel="noreferrer">Privacy</a>
          <a href="https://www.nabilmap.com/terms" target="_blank" rel="noreferrer">Terms</a>
          <span>© 2026 Nabil Map</span>
        </div>
      </footer>

      {selectedOrganization && (
        <div className="drawer-backdrop" role="presentation" onMouseDown={() => setSelectedOrganization(null)}>
          <aside
            className="organization-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="organization-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button className="drawer-close" onClick={() => setSelectedOrganization(null)} aria-label="Close organization details">
              <X size={19} />
            </button>
            <div className="drawer-brand">
              <span className="organization-logo large" style={{ "--tone": selectedOrganization.tone } as React.CSSProperties}>
                {selectedOrganization.initials}
              </span>
              <span>FEATURED ORGANIZATION</span>
            </div>
            <h2 id="organization-title">{selectedOrganization.name}</h2>
            <span className="drawer-location"><MapPin size={16} /> {selectedOrganization.country}</span>
            <p>{selectedOrganization.description}</p>
            <div className="drawer-services">
              <small>ECOSYSTEM SERVICES</small>
              <div>{selectedOrganization.services.map((service) => <span key={service}>{service}</span>)}</div>
            </div>
            <div className="drawer-note">
              <Sparkles size={18} />
              <p><strong>Why it appears here</strong>This organization supports the Education pathway within the Talent pillar.</p>
            </div>
            <a className="drawer-link" href={selectedOrganization.url} target="_blank" rel="noreferrer">
              View full Nabil Map profile <ExternalLink size={17} />
            </a>
          </aside>
        </div>
      )}
    </main>
  );
}
