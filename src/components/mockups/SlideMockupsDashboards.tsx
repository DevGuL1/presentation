import { useState } from 'react';
import { HERO_COMPLEX_IMG, MOCK_APARTMENTS, WALKTHROUGH_LIVING_IMG } from '../../data/mockRealEstate';
import {
  Bell,
  Box,
  Building2,
  CheckCircle2,
  FileCheck,
  Heart,
  LayoutDashboard,
  Lock,
  Mail,
  MessageCircle,
  Shield,
  Smartphone,
  Upload,
  Users,
} from 'lucide-react';

/* Slide 19: Customer Personal Dashboard */
export function CustomerDashboardMockup() {
  const [activeNav, setActiveNav] = useState('Overview');
  const navItems = [
    'Overview',
    'Saved Units',
    'Recently Viewed',
    'Comparisons',
    'Reservations',
    'Documents',
    'AI Picks',
    'Notifications',
    'Profile & Security',
  ];

  return (
    <div className="grid grid-cols-12 h-full bg-white border border-slate-200 rounded-xl overflow-hidden">
      {/* Sidebar */}
      <div className="col-span-3 bg-slate-900 text-slate-300 p-3 flex flex-col justify-between text-xs">
        <div>
          <div className="px-2.5 py-2 text-white font-bold tracking-tight border-b border-slate-800 mb-2">
            Buyer Workspace
          </div>
          <div className="space-y-0.5">
            {navItems.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setActiveNav(item)}
                className={`w-full text-left px-2.5 py-1.5 rounded-md transition-colors ${
                  activeNav === item
                    ? 'bg-sky-600 text-white font-semibold'
                    : 'hover:bg-slate-800 hover:text-white'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="px-2.5 pt-2 border-t border-slate-800 text-[11px] text-slate-400">
          Verified KYC · 2FA Active
        </div>
      </div>

      {/* Main SaaS Content */}
      <div className="col-span-9 p-4 bg-slate-50 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500">Customer Portal · {activeNav}</div>
            <div className="text-sm font-bold text-slate-900">Nino Beridze — Active Acquisition</div>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold">
            Resume 3D Tour
          </div>
        </div>

        {/* Metrics Row */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: 'Active Reservation', val: 'Apt 1204', sub: '38h hold remaining' },
            { label: 'Saved Apartments', val: '6 Units', sub: '2 price drops' },
            { label: 'Signed Documents', val: '2 / 3', sub: 'SPA awaiting review' },
            { label: 'AI Match Score', val: '3 New', sub: 'Saburtalo · ≤ 100 m²' },
          ].map((m) => (
            <div key={m.label} className="bg-white border border-slate-200 rounded-lg p-3">
              <div className="text-[11px] text-slate-500">{m.label}</div>
              <div className="mt-1 text-base font-bold font-mono tabular-nums text-slate-900">{m.val}</div>
              <div className="mt-0.5 text-[11px] text-sky-700">{m.sub}</div>
            </div>
          ))}
        </div>

        {/* Active Reservation & Document Tracker */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white border border-slate-200 rounded-lg p-3 text-xs space-y-2">
            <div className="font-bold text-slate-900 flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5 text-sky-600" />
              <span>Reserved Property</span>
            </div>
            <div className="flex items-center justify-between pt-1">
              <div>
                <div className="font-semibold text-slate-900">Apt 1204 · Atrium Saburtalo</div>
                <div className="text-slate-500">Floor 12 · 94.6 m² · South View</div>
              </div>
              <div className="font-mono tabular-nums font-bold text-slate-900">$168,400</div>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-emerald-600 h-full w-3/4" />
            </div>
            <div className="text-[11px] text-slate-500">75% Onboarding Complete · Next: Final SPA Sign-Off</div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-3 text-xs space-y-2">
            <div className="font-bold text-slate-900 flex items-center gap-1.5">
              <FileCheck className="w-3.5 h-3.5 text-sky-600" />
              <span>Document & Alert Feed</span>
            </div>
            <div className="space-y-1.5 text-[11px]">
              <div className="flex justify-between text-slate-700">
                <span>Reservation Agreement #4821</span>
                <span className="font-semibold text-emerald-700">Signed</span>
              </div>
              <div className="flex justify-between text-slate-700">
                <span>2D Certified CAD Annex</span>
                <span className="font-semibold text-emerald-700">Verified</span>
              </div>
              <div className="flex justify-between text-slate-700">
                <span>Escrow Deposit Receipt ($1,500)</span>
                <span className="font-semibold text-sky-700">Cleared</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Slide 20: Developer Portal & 3D Asset Studio */
export function DeveloperPortalMockup() {
  const [selectedTab, setSelectedTab] = useState<'inventory' | '3d-studio'>('3d-studio');

  return (
    <div className="flex flex-col h-full bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="px-4 py-2.5 border-b border-slate-200 bg-slate-900 text-white flex items-center justify-between text-xs">
        <div className="flex items-center gap-3">
          <Building2 className="w-4 h-4 text-sky-400" />
          <span className="font-bold">Developer Command Portal · Axis Architecture Group</span>
        </div>
        <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-lg">
          <button
            type="button"
            onClick={() => setSelectedTab('3d-studio')}
            className={`px-2.5 py-1 rounded-md font-medium ${
              selectedTab === '3d-studio' ? 'bg-sky-600 text-white' : 'text-slate-300'
            }`}
          >
            3D Asset Studio
          </button>
          <button
            type="button"
            onClick={() => setSelectedTab('inventory')}
            className={`px-2.5 py-1 rounded-md font-medium ${
              selectedTab === 'inventory' ? 'bg-sky-600 text-white' : 'text-slate-300'
            }`}
          >
            Inventory & Pricing
          </button>
        </div>
      </div>

      {selectedTab === '3d-studio' ? (
        <div className="flex-1 grid grid-cols-12 gap-4 p-4 bg-slate-50 min-h-0">
          <div className="col-span-7 bg-white border border-slate-200 rounded-lg p-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-bold text-slate-900">GLB / BIM Ingestion & Mesh Binding</span>
                <span className="font-mono text-emerald-700 font-semibold">Draco Compressed · 4.2 MB</span>
              </div>
              <div className="border-2 border-dashed border-slate-300 rounded-lg p-4 text-center bg-slate-50">
                <Upload className="w-5 h-5 text-sky-600 mx-auto mb-1" />
                <div className="text-xs font-semibold text-slate-900">
                  Tower_A_Saburtalo_v4.glb · Auto-Validated
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  12 Floors · 48 Apartment Volumes · 48 CAD SVGs Linked
                </div>
              </div>
            </div>

            <div className="mt-3 space-y-1.5 text-xs">
              <div className="font-semibold text-slate-900">Mesh-to-Database Sync Checks</div>
              {[
                { label: 'Unit ID mesh tags (A_1201..A_1204) matched to PostgreSQL', ok: true },
                { label: 'KTX2 texture budget under 10 MB mobile threshold', ok: true },
                { label: '2D CAD vector area variance < 0.2% vs BIM source', ok: true },
              ].map((chk) => (
                <div key={chk.label} className="flex items-center gap-2 text-[11px] text-slate-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{chk.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-5 bg-white border border-slate-200 rounded-lg p-3 flex flex-col justify-between text-xs">
            <div>
              <div className="font-bold text-slate-900 mb-2">Developer Capabilities</div>
              <div className="grid grid-cols-2 gap-2">
                {[
                  'Add Complexes',
                  'Manage Towers',
                  'Floor Matrix',
                  'Bulk Pricing',
                  '2D Plan Upload',
                  '3D Model Upload',
                  'Hold Approvals',
                  'Sales Analytics',
                ].map((cap) => (
                  <div key={cap} className="p-2 rounded-md bg-slate-50 border border-slate-200 font-medium text-slate-800">
                    {cap}
                  </div>
                ))}
              </div>
            </div>
            <div className="pt-2 border-t border-slate-100 flex justify-between items-center">
              <span className="text-slate-500">Monthly Absorption</span>
              <span className="font-mono tabular-nums font-bold text-emerald-700">+18 Units ($2.6M)</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 p-4 bg-slate-50 overflow-auto">
          <table className="w-full text-xs text-left bg-white border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-600 border-b border-slate-200">
              <tr>
                <th className="py-2 px-3">Unit</th>
                <th className="py-2 px-3">Tower / Floor</th>
                <th className="py-2 px-3">Area</th>
                <th className="py-2 px-3">Price</th>
                <th className="py-2 px-3">2D / 3D</th>
                <th className="py-2 px-3">Live Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_APARTMENTS.slice(0, 5).map((u) => (
                <tr key={u.id}>
                  <td className="py-2 px-3 font-bold text-slate-900">{u.unitNumber}</td>
                  <td className="py-2 px-3 text-slate-700">{u.tower} · F{u.floor}</td>
                  <td className="py-2 px-3 font-mono tabular-nums">{u.areaSqm} m²</td>
                  <td className="py-2 px-3 font-mono tabular-nums font-semibold">${u.priceUsd.toLocaleString()}</td>
                  <td className="py-2 px-3 text-sky-700 font-medium">CAD + GLB Linked</td>
                  <td className="py-2 px-3 capitalize font-semibold">{u.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/* Slide 21: Central Admin Governance Console */
export function AdminConsoleMockup() {
  const modules = [
    { icon: Users, title: 'Users & RBAC', detail: '14,820 buyers · 42 roles & permission policies' },
    { icon: Building2, title: 'Developer Onboarding', detail: '28 verified builders · KYB & license checks' },
    { icon: CheckCircle2, title: 'Project Approval Queue', detail: '4 complexes pending compliance sign-off' },
    { icon: Box, title: '3D Model QA Engine', detail: 'Polygon budget, Draco & CAD alignment audit' },
    { icon: MessageCircle, title: 'AI Configuration', detail: 'RAG thresholds, system prompts & EN/KA/RU safety' },
    { icon: Lock, title: 'Bookings & Escrow', detail: '$4.2M active escrow holds · Zero double-bookings' },
    { icon: LayoutDashboard, title: 'CMS & SEO Control', detail: 'Structured Schema.org, dynamic sitemaps, meta' },
    { icon: Shield, title: 'Security Monitoring', detail: 'SOC2 audit logs, WAF rate limits, anomaly alerts' },
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 h-full flex flex-col justify-between">
      <div className="flex items-center justify-between pb-3 border-b border-slate-200 text-xs">
        <span className="font-bold text-slate-900">Super-Admin Governance & Operations Control Plane</span>
        <span className="font-mono text-slate-500">Multi-Tenant · Audit Logged</span>
      </div>

      <div className="grid grid-cols-4 gap-3 my-auto py-3">
        {modules.map((m) => {
          const Icon = m.icon;
          return (
            <div key={m.title} className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col justify-between">
              <Icon className="w-4 h-4 text-sky-700" />
              <div className="mt-2">
                <div className="text-xs font-bold text-slate-900">{m.title}</div>
                <div className="mt-1 text-[11px] text-slate-600 leading-snug">{m.detail}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="pt-3 border-t border-slate-200 grid grid-cols-3 gap-4 text-xs">
        <div>
          <span className="text-slate-500">Pending 3D QA Approvals: </span>
          <span className="font-mono tabular-nums font-bold text-amber-700">3 Towers</span>
        </div>
        <div>
          <span className="text-slate-500">Platform Uptime SLA: </span>
          <span className="font-mono tabular-nums font-bold text-emerald-700">99.95%</span>
        </div>
        <div>
          <span className="text-slate-500">Escrow Reconciliation: </span>
          <span className="font-mono tabular-nums font-bold text-slate-900">Daily Automated</span>
        </div>
      </div>
    </div>
  );
}

/* Slide 22: AI Analytics & Demand Intelligence */
export function AiAnalyticsMockup() {
  const floorDemand = [
    { band: 'Floors 1–4', views: 38, conversion: '1.8%' },
    { band: 'Floors 5–9', views: 64, conversion: '3.1%' },
    { band: 'Floors 10–14', views: 92, conversion: '4.9%' },
    { band: 'Floors 15+', views: 78, conversion: '4.2%' },
  ];

  return (
    <div className="grid grid-cols-12 gap-4 h-full">
      <div className="col-span-7 bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
        <div>
          <div className="text-xs font-bold text-slate-900">
            Floor Elevation Demand & 3D Engagement Telemetry
          </div>
          <div className="mt-3 space-y-3">
            {floorDemand.map((row) => (
              <div key={row.band} className="text-xs">
                <div className="flex justify-between mb-1">
                  <span className="font-medium text-slate-800">{row.band}</span>
                  <span className="font-mono tabular-nums text-slate-600">
                    {row.views}% interest · {row.conversion} booking conv.
                  </span>
                </div>
                <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-sky-600 rounded-full"
                    style={{ width: `${row.views}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 pt-3 border-t border-slate-100 text-xs">
          <div>
            <div className="text-slate-500">Avg. 3D Dwell Time</div>
            <div className="font-mono tabular-nums text-base font-bold text-slate-900">4m 18s</div>
          </div>
          <div>
            <div className="text-slate-500">3D-to-Book Lift</div>
            <div className="font-mono tabular-nums text-base font-bold text-emerald-700">2.8× Higher</div>
          </div>
          <div>
            <div className="text-slate-500">Top Searched Area</div>
            <div className="font-mono tabular-nums text-base font-bold text-slate-900">75–95 m²</div>
          </div>
        </div>
      </div>

      <div className="col-span-5 bg-slate-900 text-white rounded-xl p-4 flex flex-col justify-between text-xs">
        <div>
          <div className="text-sky-400 font-semibold">AI Pricing & Absorption Insights</div>
          <div className="mt-3 space-y-2.5 text-slate-300">
            <div className="p-2.5 rounded-lg bg-slate-800 border border-slate-700">
              <strong className="text-white">High Unmet Demand:</strong> 310 weekly AI searches request 3-room South-facing units under $175k in Saburtalo.
            </div>
            <div className="p-2.5 rounded-lg bg-slate-800 border border-slate-700">
              <strong className="text-white">Dynamic Price Signal:</strong> Floors 10–14 show 2.4× faster hold conversion; +3.5% elevation premium supported.
            </div>
            <div className="p-2.5 rounded-lg bg-slate-800 border border-slate-700">
              <strong className="text-white">Drop-off Alert:</strong> Units lacking 3D dollhouse staging convert 44% slower than fully staged twins.
            </div>
          </div>
        </div>
        <div className="text-[11px] text-slate-400 border-t border-slate-800 pt-2">
          Powered by Clickstream + 3D Camera Telemetry + AI Search Logs
        </div>
      </div>
    </div>
  );
}

/* Slide 24: Notifications & Mobile Experience Mockup */
export function NotificationsAndMobileMockup() {
  return (
    <div className="grid grid-cols-12 gap-5 h-full items-stretch">
      {/* Left: Omnichannel Notification Engine */}
      <div className="col-span-6 bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-slate-900 mb-3">
            <Bell className="w-4 h-4 text-sky-600" />
            <span>Event-Driven Omnichannel Notification Engine</span>
          </div>
          <div className="space-y-2 text-xs">
            {[
              { event: 'New 3D Complex Launch', detail: 'Matching saved filter: Saburtalo · 3 Rooms', channel: 'Push + Email' },
              { event: 'Price Reduction Alert', detail: 'Apt 1204 dropped -$4,200 (-2.4%)', channel: 'SMS + Push' },
              { event: 'Reservation Confirmed', detail: '48-hour atomic hold #4821 active', channel: 'Email + In-App' },
              { event: 'Hold Expiry Warning', detail: '4 hours left before unit release', channel: 'SMS + Push' },
              { event: 'Developer Reply & Contract Update', detail: 'Signed annex uploaded to Buyer Vault', channel: 'In-App + Email' },
            ].map((n) => (
              <div key={n.event} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-900">{n.event}</div>
                  <div className="text-[11px] text-slate-600">{n.detail}</div>
                </div>
                <span className="font-mono text-[10px] font-semibold text-sky-700 shrink-0 ml-2">
                  {n.channel}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
          <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-slate-500" /> Email / SMS / Push / In-App</span>
          <span className="font-semibold text-slate-900">Phase 6: iOS & Android Native Apps</span>
        </div>
      </div>

      {/* Right: Responsive Mobile Phone UI Frames */}
      <div className="col-span-6 flex items-center justify-center gap-4 bg-slate-900 rounded-xl p-4">
        {/* Phone Frame 1: 3D Touch Orbit */}
        <div className="w-48 h-full max-h-[340px] bg-slate-950 border-2 border-slate-700 rounded-3xl p-2.5 flex flex-col justify-between shadow-xl">
          <div className="text-[10px] text-slate-400 flex justify-between px-1">
            <span className="font-bold text-white">ATRIUM 3D</span>
            <span>Mobile Touch</span>
          </div>
          <div className="flex-1 my-2 rounded-xl overflow-hidden relative bg-slate-800">
            <img
              src={HERO_COMPLEX_IMG}
              alt="Mobile 3D tower touch view"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-2 bottom-2 bg-slate-950/90 rounded-lg p-2 text-[10px] text-white border border-white/10">
              <div className="font-bold">Apt 1204 · Available</div>
              <div className="text-sky-300 font-mono">94.6 m² · $168,400</div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-1 text-[9px] text-center text-slate-300">
            <div className="py-1 bg-slate-800 rounded">360° Touch</div>
            <div className="py-1 bg-slate-800 rounded">2D Plan</div>
            <div className="py-1 bg-sky-600 text-white font-semibold rounded">Reserve</div>
          </div>
        </div>

        {/* Phone Frame 2: Mobile AI & Walkthrough */}
        <div className="w-48 h-full max-h-[340px] bg-white border-2 border-slate-700 rounded-3xl p-2.5 flex flex-col justify-between shadow-xl">
          <div className="text-[10px] text-slate-500 flex justify-between px-1">
            <span className="font-bold text-slate-900">AI + Tour</span>
            <Smartphone className="w-3 h-3 text-sky-600" />
          </div>
          <div className="h-28 rounded-xl overflow-hidden relative bg-slate-200 my-1.5">
            <img
              src={WALKTHROUGH_LIVING_IMG}
              alt="Mobile walkthrough view"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 space-y-1.5 text-[10px]">
            <div className="bg-sky-600 text-white p-1.5 rounded-lg">
              &ldquo;Which room faces South?&rdquo;
            </div>
            <div className="bg-slate-100 text-slate-800 p-1.5 rounded-lg border border-slate-200">
              Living Room (31.4 m²) &amp; Terrace face due South with 6.5h winter sun.
            </div>
          </div>
          <div className="mt-1 py-1.5 bg-slate-900 text-white text-[10px] font-semibold rounded-lg text-center">
            Open Map / Book Hold
          </div>
        </div>
      </div>
    </div>
  );
}
