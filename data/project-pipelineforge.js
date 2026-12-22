/* ---------------------------------------------------------------------------
 * data/project-pipelineforge.js
 * Sixth featured project — Deterministic Repo-to-CI/CD Pipeline Generator.
 *
 * Source of truth: PipelineForge live generator & System Blueprint page
 * (https://pipeline-forge-rosy.vercel.app/ and /info).
 * ------------------------------------------------------------------------- */
window.PORTFOLIO_PROJECT_PIPELINEFORGE = {
  slug: 'pipelineforge',
  order: 6,
  featured: true,
  name: 'PipelineForge',
  categoryLabel: 'Full Stack Development / CI/CD Tooling',
  categories: ['fullstack', 'devops'],
  statusLabel: 'Live',
  statusTone: 'live',
  accent: 'secondary',

  tagline:
    'Deterministic Repo-to-CI/CD pipeline generator inspecting GitHub tarballs over HTTPS to emit validated, least-privilege GitHub Actions or Harness YAML.',

  shortDescription:
    'A serverless FastAPI tool that streams public GitHub tarballs without a git binary, inspects Python/Node/Java/Docker manifests deterministically, validates least-privilege CI/CD YAML with secret scanning, and supports live diff editing with 1-click revert.',

  detailedDescription:
    'Setting up CI/CD pipelines is repetitive and error-prone: teams copy stale workflows, omit test steps, or leak secrets. PipelineForge downloads public GitHub repository tarballs over HTTPS with strict SSRF and Tar-Slip protections, parses project manifests deterministically (Python, Node.js, Java, Docker), synthesizes least-privilege GitHub Actions or starter Harness YAML, validates schemas and literal secrets (plus optional actionlint), flags uncertainty for human review, and wraps the result in a branch-copy editor with 350ms live validation and 1-click revert.',

  live: 'https://pipeline-forge-rosy.vercel.app/',
  infoUrl: 'https://pipeline-forge-rosy.vercel.app/info',
  github: 'https://github.com/ApurvRj/PipelineForge',

  thumbnail: 'assets/images/projects/pipelineforge.svg',
  thumbnailAlt: 'PipelineForge — deterministic repo-to-CI/CD pipeline generator',

  techTags: ['FastAPI', 'Python Serverless', 'GitHub Actions', 'Harness YAML', 'SafeLoader + actionlint', 'Vercel'],

  metrics: [
    { label: 'CI/CD Targets', value: '2', note: 'GitHub Actions · Harness' },
    { label: 'Stack Detection', value: '3 langs + Docker', note: 'Python · Node · Java' },
    { label: 'Serverless Runtime', value: 'No git binary', note: 'codeload HTTPS tarball stream' },
    { label: 'Edit Safety', value: 'Branch Copy', note: 'Diff + 350ms check + 1-click revert' }
  ],

  overview: {
    introduction:
      'PipelineForge is a deterministic, security-hardened Repo-to-CI/CD generator deployed serverless on Vercel. Instead of guessing workflows from repository names or spinning up heavyweight git clones, it inspects real project manifests from a verified GitHub tarball stream and emits schema-validated YAML ready for live editing.',
    problem:
      'Bootstrapping CI/CD for new repositories often means copy-pasting outdated YAML templates, forgetting test or Docker steps, assigning overly broad permissions, or only discovering syntax and credential issues after pushing to GitHub.',
    users: [
      'Software and DevOps engineers bootstrapping clean, least-privilege CI workflows across Python, Node.js, Java, and Docker repositories.',
      'Platform teams evaluating Harness starter pipelines or comparing CI defaults with human-review guardrails.',
      'Developers tweaking generated YAML interactively in the browser with instant schema, secret, and actionlint checks before downloading or copying.'
    ],
    objectives: [
      'Fetch public GitHub repositories serverlessly over HTTPS (codeload) with zero local git binary dependency and strict Tar-Slip/SSRF protection.',
      'Extract verified language, build tool, test suite, and Docker signals deterministically from manifests while flagging repo prompt-injection patterns.',
      'Generate least-privilege GitHub Actions (recommended) and Harness (beta) YAML with optional staging/environment deploy stages.',
      'Validate every generated or live-edited YAML against SafeLoader, schema rules, hard-coded secret scanners, and actionlint—backing browser edits with an immutable baseline snapshot and 1-click revert.'
    ],
    solution:
      'A zero-build vanilla HTML/CSS/JS frontend paired with a stateless FastAPI engine (app/api.py -> fetcher.py -> scanner.py -> generator.py -> validator.py -> engine.py). POST /run returns detected stack metadata, confidence, review flags, and YAML; client edits fork a safe draft branch validated every 350ms via POST /validate.'
  },

  features: [
    {
      title: 'Serverless GitHub tarball fetcher (No git binary)',
      detail:
        'app/fetcher.py streams public repository archives directly over HTTPS via codeload after strict GitHub URL validation, avoiding git subprocesses inside serverless functions while enforcing redirect checks, 50 MB / 2,500-file extraction caps, and Tar-Slip traversal blocks.'
    },
    {
      title: 'Deterministic manifest & prompt-injection scanner',
      detail:
        'app/analyzers/scanner.py inspects repository manifests to detect Python, Node.js, Java, Dockerfiles, build tools, and test commands deterministically. It strips ANSI escapes, control chars, and Unicode bidi overrides while flagging instruction-override, secret-exfiltration, curl | sh, and risky github.event.* patterns.'
    },
    {
      title: 'Least-privilege GitHub Actions & Harness synthesis',
      detail:
        'app/generator.py synthesizes clean GitHub Actions workflows (recommended) or Harness starter pipelines (beta), supporting an optional include_deploy toggle and custom target environment (e.g. staging).',
      codeLabel: 'POST /run request payload',
      code:
        '{\n' +
        '  "input": {\n' +
        '    "repo_url": "https://github.com/owner/repo",\n' +
        '    "target": "github_actions",\n' +
        '    "options": {\n' +
        '      "include_deploy": true,\n' +
        '      "environment": "staging"\n' +
        '    }\n' +
        '  }\n' +
        '}'
    },
    {
      title: 'SafeLoader schema validator, secret scan & actionlint',
      detail:
        'app/validator.py validates both generated and live-edited YAML using a unique-key PyYAML SafeLoader (with duplicate-key and alias-bomb guards), target schema validation, hard-coded secret detection (permitting ${{ secrets.* }} and Harness secret references), and optional actionlint linting.',
      codeLabel: 'POST /validate contract',
      code:
        '{ "target": "github_actions", "pipeline_yaml": "name: CI\\n..." }\n' +
        '// -> { valid, errors, secret_findings, used_actionlint }'
    },
    {
      title: 'Confidence engine & human-review gate',
      detail:
        'app/engine.py computes confidence, stage count, and repairs—emitting status "generated" only when schema-valid with high confidence, or flagging needs_human_review whenever tests are missing, deployment steps are enabled, Harness beta is chosen, or injection warnings trigger.'
    },
    {
      title: 'Branch-copy live editor with Diff view & 1-click Revert',
      detail:
        'The browser workspace freezes the initial YAML into an immutable original snapshot while forking an editable draft branch. Edits debounce 350ms to POST /validate, toggle cleanly across Edit / Original / Diff tabs, and support 1-click Revert, file Save (pipeline.yaml), and Copy.'
    }
  ],

  techStack: [
    {
      group: 'Backend & Engine',
      items: ['Python (Vercel Serverless)', 'FastAPI (app/api.py)', 'Pydantic strict schemas (extra="forbid")', 'Unified engine (app/engine.py)']
    },
    {
      group: 'Fetching & Analysis',
      items: ['app/fetcher.py (codeload HTTPS tarball stream)', 'Deterministic manifest scanner (app/analyzers/scanner.py)', 'Python · Node.js · Java · Docker detection', 'Zero git binary dependency']
    },
    {
      group: 'Generation & Validation',
      items: ['Least-privilege YAML synthesis (app/generator.py)', 'Unique-key PyYAML SafeLoader (app/validator.py)', 'Target schema + alias-bomb guards', 'Hard-coded secret scanner + optional actionlint']
    },
    {
      group: 'Security Middleware',
      items: ['app/security.py (SSRF allowlist, Tar-Slip & injection checks)', 'Sliding-window per-IP rate limiter (429 + Retry-After)', '64 KB payload cap (413) + optional X-API-Key auth', 'Strict CSP, X-Frame-Options: DENY, nosniff, no-store']
    },
    {
      group: 'Frontend Workspace',
      items: ['Zero-build HTML / CSS / Vanilla JS (ui/*)', 'Branch-copy editor (Edit, Original, Diff)', '350ms debounced POST /validate', '1-click Revert, Download & Clipboard Copy']
    },
    {
      group: 'API & Deployment',
      items: ['Vercel Serverless deployment', 'GET / & GET /info system blueprint', 'GET /health liveness check', 'POST /run & POST /validate JSON contracts']
    }
  ],

  architecture: {
    summary:
      'A stateless 7-stage pipeline exposed over FastAPI: requests enter through hardened ingress controls (POST /run), stream a validated public GitHub tarball over HTTPS, scan manifests deterministically, synthesize least-privilege YAML, run SafeLoader/schema/secret validation, pass through a confidence/human-review gate, and feed a browser branch-copy editor connected to 350ms live POST /validate checks.',
    layers: [
      {
        title: '01 // Ingress & abuse controls',
        node: 'app/api.py · app/security.py',
        detail: 'Sliding-window per-IP rate limiting (429 + Retry-After), 64 KB body cap (413), Pydantic extra="forbid" validation, optional constant-time X-API-Key auth, and strict https://github.com/<owner>/<repo> allowlist.'
      },
      {
        title: '02 // Serverless tarball fetcher',
        node: 'app/fetcher.py',
        detail: 'Downloads codeload HTTPS tarballs with redirect verification, blocking .. path traversal and absolute paths while skipping symlinks/hardlinks/devices under 50 MB / 2,500-file streaming caps.'
      },
      {
        title: '03 // Manifest & injection analyzer',
        node: 'app/analyzers/scanner.py',
        detail: 'Detects Python, Node.js, Java, and Docker build/test signals deterministically; strips ANSI escapes/control chars/bidi overrides and detects prompt-injection or risky curl | sh / github.event.* patterns.'
      },
      {
        title: '04–06 // Generator, validator & gate',
        node: 'generator · validator · engine',
        detail: 'Emits GitHub Actions or Harness starter YAML, enforces unique-key SafeLoader + secret scanning + optional actionlint, and flags needs_human_review when confidence criteria aren’t met.'
      },
      {
        title: '07 // Branch-copy browser editor',
        node: 'ui/* + POST /validate',
        detail: 'Locks the generated artifact as an immutable original snapshot alongside a live draft editor backed by Edit/Original/Diff tabs, 350ms debounced validation, and 1-click revert.'
      }
    ],
    principles: [
      {
        principle: 'Deterministic manifests over guesses',
        meaning: 'Pipeline stages are derived directly from parsed repository files (Python, Node, Java, Docker) rather than hallucinated boilerplate.'
      },
      {
        principle: 'Zero-trust repo & tarball handling',
        meaning: 'Every URL, redirect, archive path, and textual token passes SSRF allowlists, Tar-Slip caps, and prompt/command injection scans.'
      },
      {
        principle: 'Safe non-destructive editing',
        meaning: 'Users edit a cloned draft copy validated every 350ms against secrets and schemas while the original baseline remains one click away.'
      },
      {
        principle: 'Fail closed via review gate',
        meaning: 'Missing test suites, deploy steps, Harness beta configs, or suspicious repo patterns always surface needs_human_review rather than silently auto-approving.'
      }
    ],
    notes: [
      'Designed specifically for serverless execution: streams GitHub tarballs over HTTPS so no local git CLI binary is needed in production.',
      'Reuses hardened response headers (CSP, X-Frame-Options: DENY, X-Content-Type-Options: nosniff, Referrer-Policy: no-referrer, Cache-Control: no-store).'
    ],
    diagram: {
      src: 'assets/diagrams/pipelineforge-system-design.svg',
      alt: 'PipelineForge end-to-end architecture flowchart: POST /run ingress, GitHub Tarball fetcher, Manifest Scanner, YAML Synthesis, Lint & Secrets validator, Confidence Gate, and Client-side Safe Editing loop',
      caption: 'PipelineForge end-to-end synthesis, security validation, confidence gate, and branch-copy live editing loop.'
    }
  },

  workflows: {
    'synthesis-pipeline': {
      title: 'Repo-to-CI/CD Synthesis & Validation Flow',
      subtitle:
        'Stages 01 through 06 executed on POST /run from URL allowlist check to schema-verified YAML and confidence gating.',
      groups: [
        { label: 'Ingress & safe tarball ingestion', from: 0, to: 1 },
        { label: 'Deterministic analysis & synthesis', from: 2, to: 3 },
        { label: 'Linting, secret scan & confidence gate', from: 4, to: 5 }
      ],
      steps: [
        {
          title: '01 // Ingress gate (POST /run)',
          detail: 'Enforces sliding-window per-IP rate limit, 64 KB payload limit, strict Pydantic extra="forbid" schema, optional constant-time X-API-Key header check, and clean https://github.com/<owner>/<repo> URL validation.'
        },
        {
          title: '02 // Serverless GitHub tarball fetcher',
          detail: 'Streams archive from codeload over HTTPS with redirect validation, Tar-Slip traversal blocks, symlink/device filtering, and 50 MB / 2,500-file streaming extraction caps.'
        },
        {
          title: '03 // Manifest & injection analyzer',
          detail: 'Parses Python, Node.js, Java, and Docker manifests to identify language, build tool, test suite, and Docker presence while stripping ANSI/bidi characters and scanning for instruction-override, exfiltration, curl | sh, or risky github.event.* patterns.'
        },
        {
          title: '04 // Least-privilege YAML synthesis',
          detail: 'Generates GitHub Actions (recommended) or Harness starter (beta) YAML tailored to the detected build/test signals, adding staged deployment steps when include_deploy is enabled.'
        },
        {
          title: '05 // SafeLoader validator & secret scan',
          detail: 'Checks duplicate YAML keys and alias-bomb depth via SafeLoader, validates target schema structure, scans for literal credentials/keys while permitting ${{ secrets.* }} and Harness secret references, and invokes actionlint when present.'
        },
        {
          title: '06 // Confidence gate (generated vs needs_human_review)',
          detail: 'Returns status="generated" for schema-valid high-confidence outputs, or flags needs_human_review when tests are absent, deploy stages are included, Harness beta is targeted, or injection hazards were detected.'
        }
      ],
      note:
        'Each POST /run output initializes both the locked original baseline and the editable draft workspace in the browser.'
    },

    'safe-editing': {
      title: 'Branch-Copy Editing & Real-Time Validation Loop',
      subtitle:
        'Stage 07 client-side safeguard ensuring interactive edits never lose a verified baseline or introduce literal secrets.',
      steps: [
        {
          title: 'Locked original snapshot',
          detail: 'Upon generation, the browser saves an immutable baseline copy labeled original beside a forked editable draft branch.'
        },
        {
          title: 'Live YAML editing with View Tabs',
          detail: 'Engineers modify pipeline.yaml directly in the Edit tab and inspect line-by-line changes anytime via Original and Diff tabs.'
        },
        {
          title: '350ms debounced POST /validate',
          detail: 'As edits happen, the client debounces 350ms to POST /validate, checking unique-key YAML syntax, schema correctness, hard-coded secrets, and actionlint status in real time.'
        },
        {
          title: '1-click Revert, Save & Copy',
          detail: 'One click restores the immutable original snapshot if an edit breaks validation, or exports the verified YAML via file download (Save) or clipboard Copy.'
        }
      ]
    }
  },

  security: {
    summary:
      'Defense in depth built across six dedicated boundaries documented in app/security.py, app/fetcher.py, app/analyzers/scanner.py, app/validator.py, and app/api.py.',
    implemented: [
      {
        title: 'Strict GitHub allowlist (SSRF & URL)',
        detail: 'Accepts only clean https://github.com/<owner>/<repo> URLs; rejects HTTP, non-GitHub hosts, embedded credentials, query strings, non-443 ports, and disallowed redirects.'
      },
      {
        title: 'Tar-Slip & archive bomb guards',
        detail: 'Tarball extraction blocks .. path traversal and absolute paths, skips symlinks/hardlinks/devices, and enforces streaming 50 MB byte and 2,500-file count caps.'
      },
      {
        title: 'Prompt & YAML injection detection',
        detail: 'Strips ANSI escape sequences, control characters, and Unicode bidirectional overrides while flagging instruction-override, secret-exfiltration, curl | sh, and risky github.event.* patterns for human review.'
      },
      {
        title: 'Hard-coded secret scanner',
        detail: 'Scans both synthesized and live-edited YAML for API keys, tokens, private keys, and literal credential assignments while permitting ${{ secrets.* }} and Harness secret expressions.'
      },
      {
        title: 'Rate limiting, payload caps & API-key auth',
        detail: 'Applies sliding-window per-IP rate limiting (429 + Retry-After), 64 KB request size caps (413), strict Pydantic extra="forbid" input contracts, and optional constant-time X-API-Key verification.'
      },
      {
        title: 'Hardened HTTP security headers',
        detail: 'Sets Content-Security-Policy, X-Frame-Options: DENY, X-Content-Type-Options: nosniff, Referrer-Policy: no-referrer, and Cache-Control: no-store on API mutations.'
      }
    ]
  },

  deployment: {
    summary:
      'Zero-build vanilla frontend and Python FastAPI backend packaged cleanly for Vercel Serverless without requiring a local git binary.',
    items: [
      {
        title: 'POST /run (Synthesis contract)',
        detail: 'Downloads a public GitHub repo tarball, detects stack facts, synthesizes pipeline YAML, validates schema & secrets, and returns a confidence-gated JSON report.'
      },
      {
        title: 'POST /validate (Live check contract)',
        detail: 'Validates live-edited YAML for duplicate keys, alias bombs, target schemas, hard-coded secrets, and actionlint rules ({ valid, errors, secret_findings, used_actionlint }).'
      },
      {
        title: 'GET / · /info · /health',
        detail: 'Serves the single-screen Generator UI (/), the System Blueprint architecture page (/info), and lightweight deployment health checks (GET /health) with CSP & security headers.'
      }
    ]
  },

  challenges: [
    {
      issue: 'Inspecting GitHub repositories in serverless environments without git.',
      area: 'Serverless Ingestion',
      challenge: 'Serverless Python runtimes typically omit the git CLI binary and struggle with slow shallow clones or ephemeral disk limits.',
      solution: 'Engineered app/fetcher.py to stream archive tarballs directly from GitHub codeload over HTTPS with redirect verification and strict in-stream size/file bounds.'
    },
    {
      issue: 'Handling untrusted third-party archives & embedded injection payloads safely.',
      area: 'Archive & Content Security',
      challenge: 'Public repositories can harbor Tar-Slip traversal entries, archive bombs, symlinks, ANSI/bidi tricks, or malicious curl | sh / github.event.* workflows.',
      solution: 'Paired strict archive path/link filtering (50 MB / 2,500 files) with ANSI/bidi stripping and automated injection flags that lock the workflow into needs_human_review.'
    },
    {
      issue: 'Preventing live browser edits from breaking valid YAML or introducing secrets.',
      area: 'Editor Safety & Validation',
      challenge: 'Letting users tweak generated YAML directly in a textarea risks invalid indentation, duplicate keys, or accidentally pasting literal tokens before download.',
      solution: 'Maintained a locked original baseline copy alongside a cloned draft branch, wiring 350ms debounced POST /validate checks (SafeLoader, secret scan, actionlint) with Diff preview and 1-click Revert.'
    }
  ],

  sections: [
    { id: 'overview',           kind: 'overview',     num: '01', label: 'Project overview' },
    { id: 'features',           kind: 'features',     num: '02', label: 'Core workflow & safeguards' },
    { id: 'stack',              kind: 'stack',        num: '03', label: 'Repository modules & stack' },
    { id: 'architecture',       kind: 'architecture', num: '04', label: 'System architecture' },
    { id: 'synthesis-pipeline', kind: 'workflow',     num: '05' },
    { id: 'safe-editing',       kind: 'workflow',     num: '06' },
    { id: 'security',           kind: 'security',     num: '07', label: 'Defense-in-depth security' },
    { id: 'deployment',         kind: 'deployment',   num: '08', label: 'API endpoints & serverless runtime' },
    { id: 'challenges',         kind: 'challenges',   num: '09', label: 'Engineering challenges & solutions' }
  ]
};
