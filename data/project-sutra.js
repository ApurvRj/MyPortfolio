/* ---------------------------------------------------------------------------
 * data/project-sutra.js
 * Second featured project — full-stack handloom e-commerce case study.
 *
 * Source of truth: Sūtra Atelier README & System Design Specification
 * (inspected 2026-12-14) supplied directly in this workspace. Implemented
 * behavior is strictly separated from Section 15 hardening priorities and
 * Section 17 roadmap evolution.
 * ------------------------------------------------------------------------- */
window.PORTFOLIO_PROJECT_SUTRA = {
  slug: 'sutra-atelier',
  order: 2,
  featured: true,
  name: 'Sūtra Atelier',
  categoryLabel: 'Full Stack Development / E-commerce',
  categories: ['fullstack', 'ecommerce'],
  statusLabel: 'Live website',
  statusTone: 'live',
  accent: 'secondary',
  showScreenshotNote: true,

  tagline:
    'A Next.js 15 App Router Indian handloom storefront with transactional Supabase commerce, Razorpay checkout, Discovery Swipe Deck, and personalized recommendations.',

  shortDescription:
    'A modern Indian handloom e-commerce platform featuring an interactive Discovery Swipe Deck, attribute-based Similar Pieces, Complete the Look pairings, Frequently Bought Together bundles, customer accounts, atomic checkout and Razorpay payments.',

  detailedDescription:
    'Sūtra Atelier is a full-stack Indian handloom storefront built with Next.js 15 App Router, React 19, TypeScript, Supabase, and Razorpay. Derived from the Stitch Warm Editorial Atelier visual system, it pairs server-rendered catalog and editorial pages with transactional order creation (create_order RPC), isolated customer/admin sessions, and a multi-stage Product Recommendation & Discovery Engine—complete with interactive swiping (/swipe), attribute-overlap Similar Pieces, curated Complete the Look pairings, co-purchase bundles, and consent-gated behavioural telemetry.',

  live: 'https://sutra-atelier.vercel.app/',
  github: 'https://github.com/ApurvRj/sutra-atelier',

  thumbnail: 'assets/images/projects/sutra-atelier.svg',
  thumbnailAlt: 'Sūtra Atelier — Indian handloom e-commerce storefront',

  techTags: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Recommendations Engine', 'Supabase + RLS', 'Razorpay'],

  techStack: [
    {
      group: 'Frontend & UI',
      items: ['Next.js 15 App Router', 'React 19', 'TypeScript (strict mode)', 'Tailwind CSS 4 + globals/theme tokens', 'lucide-react', 'jsPDF (GST invoice download)']
    },
    {
      group: 'Backend & Caching',
      items: ['Next.js Route Handlers (src/app/api/*)', 'Server Components for dynamic catalog & SEO', '60s in-memory server catalog cache', '5m client sessionStorage catalog index']
    },
    {
      group: 'Recommendation & Discovery',
      items: ['Personalized & Phase 1 baseline feed (/api/recommendations)', 'Interactive DiscoverySwipe (/swipe, /discover)', 'Attribute-overlap Similar Pieces (/api/products/[slug]/similar)', 'Curated & weave Complete the Look (/api/pairings/[slug])', 'Frequently Bought Together (10% bundle off)']
    },
    {
      group: 'Database & Telemetry',
      items: ['Supabase PostgreSQL (18 commerce + telemetry tables)', 'Transactional create_order RPC (FOR UPDATE row locks)', 'Row Level Security (owner + admin scoped)', 'Status-transition trigger + check constraints']
    },
    {
      group: 'Identity & Privacy',
      items: ['Supabase Auth (email/password + phone OTP)', 'sb-customer-auth-token & Bearer token auth (getCustomerUser)', 'Isolated sb-admin-auth-token + requireAdminUser', 'PrivacyConsentModal + /api/privacy/consent gating']
    },
    {
      group: 'Storage & Payments',
      items: ['Supabase Storage: product-images (5 MB) & banners (10 MB)', 'Razorpay Node SDK (UPI, cards, netbanking) + COD', 'HMAC checkout signature verification (/api/payments/verify)', 'Server-to-server webhook (/api/payments/webhook)']
    },
    {
      group: 'Optional Integrations',
      items: ['Twilio / MSG91 SMS notifications & phone OTP', 'Google Analytics (NEXT_PUBLIC_GA_ID)', 'Back-in-stock waitlist notifications (src/lib/notifications.ts)']
    },
    {
      group: 'Deployment & CI',
      items: ['Vercel auto-deploy on main + PR previews', 'GitHub Actions (.github/workflows/ci.yml): lint, typecheck, build', 'Supabase CLI migrations (supabase db push)', 'Seed script (npm run seed)']
    }
  ],

  metrics: [
    { label: 'Core Tables', value: '18', note: 'Commerce, telemetry & waitlist' },
    { label: 'Recommendation APIs', value: '5 routes', note: 'Feed, swipe, similar, pairings, FBT' },
    { label: 'Order Integrity', value: 'FOR UPDATE', note: 'create_order RPC locks variants' },
    { label: 'Local Testing', value: 'SA-DEMO', note: 'DEMO_CHECKOUT dev UI flow' }
  ],

  verification: {
    heading: 'Verification status & deployment boundaries',
    note:
      'Written directly from the Sūtra Atelier README and System Design Specification (2026-12-14). Features without configured third-party keys fall back gracefully to the embedded local catalog (src/lib/products.ts), while live OTP, payments, and Section 15 hardening items remain configuration- or priority-dependent.',
    verified: [
      'Complete App Router architecture across customer routes (/, /shop, /sale, /category/[slug], /products/[slug], /swipe, /discover, /address, /cart, /checkout, /track, /account, /wishlist, /returns) and /admin.',
      'Isolated customer (sb-customer-auth-token) and admin (sb-admin-auth-token + requireAdminUser) session namespaces with Bearer fallback in server-auth.ts.',
      'Multi-stage Product Recommendation & Discovery Engine implemented without external ML servers: DiscoverySwipe, Complete the Look, Similar Pieces (attribute overlap), Frequently Bought Together, return-rate penalties, and Diversity Capping.',
      'Explicit opt-in/opt-out PrivacyConsentModal persisted to profiles.privacy_consent and enforced across /api/events, /api/swipes, and /api/recommendations.',
      '18 documented PostgreSQL tables, RLS policies, transactional create_order RPC, and Storage buckets (product-images 5 MB, banners 10 MB).'
    ],
    pending: [
      'Live phone OTP (/api/auth/otp) and SMS notifications depend on configured Twilio or MSG91 credentials in the environment.',
      'Live Razorpay capture requires RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, and RAZORPAY_WEBHOOK_SECRET in Vercel project settings.',
      'DEMO_CHECKOUT=true is strictly a local dev UI simulation producing SA-DEMO browser-storage records—ignored in production builds.',
      'Section 15 security hardening items (credential rotation confirmation, fail-fast service-role check, auditing all legacy admin handlers, removing direct-table order fallback, payment idempotency, and broader rate limiting) remain open priorities.'
    ]
  },

  overview: {
    introduction:
      'Sūtra Atelier is a considered Indian handloom digital flagship built with Next.js App Router, React 19, TypeScript, Supabase, and Razorpay. Designed around the Warm Editorial Atelier system from Stitch, it combines calm luxury editorial storytelling with transactional order management, isolated customer/admin auth, and a consent-aware Product Recommendation & Discovery Engine.',
    problem:
      'Independent handloom labels need accurate per-variant stock locking, tamper-proof server pricing, isolated return tracking, and personalized garment discovery—without the heavy infrastructure footprint of a separate ML microservice or enterprise commerce suite. Meanwhile, reviewers and stakeholders also need the storefront UI to remain inspectable when external keys are absent.',
    users: [
      'Shoppers discovering handloom garments via editorial pages, category filters, search, or the card-based Discovery Swipe Deck (/swipe).',
      'Authenticated customers managing up to 5 delivery addresses (/address), tracking orders, downloading jsPDF GST invoices, submitting reviews, and initiating returns.',
      'Store administrators managing catalog SKUs, orders, curated "Complete the Look" pairings (/api/admin/pairings), back-in-stock waitlists, recommender funnels (/api/admin/recommender), and audit logs.'
    ],
    objectives: [
      'Serve a dynamic server-rendered storefront that degrades seamlessly to src/lib/products.ts when Supabase keys are absent.',
      'Enforce strict separation between customer sessions (sb-customer-auth-token, rejecting is_admin = true) and admin sessions (sb-admin-auth-token + requireAdminUser).',
      'Protect stock and totals at checkout with the create_order Postgres RPC locking variant rows (FOR UPDATE) and recomputing prices and coupons server-side.',
      'Deliver zero-infrastructure product recommendations—Discovery Swipe, Complete the Look, Similar Pieces, and Frequently Bought Together—gated explicitly by customer privacy consent.'
    ],
    solution:
      'A single Next.js 15 App Router deployment on Vercel backed by Supabase Auth, PostgreSQL, and Storage plus Razorpay. Customer shopping flows synchronize browser cart state (sutra-cart) and address choices (/address) cleanly with Postgres, while the recommendation subsystem blends attribute scoring (inferWeaveAndOccasion), order co-occurrence, swipe affinities, return-rate penalties, and layered 60s/5m caching.'
  },

  features: [
    {
      title: 'Warm Editorial storefront & catalog fallback',
      detail: 'Server-rendered / home page merges active Supabase products and falls back cleanly to src/lib/products.ts with a 60s server TTL (server-catalog-cache.ts) and 5m client sessionStorage index (client-catalog-cache.ts), keeping browsing resilient without environment keys.'
    },
    {
      title: 'Interactive Discovery Swipe Deck (/swipe & /discover)',
      detail: 'DiscoverySwipe (src/components/discovery-swipe.tsx) powers both the homepage deck and dedicated /swipe & /discover routes. Right/left swipes record to POST /api/swipes, optimistically update localStorage (sutra-wishlist / sutra-swipes), sync authenticated likes to wishlist_items, and trigger background feed refreshes.'
    },
    {
      title: 'Personalized & Phase 1 baseline recommendations (/api/recommendations)',
      detail: 'Supports strategy=new_arrivals and strategy=popular_in_category baselines alongside personalized ranking: combines past order category affinity (+3.0), wishlist & liked swipes (+2.5 category, +2.0 fabric), festive/fabric boosts, a capped return-rate penalty from return_details (-min(3.0, returnCount * 0.50)), per-device hashing (sutra-device-id) for guests, and diversity capping (max 2 per category).',
      codeLabel: '/api/recommendations scoring weights',
      code:
        'score += past_orders_cat (+3.0) + wishlist_or_liked_swipes (cat +2.5, fabric +2.0)\n' +
        'score += guest_device_hash (hashScore * 3.5) - min(3.0, returnCount * 0.50)'
    },
    {
      title: 'Attribute-based Similar Pieces (/api/products/[slug]/similar)',
      detail: 'Scores active catalog items against the viewed piece using structured weave and occasion enrichment (inferWeaveAndOccasion in src/lib/products.ts), normalizing scores to 0.65–0.98 with human-readable match_reason labels.',
      codeLabel: 'Similar Pieces attribute overlap',
      code:
        'category (+3.0) + matching fabric (+3.5) or yarn family (+2.5)\n' +
        '+ weave (+2.0) + occasion (+1.5) + price proximity < INR 1,000 (+1.0)'
    },
    {
      title: 'Complete the Look & Frequently Bought Together',
      detail: 'Complete the Look (/api/pairings/[slug]) follows a 3-tier cascade: (1) admin-curated product_pairings, (2) editorial DEFAULT_CURATED_PAIRS, and (3) algorithmic complementary weaves. Frequently Bought Together mines multi-item baskets in order_items (with category companion fallback) and calculates a 10% bundle discount preview.'
    },
    {
      title: 'Privacy consent gating & back-in-stock waitlist',
      detail: 'PrivacyConsentModal (src/components/privacy-consent-modal.tsx) saves accepted/rejected preference to profiles.privacy_consent and auth user_metadata via /api/privacy/consent. Rejecting suppresses /api/events, /api/swipes tracking, and personal affinity scoring. Sold-out sizes offer POST /api/back-in-stock (rate-limited 15/10m per IP).'
    },
    {
      title: 'Resilient customer address manager (/address & /api/addresses)',
      detail: 'Supports up to 5 saved addresses per customer, backfills distinct addresses from past orders if empty, validates 6-digit Indian pincodes, inserts saved/edited cards optimistically into React state before follow-up fetches settle, stores sutra-selected-address-id, and promotes the newest remaining address when a default is deleted.'
    },
    {
      title: 'Bag sync, coupons, checkout & Razorpay / COD',
      detail: 'Guests shop via localStorage (sutra-cart) and sync to cart_items upon sign-in. Checkout validates coupons (/api/coupons/applicable & /validate), verifies address ownership, creates orders via create_order RPC, supports Razorpay HMAC verify + webhook capture or COD, and exposes fail/retry recovery routes.'
    },
    {
      title: 'Tracking, jsPDF invoices, returns & reviews',
      detail: 'Customers view order timelines (/track, /api/orders/track), download PDF invoices generated with jsPDF (/api/orders/invoice), request cancellations (/api/orders/cancel) or returns (/api/orders/return), and submit verified purchase reviews (/api/reviews).'
    },
    {
      title: 'Admin console, merchandising & recommender telemetry (/admin)',
      detail: 'Protected desktop workspace for managing products, variants, categories, coupons, customers, and fulfillment—extended with /api/admin/pairings (audited via recordAdminAuditLog), /api/admin/recommender funnel analytics, /api/admin/audit-logs, and optional Twilio order-status SMS.'
    }
  ],

  architecture: {
    summary:
      'Four primary layers inside a Next.js 15 App Router deployment: Presentation (Stitch-derived storefront, DiscoverySwipe, PrivacyConsentModal, Admin UI), Application/API (Route Handlers for commerce, payments, recommendations, telemetry, and admin), Data/Access (isolated customer/admin Supabase clients, service role, RLS & RPCs), and External Integrations (Razorpay, optional Twilio & GA)—backed by local catalog and localStorage fallbacks.',
    layers: [
      {
        title: '1. Presentation layer',
        node: 'src/app · src/components',
        detail: 'Dynamic App Router pages in src/app, storefront modules (modern-home.tsx, storefront.tsx, category-page.tsx, store-page.tsx), DiscoverySwipe, PrivacyConsentModal, and admin-dashboard.tsx / admin-workspace.tsx styled via globals.css and src/lib/theme.ts.'
      },
      {
        title: '2. Application & API layer',
        node: 'src/app/api/*',
        detail: 'Stateless Route Handlers serving auth, addresses, cart, wishlist, coupons, recommendations, swipes, events, consent, back-in-stock waitlists, Razorpay order/verify/webhook, invoices, and admin CRUD.'
      },
      {
        title: '3. Recommendation & telemetry subsystem',
        node: '5 specialized routes + caches',
        detail: 'Zero-external-ML recommendation layer reading Supabase catalog, order_items, return_details, product_pairings, events, and wishlist_items with 60s server / 5m client caches and local fallback enrichment (inferWeaveAndOccasion).'
      },
      {
        title: '4. Data & access layer',
        node: 'Supabase Auth · Postgres · Storage',
        detail: 'Separate customer (sb-customer-auth-token + Bearer validation in server-auth.ts) and admin (sb-admin-auth-token + requireAdminUser) Supabase clients, plus server-only service-role execution, RLS policies, SQL triggers, and create_order RPC.'
      },
      {
        title: '5. Integration & fallback layer',
        node: 'Razorpay · Twilio · Fallback',
        detail: 'Razorpay Node SDK handles checkout & webhook reconciliation; Twilio optionally sends SMS on admin updates; Google Analytics loads when NEXT_PUBLIC_GA_ID is set; src/lib/products.ts keeps catalog browsing alive when Supabase is unconfigured.'
      }
    ],
    principles: [
      {
        principle: 'Session namespace separation',
        meaning: 'Customers use sb-customer-auth-token (getCustomerUser rejects is_admin = true); admins use sb-admin-auth-token verified against profiles.is_admin on the server.'
      },
      {
        principle: 'Server authority over prices & stock',
        meaning: 'create_order locks product_variants rows with FOR UPDATE, validates address ownership and coupons, and recomputes all totals strictly from Postgres records.'
      },
      {
        principle: 'Zero-infra interpretable recommendations',
        meaning: 'Rule-based baselines, weighted attribute scoring, order co-occurrence, and return-rate penalties deliver high-relevance recommendations on existing Postgres + Next.js caches.'
      },
      {
        principle: 'Consent-first behavioral tracking',
        meaning: 'PrivacyConsentModal gates anonymous events (/api/events), swipes (/api/swipes), and personalized affinities—degrading cleanly to trending mode when rejected.'
      }
    ],
    notes: [
      'The order delivery address is snapshotted onto orders as immutable JSONB so later edits to saved addresses never alter historical invoices.',
      'Local UI testing supports DEMO_CHECKOUT=true (dev only, ignored in production builds), writing SA-DEMO orders solely to browser localStorage.'
    ],
    diagram: {
      src: 'assets/diagrams/sutra-atelier-system-design.svg',
      alt: 'Sūtra Atelier System Architecture: Presentation, Recommendation & Discovery APIs, Customer & Payment APIs, Admin APIs, Identity Isolation, Supabase, Razorpay, and Core Flows',
      caption: 'Sūtra Atelier end-to-end architecture — storefront, isolated sessions, transactional checkout, and consent-gated recommendation engine.'
    }
  },

  workflows: {
    auth: {
      title: 'Identity, Session & Authorization Workflow',
      subtitle:
        'Strict separation between sb-customer-auth-token (with Bearer token support) and sb-admin-auth-token + server-side requireAdminUser.',
      steps: [
        { title: 'Registration & identifier resolution', detail: 'POST /api/auth/register creates the Supabase Auth user and profiles row; /api/auth/resolve-identifier and /api/auth/resolve-phone resolve login identifiers.' },
        { title: 'Phone OTP & email sign-in', detail: 'POST /api/auth/otp handles phone OTP verification (accepting E.164 numbers backed by Twilio/MSG91 in Supabase Auth) alongside email/password login.' },
        { title: 'Customer session & Bearer support', detail: 'Customer browser client stores sessions under sb-customer-auth-token. API handlers accept Bearer tokens validated via Supabase Admin (server-auth.ts) with cookie fallback, and getCustomerUser() rejects any profile with is_admin = true.' },
        { title: 'Admin isolation', detail: 'Admin clients use a separate sb-admin-auth-token key; /admin and protected handlers enforce both a valid session and profiles.is_admin = true via requireAdminUser.' },
        { title: 'RLS & privileged operations', detail: 'Supabase RLS restricts customers to owned rows across profiles, addresses, cart_items, wishlist_items, orders, and events, reserving the service-role client strictly for trusted server modules.' }
      ]
    },

    recommendations: {
      title: 'Product Recommendation & Discovery Workflow',
      subtitle:
        'End-to-end personalization, interactive swiping, attribute similarity, co-purchase bundling, and privacy gating without external ML infrastructure.',
      groups: [
        { label: 'Telemetry, consent & Discovery Deck', from: 0, to: 1 },
        { label: 'PDP & cart merchandising APIs', from: 2, to: 4 },
        { label: 'Personalized ranking & admin loop', from: 5, to: 6 }
      ],
      steps: [
        {
          title: 'Consent gating (PrivacyConsentModal & /api/privacy/consent)',
          detail: 'Stores accepted/rejected on profiles.privacy_consent and auth user_metadata (pre-cutoff historical profiles default accepted). Declining suppresses /api/events, /api/swipes, and user-level affinity personalization.'
        },
        {
          title: 'Discovery Swipe Deck (/swipe, /discover & /)',
          detail: 'DiscoverySwipe records swipe_right/swipe_left via POST /api/swipes, persists optimistically to localStorage (sutra-wishlist / sutra-swipes), syncs authenticated right-swipes to wishlist_items, and refreshes recommendations in the background.'
        },
        {
          title: 'Similar Pieces (/api/products/[slug]/similar)',
          detail: 'Enriches metadata via inferWeaveAndOccasion() and ranks candidates by attribute overlap (category +3.0, fabric +3.5 or yarn +2.5, weave +2.0, occasion +1.5, price within INR 1,000 +1.0), normalized to 0.65–0.98 with match_reason labels.'
        },
        {
          title: 'Complete the Look (/api/pairings/[slug])',
          detail: 'Resolves outfit pairings in 3 tiers: admin-curated rows in public.product_pairings (/api/admin/pairings), built-in DEFAULT_CURATED_PAIRS, and algorithmic complementary-category weaves.'
        },
        {
          title: 'Frequently Bought Together (/api/recommendations/frequently-bought-together)',
          detail: 'Scans multi-item baskets in order_items for co-occurring companion products (with same-category companion fallback) and computes a 10% bundle discount preview.'
        },
        {
          title: 'Personalized & baseline feed (/api/recommendations)',
          detail: 'Supports Phase 1 baselines (strategy=new_arrivals, popular_in_category) and personalized scoring: past orders (+3.0), wishlist & liked swipes (+2.5 cat, +2.0 fabric), festive boosts, capped return-rate penalty (-min(3.0, returnCount * 0.50)), guest per-device hashing (hashScore * 3.5), and category diversity capping (max 2 per category).'
        },
        {
          title: 'Waitlist & admin merchandising telemetry',
          detail: 'Rate-limited /api/back-in-stock (15/10m per IP) stores restock requests in back_in_stock_subscriptions with notification hooks (src/lib/notifications.ts), while /api/admin/pairings (audit logged) and /api/admin/recommender surface funnel KPIs in /admin.'
        }
      ],
      note:
        'Catalog reads use a 60s server in-memory TTL (server-catalog-cache.ts) and a 5m client sessionStorage index (client-catalog-cache.ts) to keep recommendation endpoints fast.'
    },

    'cart-checkout': {
      title: 'Cart, Address & Transactional Checkout Workflow',
      subtitle:
        'From browser sutra-cart and optimistic /address selection to atomic variant stock locking inside create_order.',
      steps: [
        { title: 'Guest bag & DB synchronization', detail: 'Anonymous visitors add variants into localStorage (sutra-cart); authenticated shoppers sync items into cart_items via /api/cart.' },
        { title: 'Address collection (/address & /api/addresses)', detail: 'Lists saved addresses ordered by default & newest (or backfills distinct addresses from past orders). Validates 6-digit pincode, enforces max 5 addresses, inserts POST/PATCH updates optimistically into React state, stores sutra-selected-address-id, and promotes newest remaining default on DELETE.' },
        { title: 'Coupon discovery & validation', detail: 'POST /api/coupons/applicable surfaces eligible offers for the active bag; POST /api/coupons/validate verifies code expiry, limits, and active flags.' },
        { title: 'Order creation (create_order RPC)', detail: 'POST /api/payments/create-order verifies customer ownership of the selected address and runs create_order RPC to lock product_variants rows FOR UPDATE, check stock, recompute subtotals/discounts from DB truth, decrement inventory, and insert order, order_items, and initial order_status_history (with a direct-table fallback guarded for future tightening).' },
        { title: 'Payment, confirmation & post-order lifecycle', detail: 'Routes either to Razorpay checkout or COD order confirmation, followed by tracking (/track), jsPDF GST invoices (/api/orders/invoice), cancellations (/api/orders/cancel), returns (/api/orders/return), and delivered product reviews (/api/reviews).' }
      ],
      note:
        'When started locally with DEMO_CHECKOUT=true (ignored in production builds), demo checkout creates COD-only SA-DEMO confirmations in browser localStorage without DB writes or stock reservations.'
    },

    payments: {
      title: 'Razorpay Verification, Webhooks & Recovery Workflow',
      subtitle:
        'Dual-path settlement combining browser checkout signature verification with asynchronous server-to-server webhook reconciliation.',
      steps: [
        { title: 'Gateway order initialization', detail: 'Server Razorpay SDK generates the INR order linked to the newly created internal order record.' },
        { title: 'Browser verification (/api/payments/verify)', detail: 'After checkout completes in the browser, /api/payments/verify validates the Razorpay HMAC signature using RAZORPAY_KEY_SECRET before marking payment_status as paid.' },
        { title: 'Async webhook reconciliation (/api/payments/webhook)', detail: 'Validates RAZORPAY_WEBHOOK_SECRET signatures on incoming payment.captured events so orders settle server-to-server even if the customer closes the browser.' },
        { title: 'Failure & retry handling', detail: 'POST /api/payments/fail records dismissed or failed attempts; POST /api/payments/retry prepares pending orders for renewed checkout alongside Cash on Delivery and return workflows.' }
      ],
      note:
        'Live payment processing requires configured RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, and RAZORPAY_WEBHOOK_SECRET in Vercel environment variables.'
    }
  },

  database: {
    summary:
      'Eighteen documented Supabase PostgreSQL tables spanning identity, catalog, commerce, operations, recommendations, behavioural telemetry, privacy consent, and back-in-stock waitlists—enforced by foreign keys, check/unique constraints, triggers, RLS, and create_order RPC.',
    relationships: [
      'auth.users 1:1 profiles — identity record with is_admin, privacy_consent, and privacy_consent_at.',
      'profiles 1:N addresses, cart_items, wishlist_items, orders, events, back_in_stock_subscriptions.',
      'categories 1:N products and products 1:N product_variants — sellable size/color/SKU units with optional variant price overrides.',
      'orders 1:N order_items, order_status_history, and return_details (*..1 coupons); orders snapshot shipping address as immutable JSONB.'
    ],
    tables: [
      { name: 'profiles', key: 'auth.users(id)', fields: ['id uuid PK', 'phone, email, full_name', 'is_admin boolean', 'privacy_consent (accepted|rejected)', 'privacy_consent_at, timestamps'], note: 'Application identity record; pre-cutoff historical profiles default consent to accepted.' },
      { name: 'addresses', key: 'profiles(id)', fields: ['recipient, phone, street lines', 'city, state, postal_code, country', 'label, is_default, created_at'], note: 'Capped at 5 per profile by /api/addresses with automatic default promotion on delete.' },
      { name: 'categories & products', key: 'categories(id)', fields: ['slug, name, description', 'fabric, price, compare_at_price CHECK >= 0', 'image_urls[], status, featured/sale'], note: 'Enriched by inferWeaveAndOccasion() when weave/occasion attributes are absent.' },
      { name: 'product_variants', key: 'products(id)', fields: ['size, color, sku (unique)', 'variant price override', 'stock CHECK >= 0'], note: 'Locked with SELECT ... FOR UPDATE inside create_order RPC.' },
      { name: 'orders, order_items & history', key: 'profiles(id)', fields: ['order_number, status (placed..cancelled)', 'payment_method (razorpay|cod), payment_status', 'address jsonb snapshot, coupon ref, razorpay IDs', 'order_items snapshot, order_status_history'], note: 'Address and item display attributes are snapshotted at checkout for invoice immutability.' },
      { name: 'cart_items, wishlist_items, coupons & reviews', key: 'unique keys', fields: ['unique(user_id, variant_id)', 'unique(user_id, product_id)', 'coupon code/limits/window', 'unique customer/product/order review'], note: 'Public reads permitted on approved reviews; owner-scoped writes enforced by RLS.' },
      { name: 'events & product_pairings', key: 'telemetry & curation', fields: ['events(user_id, session_id, anonymous_id, event_type, product_id, properties/metadata jsonb)', 'product_pairings(product_id, paired_product_id, created_by)'], note: 'RLS-protected behavioural telemetry and admin-curated Complete the Look pairs.' },
      { name: 'back_in_stock_subscriptions & return_details', key: 'waitlist & ranking', fields: ['back_in_stock_subscriptions(product_id, slug, name, size, email, phone, user_id, status)', 'return_details (queried for return-rate penalty)'], note: 'Waitlist alerts via /api/back-in-stock; return frequency down-ranks high-return items in /api/recommendations.' },
      { name: 'store_settings & newsletter_subscribers', key: 'operations', fields: ['store_settings (JSON by name)', 'newsletter_subscribers (unique email)'], note: 'Supports store configuration and newsletter sign-ups.' }
    ],
    rpc: {
      name: 'create_order',
      note: 'Transactional Postgres RPC invoked by /api/payments/create-order (with a guarded direct-table fallback if unavailable).',
      steps: [
        'Validate that the selected delivery address belongs to the authenticated customer.',
        'Lock target product_variants rows with SELECT ... FOR UPDATE to prevent race conditions.',
        'Recompute item pricing, discounts/coupons, and totals authoritatively from database values.',
        'Verify & decrement variant stock, then insert order, order_items, and initial order_status_history atomically.'
      ]
    },
    triggers: [
      { name: 'Profile auto-provisioning trigger', detail: 'Initial schema migration creates the public.profiles row automatically upon Supabase Auth user sign-up.' },
      { name: 'Status-transition trigger', detail: 'Validates allowed operational delivery status progressions (placed -> packed -> shipped -> out_for_delivery -> delivered / cancelled).' }
    ]
  },

  security: {
    summary:
      'Built on owner-scoped Postgres RLS, isolated customer/admin cookies, server-computed totals, Razorpay HMAC verification, and explicit consent gating—paired transparently with the Section 15 security hardening priorities before high-volume live launch.',
    implemented: [
      { title: 'Separated session namespaces', detail: 'Customers use sb-customer-auth-token (with Bearer token validation in server-auth.ts, rejecting is_admin = true); admins use sb-admin-auth-token checked against profiles.is_admin via requireAdminUser.' },
      { title: 'Row Level Security across business tables', detail: 'Customers can access only their own profile, addresses, orders, cart_items, wishlist_items, and events; public reads cover active catalog and approved reviews.' },
      { title: 'Transactional stock & price authority', detail: 'create_order RPC locks product_variants FOR UPDATE and recalculates item totals and coupons strictly on the server.' },
      { title: 'Razorpay checkout & webhook verification', detail: 'Checkout signatures verify HMAC against RAZORPAY_KEY_SECRET in /api/payments/verify; webhooks validate RAZORPAY_WEBHOOK_SECRET on payment.captured.' },
      { title: 'Consent-gated tracking & API rate limits', detail: 'PrivacyConsentModal disables tracking & personal affinities when rejected; /api/back-in-stock enforces 15/10m per-IP rate limiting; /api/admin/pairings writes to /api/admin/audit-logs via recordAdminAuditLog.' },
      { title: 'Storage bucket restrictions', detail: 'product-images (5 MB limit) and banners (10 MB limit) allow public CDN reads with image MIME-only, admin-only uploads.' }
    ],
    hardening: [
      'Rotate any credentials previously exposed in example files and remove any fallback so Supabase service-role initialization fails fast if SUPABASE_SERVICE_ROLE_KEY is missing.',
      'Audit every admin API route end to end (including legacy /api/admin/[resource]) to enforce server-side requireAdminUser consistently.',
      'Remove or tightly restrict the direct-table order creation fallback so create_order RPC remains the sole stock/price authority.',
      'Enforce idempotency checks across payment create/verify/webhook routes and extend rate limiting to auth, OTP, register, coupon validation, newsletter, and checkout endpoints.',
      'Adopt a shared input-validation schema package across client and routes, complete email/SMS notification delivery, and formalize PII retention/deletion rules.'
    ]
  },

  deployment: {
    summary:
      'Hosted on Vercel connected to ApurvRj/sutra-atelier with automatic production deployments from main, preview deployments on pull requests, GitHub Actions CI, and Supabase CLI schema migrations.',
    items: [
      { title: 'GitHub Actions & Vercel CI/CD', detail: '.github/workflows/ci.yml runs lint, npm run typecheck, and npm run build on PRs and pushes to main; Vercel deploys automatically via repository integration using vercel.json (npm ci + npm run build).' },
      { title: 'Environment configuration', detail: 'Public config: NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY (plus optional NEXT_PUBLIC_GA_ID). Server-only secrets: SUPABASE_SERVICE_ROLE_KEY, RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET, optional Twilio credentials.' },
      { title: 'Database migrations & seeding', detail: 'Apply supabase/migrations/202609260001_initial_schema.sql (and follow-up SQL scripts) via supabase db push, configure phone OTP provider (Twilio/MSG91), promote initial admin via SQL, and run npm run seed.' },
      { title: 'Recommended observability', detail: 'System Design Section 14 specifies structured error tracking, payment create/verify/webhook correlation by order number & provider ID, webhook-failure alerts, and request correlation IDs.' }
    ]
  },

  challenges: [
    {
      issue: 'Concurrent checkout stock contention & tampered totals.',
      area: 'Order & Inventory Integrity',
      challenge: 'Non-atomic stock checks risk overselling the final handloom piece, while browser checkout payloads could be altered.',
      solution: 'create_order RPC acquires FOR UPDATE row locks on product_variants, validates address ownership and coupons, recomputes totals from Postgres prices, deducts inventory, and inserts order records atomically.'
    },
    {
      issue: 'Cold-start discovery & merchandising without external ML servers.',
      area: 'Recommendation Architecture',
      challenge: 'Running separate Python/vector ML services adds cost and latency before purchase history reaches massive scale.',
      solution: 'Engineered 5 lightweight TypeScript API routes on existing Supabase tables—blending rule-based baselines, curated product_pairings, weighted attribute overlap (inferWeaveAndOccasion), order co-occurrence (10% off FBT), and return-rate penalties behind 60s/5m caches.'
    },
    {
      issue: 'Personalization vs user privacy consent.',
      area: 'Privacy & Governance',
      challenge: 'Behavioral event logging and swipe/wishlist affinities require explicit user agency rather than unconditional tracking.',
      solution: 'PrivacyConsentModal + /api/privacy/consent persist accepted/rejected choices on profiles and user_metadata; declining cleanly suppresses /api/events, /api/swipes tracking, and profile personalization.'
    },
    {
      issue: 'Fast browser address UX vs authoritative Postgres persistence.',
      area: 'Checkout UX & Resilience',
      challenge: 'Waiting on round-trip list re-fetches after adding or editing an address can make checkout feel sluggish or hide newly saved cards.',
      solution: 'AddressPage validates fields locally, inserts successful POST/PATCH responses immediately into React state and localStorage (sutra-selected-address-id), while /api/addresses enforces the 5-address limit and promotes new defaults.'
    },
    {
      issue: 'Strict separation of shopper and admin identities plus preview resilience.',
      area: 'Auth & Graceful Degradation',
      challenge: 'Sharing one deployment for storefront shoppers, admin operators, and key-free UI reviewers creates permission and availability risks.',
      solution: 'Separated sb-customer-auth-token (rejecting is_admin = true) from sb-admin-auth-token + requireAdminUser, and provided src/lib/products.ts fallback catalog so the storefront remains browseable without Supabase keys.'
    }
  ],

  future: {
    intro:
      'The storefront, transactional checkout, and initial Product Recommendation & Discovery Engine are implemented in the repository. Remaining work below tracks Section 15 Security Hardening Priorities and Section 17 Near/Medium/Long-term Architectural Evolution directly from the System Design Specification.',
    implementedToday: [
      'Next.js 15 App Router storefront (/ , /shop, /sale, /category/[slug], /products/[slug], /pages/[slug]) with src/lib/products.ts catalog fallback and 60s/5m layered caching.',
      'Isolated customer (sb-customer-auth-token + Bearer fallback) and admin (sb-admin-auth-token + requireAdminUser) auth flows plus phone OTP support.',
      'Persistent /address flow (max 5 addresses, order backfill, auto-default promotion) and create_order RPC with FOR UPDATE variant locks.',
      'Razorpay checkout (/api/payments/create-order, /verify, /webhook, /fail, /retry), COD option, jsPDF GST invoices, order tracking, cancellations, returns, and reviews.',
      'Product Recommendation & Discovery Engine: DiscoverySwipe (/swipe, /discover), personalized & baseline /api/recommendations (diversity cap + return penalty), Similar Pieces (attribute overlap), Complete the Look (3-tier pairings), Frequently Bought Together (10% bundle off), /api/back-in-stock waitlist, PrivacyConsentModal, and /api/admin/pairings + /recommender + /audit-logs.'
    ],
    hardeningPending: [
      'Rotate any exposed example secrets & enforce fail-fast check on SUPABASE_SERVICE_ROLE_KEY.',
      'Audit all admin handlers (including legacy /api/admin/[resource]) for requireAdminUser enforcement.',
      'Remove or restrict direct-table order creation fallback in favor of create_order RPC.',
      'Add payment/webhook idempotency keys & broaden rate limiting (auth, OTP, register, coupons, newsletter, checkout).'
    ],
    risks: [
      { risk: 'Fallback & schema drift', detail: 'Multiple follow-up SQL scripts exist alongside the initial migration; verify staging schema constraints and phase out the direct-table order fallback.' },
      { risk: 'Cold-start purchase volume', detail: 'Early-stage co-purchase bundles can be sparse until order volume grows; mitigated cleanly via same-category companion fallbacks and curated pairings.' },
      { risk: 'Provider dependencies', detail: 'Phone OTP, Twilio/MSG91 SMS, and Razorpay live settlement remain strictly configuration-dependent on deployment environment secrets.' }
    ],
    roadmap: [
      {
        phase: 'Security',
        title: 'Section 15 Production Hardening',
        detail: 'Confirm key rotation and fail-fast service-role checks, audit every admin handler, retire direct-table order fallback, add payment idempotency, and rate-limit auth/checkout endpoints.'
      },
      {
        phase: 'Near-term',
        title: 'Route Consolidation & Conflict-Aware Sync',
        detail: 'Consolidate dynamic StorePage dispatch into explicit App Router pages, adopt a shared client/route validation schema, make cart sync conflict-aware between localStorage and Supabase, and move SMS/webhook retries to background jobs.'
      },
      {
        phase: 'Medium-term',
        title: 'Reservations, Shipping Webhooks & Full Audit',
        detail: 'Add temporary inventory reservations for unpaid payment sessions, integrate carrier tracking webhooks, formalize tax/invoice numbering & refund workflows, and complete end-to-end admin audit coverage.'
      },
      {
        phase: 'Long-term',
        title: 'Modular Domain Boundaries & Measured Scaling',
        detail: 'Split catalog, order, customer, payment, and notification modules cleanly as complexity scales, and add read replicas/search only after measuring traffic bottlenecks.'
      }
    ]
  },

  sections: [
    { id: 'overview',        kind: 'overview',     num: '01', label: 'Project overview' },
    { id: 'features',        kind: 'features',     num: '02', label: 'Feature & recommender walkthrough' },
    { id: 'stack',           kind: 'stack',        num: '03', label: 'Technology stack' },
    { id: 'architecture',    kind: 'architecture', num: '04', label: 'System architecture' },
    { id: 'database',        kind: 'database',     num: '05', label: 'Data model & consistency (18 tables)' },
    { id: 'auth',            kind: 'workflow',     num: '06' },
    { id: 'recommendations', kind: 'workflow',     num: '07' },
    { id: 'cart-checkout',   kind: 'workflow',     num: '08' },
    { id: 'payments',        kind: 'workflow',     num: '09' },
    { id: 'security',        kind: 'security',     num: '10', label: 'Security & hardening priorities' },
    { id: 'deployment',      kind: 'deployment',   num: '11', label: 'Deployment, CI & operations' },
    { id: 'challenges',      kind: 'challenges',   num: '12', label: 'Technical challenges & solutions' },
    { id: 'future',          kind: 'future',       num: '13', label: 'Implemented vs planned hardening & evolution' },
    { id: 'roadmap',         kind: 'roadmap',      num: '14', label: 'Hardening & evolution roadmap' }
  ]
};
