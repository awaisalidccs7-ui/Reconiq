Build a marketing website for "ReconciQ" — an enterprise Account Reconciliation Tool with a radical browser-native architecture. This is a single-page landing site (React + Tailwind + Framer Motion) that sells the product to CFOs, accounting directors, and finance teams.

## Product Positioning
ReconciQ is the only browser-native, offline-first, AI-powered account reconciliation platform. Unlike BlackLine and Trintech (20-year-old cloud monoliths), ReconciQ runs entirely in the user's browser using DuckDB-WASM — no servers, no data uploads, sub-10ms query latency, and full offline capability.

## Key Features to Highlight (each needs its own section)

1. **AI-Native Reconciliation Engine** — 19 rule types (exact, fuzzy, tolerance, N:M, multi-pass), AI description matching via HODS multi-agent system with 128+ tools across Gemini/Mistral/OpenRouter providers
2. **Browser-Native OLAP** — DuckDB-WASM + Apache Arrow zero-copy pipeline processes 2M+ transactions in ~4MB buffer. Query latency 5-20ms vs 100-500ms for cloud competitors. Full offline capability.
3. **Built-in Fraud Detection** — Graphology engine runs PageRank, Louvain community detection, HITS, and betweenness centrality on transaction graphs — all client-side. Detect circular payments, shell companies, anomalous patterns.
4. **WASM-Powered ML** — Anofox statistical engine (50,000+ series) runs C++ compiled to WASM in the browser. Auto-crossing, ARIMA forecasting, regression analysis with zero server compute.
5. **AI Agent Chat** — Two-engine AI assistant (PowerBot V2). Natural language querying, automated reconciliation, anomaly investigation. "Show me unmatched transactions over $50K from Q3."
6. **Enterprise-Scale Data Grid** — Glide Data Grid renders 2M+ rows with virtualized columns, grouped aggregations, resizable cells, inline editing, context menus.
7. **Privacy-First Architecture** — Financial data never leaves the browser. Supabase sync is opt-in. No competitor can offer this.
8. **Integrations** — Xero, QuickBooks (via Nango OAuth), CSV/Excel/PDF import, Parquet export
9. **Reconciliation Rules Engine** — Visual rule builder with 19 rule types translated to DuckDB SQL JOINs. Fuzzy matching, soundex, tolerance hierarchies, multi-currency.

## Technical Architecture (include but make it accessible)
- Browser: DuckDB-WASM (OLAP) + Apache Arrow (zero-copy) + Orama (search) + Anofox WASM (ML) + Graphology (graph)
- Workers: 9 Comlink Web Workers with MessageChannel bridges
- AI: Vercel AI SDK v6 + HODS multi-agent orchestration (9 specialists: matcher, anomaly, forecaster, chart, analyst, auditor, connector, teacher, debugger)
- Storage: OPFS (persistent), IndexedDB, localStorage, Supabase (optional cloud sync)
- Sync: Periodic background sync with conflict resolution

## Sections Required (in order)

1. **Hero** — Bold headline, subheadline, CTA buttons ("Start Free Trial", "See Live Demo"), background animation showing transaction matching in real-time
2. **Trust Bar** — "Used by finance teams at..." with placeholder logos
3. **Problem/Agitation** — Flashy comparison: BlackLine takes 3-12 months to implement, hundreds of thousands per year. ReconciQ works instantly, same-day setup, runs on your laptop.
4. **Product Demo / Screenshot Carousel** — Animated mockups showing: the data grid, AI chat, rule builder, fraud graph visualization, dashboard
5. **Feature Deep-Dive** (grid layout) — All 9 features above with icons, brief descriptions, and subtle animations
6. **Architecture Visualization** — Simplified diagram showing: Browser (DuckDB + Workers + AI) → Optional Sync → Supabase. Callout box: "Your data never touches our servers."
7. **Performance Benchmarks** — Comparison table:
   | Metric | BlackLine | Trintech | ReconciQ |
   |---|---|---|---|
   | Query latency | 100-500ms | 100-500ms | 5-20ms |
   | Offline capable | No | No | Yes |
   | Implementation | 3-12 months | 3-9 months | Same day |
   | Annual cost | $77K-$340K | $35K-$175K | Free tier + $X |
   | Data leaves your control | Yes | Yes | No |
   (make ReconciQ column visually pop)
8. **Pricing Section** — Three tiers: Free (up to 10K transactions/month), Pro ($29/mo, 100K transactions, AI agent), Enterprise (custom, on-premise option, SOC compliance)
9. **Testimonials** — 3-4 placeholder testimonials from "CFOs" and "Accounting Directors"
10. **FAQ** — Accordion with questions like "How is this different from BlackLine?", "Is my data safe?", "How does AI matching work?", "Can I use it offline?", "What ERPs do you support?"
11. **CTA Footer** — "Ready to reconcile at the speed of thought?" with email signup

## Design Requirements

- **Color palette:** Deep navy (#0f172a) and teal/cyan (#06b6d4) as primary, with amber (#f59e0b) as accent for CTAs. Clean white backgrounds for content sections.
- **Typography:** Inter or Plus Jakarta Sans for headers, Inter for body
- **Style:** Modern SaaS landing page — glassmorphism nav bar, gradient hero background, card-based feature sections, subtle grid/dot patterns
- **Animations:** Framer Motion — staggered fade-in on scroll, counter animations for stats, hover-lift on cards, smooth section transitions
- **Responsive:** Full mobile/tablet/desktop responsive. Mobile: hamburger nav, stacked grids
- **Dark mode toggle** in top nav
- **Performance:** Lighthouse score target >90. Lazy load images. No heavy dependencies.
- **SEO:** Meta tags, OG image, structured data for software application

## Pages
- Single scrollable landing page (the main sell)
- Optional: /privacy (one-pager on data architecture), /docs link (points to docs.reconciq.io placeholder)

## Tech Stack
- React 18 + TypeScript + Vite
- Tailwind CSS v4
- Framer Motion for animations
- Lucide React for icons
- No router needed (single page, smooth scroll)
- Deployable to Vercel/Netlify with zero config

## Bonus Elements (if you have time)
- Animated transaction matching visualization in the hero (glowing lines connecting two columns of numbers)
- Interactive demo embed (a mock Glide Data Grid showing transactions that users can click)
- Lottie or Rive animation for the fraud detection graph section

## Constraints
- All text/content must be marketing copy, not placeholder lorem ipsum
- Numbers and stats should be realistic (use the actual benchmark data I provided)
- No actual backend — everything is static/hardcoded for the marketing site
- Must include a "Book a Demo" Calendly-style CTA flow
- Footer: links to Privacy Policy, Terms of Service (placeholder), and "Powered by ReconciQ"

Generate the full project. Make it production-quality.