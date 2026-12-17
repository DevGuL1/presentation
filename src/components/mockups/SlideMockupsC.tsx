import { useState } from 'react';
import { Check, AlertTriangle, Cpu, Layers, ShieldAlert, Sparkles } from 'lucide-react';

/* Slide 26: Full-Stack Technology Architecture */
export function TechArchitectureVisual() {
  const layers = [
    {
      name: 'Frontend & Spatial Client',
      tech: ['React 19', 'Next.js (SSR/SEO)', 'TypeScript', 'Tailwind CSS'],
      purpose: 'Sub-second catalog pages, multi-step buyer/developer dashboards, SEO complex pages.',
    },
    {
      name: 'Real-Time 3D & Mapping Engine',
      tech: ['Three.js', 'React Three Fiber', 'WebGL / WebGPU', 'GLB / Draco / KTX2', 'Mapbox / OSM / Google Maps'],
      purpose: 'Interactive 360° towers, floor slices, apartment dollhouses, walkthroughs, and clustered POI geo-maps.',
    },
    {
      name: 'Core Backend & State Locking',
      tech: ['Django', 'Django REST Framework', 'PostgreSQL + PostGIS', 'Redis', 'Celery Workers'],
      purpose: 'Transactional inventory, atomic reservation locks, geospatial queries, and async 3D mesh pipelines.',
    },
    {
      name: 'AI Advisory & Search Layer',
      tech: ['LLM API', 'RAG Pipeline', 'Vector Search (pgvector)', 'AI Tool Calling'],
      purpose: 'Multilingual (EN/KA/RU) search, 3D scene voice/text control, comparisons, and demand analytics.',
    },
    {
      name: 'Cloud Infrastructure & Security',
      tech: ['Cloud Hosting (AWS/GCP)', 'S3 Object Storage', 'Global CDN', 'Monitoring & WAF'],
      purpose: 'Edge-cached 3D GLB delivery, auto-scaling workers, encrypted KYC/payment APIs, 99.95% uptime.',
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-2.5 h-full">
      {layers.map((layer) => (
        <div
          key={layer.name}
          className="bg-white border border-slate-200 rounded-xl px-4 py-3 grid grid-cols-12 gap-4 items-center"
        >
          <div className="col-span-3">
            <div className="text-xs font-bold text-slate-900">{layer.name}</div>
          </div>
          <div className="col-span-4 flex flex-wrap gap-1.5">
            {layer.tech.map((t) => (
              <span
                key={t}
                className="font-mono text-[11px] font-medium text-sky-900 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="col-span-5 text-xs text-slate-600 leading-snug">{layer.purpose}</div>
        </div>
      ))}
    </div>
  );
}

/* Slide 27: 10-Step 3D Asset Pipeline */
export function Pipeline3DVisual() {
  const steps = [
    '01. CAD / BIM / IFC Intake',
    '02. Dimension & Scale Audit',
    '03. Topology Cleanup',
    '04. Unit Volume Extraction',
    '05. Tower Assembly & Core',
    '06. PostgreSQL Unit ID Bind',
    '07. Draco + KTX2 Compress',
    '08. Mobile FPS & LOD Check',
    '09. Staging QA Approval',
    '10. CDN Publish & Sync',
  ];

  return (
    <div className="flex flex-col justify-between h-full gap-3">
      <div className="grid grid-cols-5 gap-2.5">
        {steps.map((s) => (
          <div
            key={s}
            className="bg-white border border-slate-200 rounded-lg p-3 text-xs font-semibold text-slate-900 flex items-center"
          >
            {s}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-3 flex-1">
        <div className="bg-white border border-slate-200 rounded-xl p-4 text-xs space-y-2">
          <div className="font-bold text-slate-900 flex items-center gap-1.5">
            <Cpu className="w-4 h-4 text-sky-600" />
            <span>What Is Automated</span>
          </div>
          <ul className="space-y-1 text-slate-600">
            <li>· IFC / glTF conversion & mesh decimation</li>
            <li>· Draco geometry & KTX2 texture compression (75% size cut)</li>
            <li>· LOD generation (High Desktop / Light Mobile)</li>
            <li>· Automated Unit-ID bounding box verification</li>
          </ul>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 text-xs space-y-2">
          <div className="font-bold text-slate-900 flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-sky-600" />
            <span>Where 3D Specialists Lead</span>
          </div>
          <ul className="space-y-1 text-slate-600">
            <li>· Fixing broken BIM/DWG exports from developers</li>
            <li>· Crafting architectural lighting bakes & PBR materials</li>
            <li>· Ensuring strict 1:1 metric CAD accuracy</li>
            <li>· Staging realistic furniture & exterior landscaping</li>
          </ul>
        </div>

        <div className="bg-slate-900 text-white rounded-xl p-4 text-xs space-y-2">
          <div className="font-bold text-sky-300 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" />
            <span>AI Scope & Guardrails</span>
          </div>
          <ul className="space-y-1 text-slate-300">
            <li>· <strong className="text-white">AI Can:</strong> Generate conceptual interior styles, auto-tag rooms, assist texture upscaling.</li>
            <li>· <strong className="text-white">AI Limits:</strong> Never used to invent structural walls or dimensions—certified CAD/BIM remains source of truth.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

/* Slide 28: 8-Stream Business Model */
export function BusinessModelVisual() {
  const streams = [
    { name: '1. Developer Monthly SaaS', pro: 'Predictable recurring ARR ($490–$2,500/mo)', limit: 'Requires steady builder onboarding' },
    { name: '2. Premium Featured Listings', pro: 'High-margin homepage & map boost', limit: 'Capped slots to preserve UX trust' },
    { name: '3. 3D Twin Onboarding Service', pro: 'Covers modeling capex + 35% service margin', limit: 'Production capacity scaling' },
    { name: '4. Digital Sales Commission', pro: '0.5%–1.5% upside on verified bookings', limit: 'Longer attribution & legal escrow cycle' },
    { name: '5. Qualified Lead Generation', pro: 'High-intent CPL for pre-3D projects', limit: 'Lower margin than direct bookings' },
    { name: '6. AI Sales Assistant Add-On', pro: '24/7 multilingual conversion uplift', limit: 'Token inference cost governance' },
    { name: '7. Enterprise Developer Suites', pro: 'Multi-complex CRM, ERP & analytics bundles', limit: 'Longer B2B procurement cycles' },
    { name: '8. White-Label Licensing', pro: 'International PropTech expansion without ops load', limit: 'Dedicated support SLA needed' },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 h-full">
      {streams.map((s) => (
        <div key={s.name} className="bg-white border border-slate-200 rounded-xl p-3 flex flex-col justify-between text-xs">
          <div className="font-bold text-slate-900">{s.name}</div>
          <div className="mt-1.5 grid grid-cols-2 gap-2 pt-1.5 border-t border-slate-100">
            <div>
              <span className="text-emerald-700 font-semibold">Strength: </span>
              <span className="text-slate-600">{s.pro}</span>
            </div>
            <div>
              <span className="text-amber-700 font-semibold">Constraint: </span>
              <span className="text-slate-600">{s.limit}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* Slide 29: Competitive Advantage Matrix */
export function CompetitiveMatrixVisual() {
  const rows = [
    { cap: 'Interactive 3D Building & 360° Orbit', atrium: 'Full WebGL Twin', homesrf: 'Static Renders', devsite: 'Rare / Flash-era' },
    { cap: 'Visual Floor & Real-Time Unit Selection', atrium: 'Live G/Y/R Mesh', homesrf: 'Table / List Only', devsite: '2D Image Map' },
    { cap: 'Full 3D Apartment Dollhouse & Walkthrough', atrium: 'Interactive 6-Mode', homesrf: 'None', devsite: 'External Video' },
    { cap: '2D CAD & 3D Model Synchronized Toggle', atrium: 'Instant Sync', homesrf: 'Static JPEG Plan', devsite: 'PDF Download' },
    { cap: 'Multilingual AI Advisor & 3D Co-Pilot', atrium: 'EN / KA / RU RAG', homesrf: 'Basic Form', devsite: 'Call Center Only' },
    { cap: 'AI Apartment Comparison & Pros/Cons', atrium: 'Side-by-Side AI', homesrf: 'Manual Tabs', devsite: 'None' },
    { cap: 'Developer Inventory & 3D Studio Sync', atrium: 'Real-Time Locks', homesrf: 'Delayed Feed', devsite: 'Manual CRM' },
    { cap: 'End-to-End Online Booking & Dashboard', atrium: '8-Step Digital Hold', homesrf: 'Lead Redirect', devsite: 'Offline Paper' },
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden h-full flex flex-col">
      <table className="w-full text-xs text-left border-collapse flex-1">
        <thead>
          <tr className="bg-slate-900 text-white">
            <th className="py-2.5 px-4 font-semibold">Platform Capability</th>
            <th className="py-2.5 px-4 font-bold text-sky-300 bg-sky-950">ATRIUM 3D (Ours)</th>
            <th className="py-2.5 px-4 font-medium text-slate-300">Legacy Portals (HomesRF-style)</th>
            <th className="py-2.5 px-4 font-medium text-slate-300">Single Developer Sites</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {rows.map((r) => (
            <tr key={r.cap} className="hover:bg-slate-50">
              <td className="py-2 px-4 font-semibold text-slate-900">{r.cap}</td>
              <td className="py-2 px-4 font-bold text-emerald-800 bg-sky-50/70">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  {r.atrium}
                </span>
              </td>
              <td className="py-2 px-4 text-slate-600">{r.homesrf}</td>
              <td className="py-2 px-4 text-slate-600">{r.devsite}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* Slide 30: Interactive 6-Phase Roadmap */
export function DevelopmentPhasesVisual() {
  const [selectedPhase, setSelectedPhase] = useState<number>(3);

  const phases = [
    {
      num: 1,
      title: 'Phase 1: Core Platform Foundation',
      duration: 'Months 1–2',
      cost: '$28k – $38k',
      goal: 'Launch SEO-ready discovery portal, auth, search, interactive city map, and admin core.',
      features: 'Homepage, Auth, Complex Catalog, Multi-Filter Search, Mapbox/OSM Layers, Base Admin.',
      tech: 'Next.js, TypeScript, Django, PostgreSQL/PostGIS, Mapbox.',
      team: '1 Tech Lead, 1 Frontend, 1 Backend, 1 UI/UX Designer, 0.5 QA.',
      challenge: 'Sub-second geospatial clustering across thousands of units.',
      outcome: 'Live searchable property marketplace ready for initial complex listings.',
    },
    {
      num: 2,
      title: 'Phase 2: Developer & Inventory Suite',
      duration: 'Months 3–4',
      cost: '$26k – $36k',
      goal: 'Equip developers with real-time building, floor, unit, pricing, and 2D CAD management.',
      features: 'Developer Portal, Building/Floor hierarchy, Bulk Pricing, 2D SVG Blueprints, Live Statuses.',
      tech: 'DRF, Redis locks, Interactive SVG CAD viewer, Celery workers.',
      team: '1 Frontend, 1 Backend, 1 UI/UX Designer, 0.5 QA.',
      challenge: 'Clean synchronization with external developer ERP/CRM spreadsheets.',
      outcome: 'Self-serve B2B onboarding and accurate real-time apartment inventory.',
    },
    {
      num: 3,
      title: 'Phase 3: Interactive 3D Engine',
      duration: 'Months 5–7',
      cost: '$48k – $68k',
      goal: 'Deploy interactive 3D buildings, floor slices, 3D apartment dollhouses, and walkthroughs.',
      features: '360° 3D Towers, Color-Coded Units, Floor Selector, Dollhouse, Virtual Walkthrough, 3D Studio.',
      tech: 'Three.js, React Three Fiber, GLB/Draco/KTX2, S3 + CDN.',
      team: '1 Senior WebGL Engineer, 2 3D Architectural Artists, 1 Backend, 1 QA.',
      challenge: 'Achieving 60 FPS and <10 MB mobile bundle size without sacrificing CAD accuracy.',
      outcome: 'Flagship 3D spatial differentiator operational across pilot complexes.',
    },
    {
      num: 4,
      title: 'Phase 4: AI Advisory & 3D Co-Pilot',
      duration: 'Months 8–9',
      cost: '$32k – $46k',
      goal: 'Integrate multilingual RAG search, 3D scene tool-calling, and AI unit comparisons.',
      features: 'EN/KA/RU AI Chat, NL Search, AI Recommendations, Comparison Engine, 3D Camera Control.',
      tech: 'LLM API, pgvector RAG, Function/Tool Calling, Redis cache.',
      team: '1 AI/ML Engineer, 1 Backend, 1 Frontend, 0.5 QA.',
      challenge: 'Zero price/availability hallucinations and low-latency multilingual responses.',
      outcome: '24/7 AI consultant driving qualified buyer matches and 3D tours.',
    },
    {
      num: 5,
      title: 'Phase 5: Booking, Payments & Buyer UX',
      duration: 'Months 10–11',
      cost: '$30k – $42k',
      goal: 'Complete end-to-end digital reservation, escrow deposits, buyer dashboard, and alerts.',
      features: 'Customer Dashboard, Saved Units, 8-Step Reservation, Document Vault, Payment Rail, Alerts.',
      tech: 'Stripe/Local Bank Payment APIs, E-Sign, WebSockets, Email/SMS.',
      team: '1 Full-Stack, 1 Security/Payments Backend, 1 UI/UX, 1 QA.',
      challenge: 'Atomic double-booking prevention and local statutory KYC/registry alignment.',
      outcome: 'Transactional revenue-generating ecosystem from search to deposit.',
    },
    {
      num: 6,
      title: 'Phase 6: Scale, AI Interior, VR & Mobile',
      duration: 'Months 12–14',
      cost: '$55k – $85k+',
      goal: 'Expand enterprise capabilities with AI analytics, interior staging, VR, and native mobile apps.',
      features: 'AI Developer Analytics, AI Interior Designer, WebXR VR, Bank Mortgage APIs, iOS/Android.',
      tech: 'Image Gen / Diffusion API, WebXR, React Native, Kubernetes Auto-Scale.',
      team: '1 Mobile Lead, 1 AI Engineer, 1 WebGL Specialist, 1 DevOps.',
      challenge: 'Cross-platform AR/VR consistency and high-traffic enterprise multi-city scaling.',
      outcome: 'Market-leading international PropTech platform.',
    },
  ];

  const active = phases.find((p) => p.num === selectedPhase) ?? phases[2];

  return (
    <div className="flex flex-col gap-3 h-full">
      <div className="grid grid-cols-6 gap-2">
        {phases.map((p) => (
          <button
            key={p.num}
            type="button"
            onClick={() => setSelectedPhase(p.num)}
            className={`p-2.5 rounded-lg border text-left transition-colors ${
              p.num === selectedPhase
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <div className="font-mono text-[10px] text-sky-400 font-semibold">{p.duration}</div>
            <div className="mt-0.5 text-xs font-bold leading-tight">Phase {p.num}</div>
            <div className={`mt-1 font-mono tabular-nums text-[10px] ${p.num === selectedPhase ? 'text-slate-300' : 'text-slate-500'}`}>
              {p.cost}
            </div>
          </button>
        ))}
      </div>

      <div className="flex-1 bg-white border border-slate-200 rounded-xl p-4 grid grid-cols-12 gap-4 text-xs">
        <div className="col-span-7 flex flex-col justify-between">
          <div>
            <div className="text-sm font-bold text-slate-900">{active.title}</div>
            <p className="mt-1 text-slate-600">{active.goal}</p>
            <div className="mt-3 space-y-2">
              <div><strong className="text-slate-900">Deliverables:</strong> <span className="text-slate-700">{active.features}</span></div>
              <div><strong className="text-slate-900">Tech Stack:</strong> <span className="font-mono text-sky-800">{active.tech}</span></div>
              <div><strong className="text-slate-900">Specialists:</strong> <span className="text-slate-700">{active.team}</span></div>
            </div>
          </div>
          <div className="pt-2 border-t border-slate-100 text-emerald-800 font-semibold">
            Milestone Outcome: {active.outcome}
          </div>
        </div>

        <div className="col-span-5 bg-slate-50 border border-slate-200 rounded-lg p-3.5 flex flex-col justify-between">
          <div className="space-y-2.5">
            <div>
              <div className="text-slate-500">Timeline</div>
              <div className="font-mono tabular-nums font-bold text-slate-900 text-sm">{active.duration}</div>
            </div>
            <div>
              <div className="text-slate-500">Estimated Phase Budget</div>
              <div className="font-mono tabular-nums font-bold text-sky-700 text-sm">{active.cost}</div>
            </div>
            <div>
              <div className="text-slate-500">Key Engineering Risk</div>
              <div className="text-slate-800 mt-0.5">{active.challenge}</div>
            </div>
          </div>
          <div className="text-[11px] text-slate-500">Click any Phase 1–6 tab above to inspect scope.</div>
        </div>
      </div>
    </div>
  );
}

/* Slide 31: MVP / Professional / Enterprise Budget Scenarios */
export function BudgetScenariosVisual() {
  const tiers = [
    {
      name: 'MVP Scenario',
      audience: 'Market validation & pilot launch',
      devBudget: '$65,000 – $95,000',
      timeline: '3 – 4 Months',
      team: '4–5 Specialists (PM, FE, BE, UI/UX, 1 3D Artist)',
      modeling3d: '$1,200 – $2,000 / complex (2 pilot complexes)',
      aiApi: '$150 – $400 / month',
      hosting: '$250 – $450 / month',
      support: '$1,800 / month',
      scope: 'Catalog, geo-map, 2D CAD viewer, 1–2 pilot 3D towers, baseline AI search.',
      complexity: 'Moderate · Focused Core',
      featured: false,
    },
    {
      name: 'Professional Scenario',
      audience: 'Full commercial platform (3D + AI + Booking)',
      devBudget: '$165,000 – $240,000',
      timeline: '7 – 9 Months',
      team: '7–9 Specialists (+ WebGL Eng, AI/RAG Eng, QA)',
      modeling3d: '$1,000 – $1,600 / complex (10–25 complexes)',
      aiApi: '$600 – $1,800 / month',
      hosting: '$800 – $1,600 / month',
      support: '$4,200 / month',
      scope: 'Full 3D building + dollhouse + walkthroughs, EN/KA/RU AI co-pilot, online booking, portals.',
      complexity: 'High · Full 3D & AI Stack',
      featured: true,
    },
    {
      name: 'Enterprise Scenario',
      audience: 'Multi-city scale, VR, AI Interior & Mobile Apps',
      devBudget: '$350,000 – $520,000+',
      timeline: '12 – 15 Months',
      team: '12+ Specialists (+ DevOps, Mobile, Automated BIM)',
      modeling3d: 'In-house 3D studio / $750 per complex at volume',
      aiApi: '$2,500 – $6,000 / month',
      hosting: '$2,500 – $5,500 / month',
      support: '$8,500+ / month (24/7 SLA)',
      scope: 'Multi-region white-label, automated BIM pipeline, AI interior gen, WebXR VR, native iOS/Android.',
      complexity: 'Very High · Enterprise Scale',
      featured: false,
    },
  ];

  return (
    <div className="flex flex-col justify-between h-full gap-3">
      <div className="grid grid-cols-3 gap-4 flex-1">
        {tiers.map((t) => (
          <div
            key={t.name}
            className={`rounded-xl border p-4 flex flex-col justify-between text-xs ${
              t.featured
                ? 'bg-slate-900 text-white border-sky-500 ring-2 ring-sky-500/30'
                : 'bg-white text-slate-900 border-slate-200'
            }`}
          >
            <div>
              <div className={`text-sm font-bold ${t.featured ? 'text-sky-300' : 'text-slate-900'}`}>
                {t.name}
              </div>
              <div className={`text-[11px] mt-0.5 ${t.featured ? 'text-slate-300' : 'text-slate-500'}`}>
                {t.audience}
              </div>
              <div className="mt-3 text-xl font-bold font-mono tabular-nums">{t.devBudget}</div>
              <div className={`text-[11px] font-mono ${t.featured ? 'text-slate-300' : 'text-slate-500'}`}>
                Est. Build Window: {t.timeline}
              </div>

              <div className={`mt-3 pt-3 border-t space-y-2 ${t.featured ? 'border-slate-800 text-slate-200' : 'border-slate-100 text-slate-700'}`}>
                <div><strong>Team:</strong> {t.team}</div>
                <div><strong>3D Assets:</strong> {t.modeling3d}</div>
                <div><strong>AI APIs:</strong> <span className="font-mono">{t.aiApi}</span></div>
                <div><strong>Cloud/CDN:</strong> <span className="font-mono">{t.hosting}</span></div>
                <div><strong>Maintenance:</strong> <span className="font-mono">{t.support}</span></div>
                <div className={`pt-2 border-t ${t.featured ? 'border-slate-800 text-slate-300' : 'border-slate-100 text-slate-600'}`}>
                  <strong>Included Scope:</strong> {t.scope}
                </div>
              </div>
            </div>

            <div className={`mt-3 pt-2 border-t text-[11px] font-semibold ${t.featured ? 'border-slate-800 text-emerald-300' : 'border-slate-100 text-slate-600'}`}>
              Complexity: {t.complexity}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-100 border border-slate-200 rounded-lg px-4 py-2 text-[11px] text-slate-600">
        <strong>Assumptions:</strong> Indicative estimates based on blended senior engineering rates ($45–$75/hr). 3D asset fees scale linearly with complex count and are offset via developer onboarding packages.
      </div>
    </div>
  );
}

/* Slide 32: Risk Matrix & Future Horizon */
export function RisksAndFutureVisual() {
  const [view, setView] = useState<'risks' | 'future'>('risks');

  const risks = [
    { risk: '3D Modeling Complexity', fix: 'Modular template library + BIM/IFC ingestion automation.' },
    { risk: 'Architectural Accuracy', fix: 'Mandatory CAD vs. GLB overlay QA & legal dimension disclaimers.' },
    { risk: 'Mobile Performance Drops', fix: 'Draco/KTX2 compression (<10 MB), LODs & adaptive pixel ratio.' },
    { risk: 'AI Hallucinations', fix: 'Strict RAG + PostgreSQL tool-calling; zero free-form price generation.' },
    { risk: 'Inventory Desync / Double Booking', fix: 'Redis atomic hold locks + webhook/ERP bidirectional sync.' },
    { risk: 'Developer Adoption Friction', fix: 'Turnkey 3D onboarding service + white-glove data import.' },
    { risk: 'Security & Payment Fraud', fix: 'PCI-DSS payment gateways, RBAC, 2FA KYC & encrypted vaults.' },
    { risk: 'Cloud / GPU / AI Cost Spikes', fix: 'CDN caching of static GLBs + semantic AI response caching.' },
    { risk: 'Regulatory & Legal Compliance', fix: 'Escrow-aligned deposit terms & statutory notary handover workflow.' },
  ];

  const future = [
    { name: 'AI Interior Style Generation', horizon: 'Near-Term (6–9 mo)', desc: 'Real-time photorealistic room restyling anchored to floorplan geometry.' },
    { name: 'Sun & Shadow Daylight Simulator', horizon: 'Near-Term (6–9 mo)', desc: 'Accurate seasonal solar trajectory showing morning/evening light per window.' },
    { name: 'Window View Panorama Projection', horizon: 'Near-Term (9–12 mo)', desc: 'Drone-captured 360° altitude views mapped to exact floor elevations.' },
    { name: 'AI Voice Tour Guide', horizon: 'Near-Term (9–12 mo)', desc: 'Conversational audio walkthrough answering spatial questions hands-free.' },
    { name: 'WebXR VR Headsets', horizon: 'Mid-Term (12–15 mo)', desc: 'Immersive 1:1 scale apartment inspection in Meta Quest & Apple Vision.' },
    { name: 'Mobile AR Site Placement', horizon: 'Long-Term (15–18 mo)', desc: 'ARKit/ARCore tabletop 3D tower projection and on-site overlay.' },
    { name: 'Digital Twin Smart Telemetry', horizon: 'Long-Term (18+ mo)', desc: 'Post-handover IoT energy, HVAC, and building maintenance integration.' },
    { name: 'AI Automated Valuation (AVM)', horizon: 'Mid-Term (12–15 mo)', desc: 'Real-time resale & rental yield forecasting per unit and floor.' },
  ];

  return (
    <div className="flex flex-col gap-3 h-full">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-lg text-xs">
          <button
            type="button"
            onClick={() => setView('risks')}
            className={`px-3 py-1.5 rounded-md font-semibold flex items-center gap-1.5 ${
              view === 'risks' ? 'bg-sky-600 text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Key Risks & Mitigations (9)</span>
          </button>
          <button
            type="button"
            onClick={() => setView('future')}
            className={`px-3 py-1.5 rounded-md font-semibold flex items-center gap-1.5 ${
              view === 'future' ? 'bg-sky-600 text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Future Spatial Horizon (8)</span>
          </button>
        </div>
        <span className="text-xs text-slate-400">Toggle view to inspect governance vs. R&amp;D roadmap</span>
      </div>

      {view === 'risks' ? (
        <div className="grid grid-cols-3 gap-3 flex-1">
          {risks.map((r) => (
            <div key={r.risk} className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 flex flex-col justify-between text-xs">
              <div className="flex items-center gap-2 font-bold text-amber-300">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                <span>{r.risk}</span>
              </div>
              <div className="mt-2 text-slate-300 leading-relaxed">
                <strong className="text-emerald-400">Mitigation: </strong>
                {r.fix}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-3 flex-1">
          {future.map((f) => (
            <div key={f.name} className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 flex flex-col justify-between text-xs">
              <div>
                <div className="font-mono text-[10px] text-sky-400 font-semibold">{f.horizon}</div>
                <div className="mt-1 font-bold text-white">{f.name}</div>
              </div>
              <div className="mt-2 text-slate-300 text-[11px] leading-relaxed">{f.desc}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
