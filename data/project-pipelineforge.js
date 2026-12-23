/* ---------------------------------------------------------------------------
 * data/project-pipelineforge.js
 * Sixth featured project — Repo-to-CI/CD Pipeline Generator.
 *
 * Source of truth: PipelineForge README (https://github.com/ApurvRj/PipelineForge)
 * and live deployment (https://pipeline-forge-rosy.vercel.app/).
 * ------------------------------------------------------------------------- */
window.PORTFOLIO_PROJECT_PIPELINEFORGE = {
  slug: 'pipelineforge',
  order: 6,
  featured: true,
  name: 'PipelineForge',
  categoryLabel: 'Full Stack Development / AI & CI/CD Tooling',
  categories: ['fullstack', 'devops'],
  statusLabel: 'Live',
  statusTone: 'live',
  accent: 'secondary',

  tagline:
    'Analyzes a GitHub repository from verified manifest facts, generates a least-privilege GitHub Actions (or experimental Harness) CI/CD pipeline with optional Groq LLM refinement and a validate/repair loop, and flags risky or uncertain outputs for human review.',

  shortDescription:
    'A serverless FastAPI repo-to-CI/CD generator that fetches GitHub tarballs over HTTPS, scans manifests deterministically, emits least-privilege GitHub Actions or experimental Harness YAML with optional Groq LLM refinement + repair, enforces strict validation and secret scanning, and ships with a live diff editor.',

  detailedDescription:
    'PipelineForge removes the guesswork and copy-paste risk from bootstrapping CI/CD pipelines. It fetches GitHub repositories via codeload HTTPS tarballs (no git binary required on Vercel), extracts verified manifest facts with exact evidence files, caches non-fallback results by commit SHA, synthesizes least-privilege GitHub Actions or experimental Harness YAML, optionally refines and repairs outputs through Groq (qwen/qwen3.8-27b) with strict prompt-injection isolation, validates schemas/step keys/secrets (plus actionlint when available), and gates uncertain or risky outputs for human review inside a live Edit / Original / Diff workspace.',

  live: 'https://pipeline-forge-rosy.vercel.app/',
  infoUrl: 'https://pipeline-forge-rosy.vercel.app/info',
  github: 'https://github.com/ApurvRj/PipelineForge',

  thumbnail: 'assets/images/projects/pipelineforge.svg',
  thumbnailAlt: 'PipelineForge — repo-to-CI/CD pipeline generator with Groq refinement, SHA cache, and strict validation',

  techTags: ['FastAPI', 'Python 3.11+', 'Groq LLM', 'GitHub Actions', 'Harness (Exp.)', 'Vercel'],

  metrics: [
    { label: 'Automated Tests', value: '49 passed', note: 'Unit · security · fetcher · mocked LLM' },
    { label: 'Offline Eval', value: '18 / 18', note: 'Synthetic author-labelled cases (100%)' },
    { label: 'Avg. Eval Runtime', value: '1.53 ms', note: '0 / 18 hard-coded secrets found' },
    { label: 'CI/CD Targets', value: '2', note: 'GitHub Actions · Harness (Experimental)' }
  ],

  verification: {
    heading: 'Verification & current limitations',
    note:
      'Evaluation numbers come from the offline synthetic suite in eval/RESULTS.md (18 author-labelled cases) and pytest output. Items requiring live fork tokens, bundled binaries, or shared Redis state are disclosed below.',
    verified: [
      '49 / 49 tests passing (pytest -v): unit, security, fetcher, quality, and mocked LLM tests.',
      'Offline synthetic eval (18 author-labelled cases): 18/18 detection accuracy, 18/18 valid on 1st pass (schema+semantic / harness-schema), 18/18 required stages match, 18/18 human-review gate accuracy, 0/18 hard-coded secrets, 1.53 ms avg runtime.',
      'Serverless FastAPI deployment configured via pyproject.toml ([tool.vercel] entrypoint = "app.api:app") with no git binary dependency.',
      'Security controls implemented in app/security.py, app/fetcher.py, app/analyzers/scanner.py, app/validator.py, and app/api.py.'
    ],
    pending: [
      'No bundled actionlint binary on Vercel: full YAML + semantic + step-key + secret checks run everywhere, and actionlint executes automatically when installed locally on PATH.',
      'No automated fork green-runs yet: live GitHub Actions execution verification on forks requires a fork token and is not yet automated.',
      'Serverless in-memory limits and cache: rate limits, UTC daily LLM caps, and commit-SHA caches apply per warm instance (pair with Upstash Redis for globally shared limits across regions).',
      'Harness target is explicitly labelled Experimental, and deploy stages remain placeholder templates (never invent target hosts or credentials).',
      'DeployDoctor chaining is planned on top of the shared Pydantic API contract.'
    ]
  },

  overview: {
    introduction:
      'PipelineForge is a security-hardened Repo-to-CI/CD pipeline generator deployed serverless on Vercel. It grounds every workflow in verified manifest facts from the repository, pairs deterministic synthesis with optional Groq LLM refinement and a capped validation-repair loop, and backs interactive browser editing with a protected baseline copy.',
    problem:
      'Bootstrapping CI/CD for new repositories often means copy-pasting outdated YAML templates, assigning overly broad permissions, omitting test/lint/security steps, or accidentally leaking credentials—only discovering issues after pushing.',
    users: [
      'Software and DevOps engineers bootstrapping least-privilege GitHub Actions workflows for Python, Node.js, Java, and Docker repos.',
      'Platform teams evaluating experimental Harness starter pipelines with explicit human-review guardrails.',
      'Developers refining generated YAML interactively in the browser with real-time validation, diff inspection, and instant reset to the verified baseline.'
    ],
    objectives: [
      'Fetch GitHub repositories serverlessly over HTTPS (codeload tarballs) with support for /tree/<branch> URLs, explicit branches, optional read-only GITHUB_TOKEN, and commit-SHA resolution.',
      'Extract deterministic manifest facts—runtimes, lockfiles, linters, wrappers, Node scripts, monorepo services, and exact evidence files—while flagging prompt-injection patterns.',
      'Synthesize least-privilege GitHub Actions (and experimental Harness) YAML with optional lint, security (gitleaks + dependency audit), and placeholder deploy stages plus a rationale list.',
      'Support optional Groq LLM refinement (qwen/qwen3.8-27b via stdlib HTTPS) with prompt-injection isolation, spend caps, bounded repair retries, and automatic fallback to the deterministic baseline.',
      'Enforce honest validation (unique-key SafeLoader, strict step-key allowlists, secret scanning, and actionlint when available) alongside a protected baseline editor and commit-SHA TTL caching.'
    ],
    solution:
      'A zero-build dark-mode HTML/CSS/JS workspace paired with a FastAPI engine (app/api.py -> cache.py -> fetcher.py -> scanner.py -> generator.py -> llm.py -> validator.py -> engine.py). POST /run returns detected facts with evidence, confidence, review flags, report metadata, and YAML; live browser edits run real-time POST /validate checks.'
  },

  features: [
    {
      title: 'Deterministic manifest analysis with evidence files',
      detail:
        'app/analyzers/scanner.py extracts language(s), runtime versions, build tools, lockfiles (uv.lock, poetry.lock, package-lock.json, pnpm-lock.yaml, yarn.lock), test frameworks, linters (ruff, flake8, eslint), Java wrappers (mvnw/gradlew vs. mvn/gradle), Node scripts, Dockerfiles, monorepo/multi-service layouts, and the exact evidence file behind each detection.'
    },
    {
      title: 'Serverless GitHub tarball fetcher',
      detail:
        'app/fetcher.py downloads repositories via codeload.github.com HTTPS tarballs with no git binary needed—running cleanly on Vercel. Supports /tree/<branch> URLs, explicit branch overrides, optional read-only GITHUB_TOKEN for private repos, commit-SHA resolution, strict redirect allowlists, Tar-Slip protection, and streaming byte (50 MB) and file-count (2,500) caps.'
    },
    {
      title: 'Grounded YAML synthesis & rationale',
      detail:
        'app/generator.py emits GitHub Actions workflows with permissions: contents: read, concurrency cancellation, timeout-minutes, version-pinned actions, dependency caching, optional lint, security (gitleaks + dependency audit), and placeholder deploy stages, plus a rationale list explaining every choice. Harness YAML is available and explicitly labelled Experimental.',
      codeLabel: 'POST /run request payload',
      code:
        '{\n' +
        '  "input": {\n' +
        '    "repo_url": "https://github.com/ApurvRj/migratemate",\n' +
        '    "target": "github_actions",\n' +
        '    "options": {\n' +
        '      "use_llm": true,\n' +
        '      "include_lint": false,\n' +
        '      "include_security": true,\n' +
        '      "include_deploy": false,\n' +
        '      "environment": "staging",\n' +
        '      "branch": null\n' +
        '    }\n' +
        '  }\n' +
        '}'
    },
    {
      title: 'Optional Groq LLM refinement + repair loop',
      detail:
        'app/llm.py uses Groq (qwen/qwen3.8-27b via stdlib HTTPS, zero extra SDKs) with compact token-saving prompts, max_tokens: 1500, prompt-injection isolation (<repo_facts trusted="false">), per-IP rate limiting (5/min default), a UTC daily call cap (100/day default), capped validation-repair retries (2 max), and automatic fallback to the verified deterministic baseline.'
    },
    {
      title: 'Honest validation & secret scanning',
      detail:
        'app/validator.py runs a unique-key SafeLoader, alias-bomb guard, strict allowed GitHub Actions step keys (catching hallucinated keys like name_prefix:), needs: dependency checks, unpinned/floating ref checks, risky github.event.* / curl | sh blocking, hard-coded secret detection, and automatic actionlint execution when installed on PATH. Reports the exact engine used: actionlint, schema+semantic, or harness-schema.',
      codeLabel: 'POST /validate response fields',
      code:
        '{ valid, validator_engine, errors, warnings, secret_findings, used_actionlint }'
    },
    {
      title: 'Live editor with protected baseline copy',
      detail:
        'ui/ delivers an architectural dark-mode single-screen workspace with 4 one-click sample repos, step-by-step loading progress, Edit / Original / Diff tabs, real-time POST /validate, Reset to generated, Save & Copy, and a dedicated /info architecture page with an inline SVG flowchart.'
    },
    {
      title: 'Commit-SHA TTL caching',
      detail:
        'app/cache.py caches non-fallback responses in a bounded LRU/TTL store keyed by (repo_url, branch, commit_sha, target, options) — default 900s TTL — avoiding repeat tarball downloads and LLM calls.'
    }
  ],

  techStack: [
    {
      group: 'Backend & Orchestration',
      items: ['Python 3.11+', 'FastAPI (app/api.py)', 'Pydantic strict schemas (extra="forbid")', 'Shared engine (app/engine.py)', 'Commit-SHA LRU/TTL cache (app/cache.py)']
    },
    {
      group: 'Fetching & Manifest Analysis',
      items: ['codeload.github.com HTTPS fetcher (app/fetcher.py)', '/tree/<branch> & explicit branch support', 'Optional GITHUB_TOKEN + commit-SHA resolution', 'Manifest, lockfile, linter & wrapper scanner', 'Evidence tracking & monorepo/service detection']
    },
    {
      group: 'Synthesis & Groq AI',
      items: ['Grounded YAML generator (app/generator.py)', 'GitHub Actions + Experimental Harness', 'Groq qwen/qwen3.8-27b (stdlib HTTPS, zero SDKs)', '<repo_facts trusted="false"> isolation', 'Capped repair loop + deterministic fallback']
    },
    {
      group: 'Validation & Security',
      items: ['Unique-key SafeLoader & alias-bomb guard', 'Strict step-key, needs: & ref checks', 'Secret scanner + optional actionlint on PATH', 'SSRF, Tar-Slip & prompt-injection guards', 'Per-IP rate limits, daily LLM cap & CSP headers']
    },
    {
      group: 'Frontend Workspace',
      items: ['Zero-build HTML / CSS / Vanilla JS (ui/*)', '4 one-click sample repos & loading steps', 'Edit / Original / Diff tabs + Reset to generated', 'Real-time POST /validate, Save & Copy', 'Dedicated /info architecture page + SVG flowchart']
    },
    {
      group: 'Testing, Eval & Hosting',
      items: ['pytest (49 passing unit/security/LLM tests)', 'eval/run_eval.py (18 synthetic cases)', 'node --check ui/app.js', 'Vercel native FastAPI ([tool.vercel] entrypoint)', '.env.example · requirements.txt · .vercelignore']
    }
  ],

  architecture: {
    summary:
      'POST /run passes through ingress security and rate limiting, checks the commit-SHA TTL cache, streams a GitHub HTTPS tarball on cache miss, scans manifests and prompt-injection patterns, emits a grounded deterministic baseline, optionally refines and repairs via Groq LLM, runs validator & secret scanning (actionlint or schema+semantic), and gates output as generated or needs_human_review.',
    layers: [
      {
        title: '01 // Security & rate limit',
        node: 'app/api.py · app/security.py',
        detail: 'URL allowlist, strict Pydantic extra="forbid", 64 KB / 192 KB payload caps, optional constant-time X-API-Key auth, separate per-IP limiters (/run, /validate, LLM), and hardened HTTP headers.'
      },
      {
        title: '02 // Commit-SHA TTL cache',
        node: 'app/cache.py',
        detail: 'Bounded LRU/TTL cache keyed by (repo_url, branch, commit_sha, target, options), default 900s. Only caches non-fallback responses to skip redundant downloads and LLM calls.'
      },
      {
        title: '03 // Serverless GitHub fetcher',
        node: 'app/fetcher.py',
        detail: 'Streams codeload.github.com tarballs over HTTPS (no git binary). Supports /tree/<branch>, explicit branch, optional GITHUB_TOKEN, redirect allowlists, Tar-Slip blocks, and 50 MB / 2,500-file caps.'
      },
      {
        title: '04 // Manifest & injection scanner',
        node: 'app/analyzers/scanner.py',
        detail: 'Detects Python, Node, Java, Docker, lockfiles, linters, wrappers, scripts, monorepos, and evidence files. Strips ANSI/control/bidi chars and flags override/exfiltration/curl | sh patterns.'
      },
      {
        title: '05 // Baseline generator & Groq loop',
        node: 'generator.py · llm.py',
        detail: 'Builds grounded GitHub Actions (or Experimental Harness) YAML with rationale. If enabled, Groq (qwen/qwen3.8-27b) refines inside <repo_facts trusted="false"> with daily caps, repair retries, and baseline fallback.'
      },
      {
        title: '06 // Validator, secret scan & gate',
        node: 'validator.py · engine.py',
        detail: 'Unique-key SafeLoader, alias-bomb guard, strict step-key/needs:/ref checks, secret scanning, and actionlint (if on PATH). Confidence gate returns generated or needs_human_review.'
      }
    ],
    principles: [
      {
        principle: 'Evidence-grounded synthesis',
        meaning: 'Every language, version, lockfile, linter, wrapper, and stage maps back to an exact manifest evidence file and rationale list.'
      },
      {
        principle: 'LLM as an optional, bounded refiner',
        meaning: 'Groq runs only with <repo_facts trusted="false"> (never raw READMEs), strict rate/daily caps, max 2 repair attempts, and automatic fallback to the deterministic baseline.'
      },
      {
        principle: 'Honest validator reporting',
        meaning: 'Responses explicitly report which engine ran (actionlint, schema+semantic, or harness-schema) instead of implying actionlint ran when it is absent on Vercel.'
      },
      {
        principle: 'Fail closed via human-review gate',
        meaning: 'Risky patterns, missing tests, placeholder deploy stages, experimental Harness output, or uncertain detections always surface needs_human_review with reasons.'
      }
    ],
    notes: [
      'Configured for Vercel native zero-config FastAPI runtime via [tool.vercel] entrypoint = "app.api:app" in pyproject.toml.',
      'Shared Pydantic API contract enables future DeployDoctor chaining without breaking request/response schemas.'
    ],
    diagram: {
      src: 'assets/diagrams/pipelineforge-system-design.svg',
      alt: 'PipelineForge architecture flowchart: POST /run ingress, Security & Rate Limit, SHA Cache check, GitHub Tarball Fetcher, Manifest Scanner, Baseline Generator, optional Groq Refine + Repair Loop, Validator & Secret Scan, Confidence Gate, and Live Editor with Edit/Original/Diff and Reset to generated',
      caption: 'PipelineForge synthesis architecture with commit-SHA caching, optional Groq refinement + repair loop, honest validation, confidence gate, and protected baseline editor.'
    }
  },

  workflows: {
    'synthesis-pipeline': {
      title: 'Repo-to-CI/CD Synthesis, Groq Loop & Validation Flow',
      subtitle:
        'End-to-end execution path for POST /run from ingress security and commit-SHA cache lookup through optional Groq refinement, honest validation, and confidence gating.',
      groups: [
        { label: 'Ingress, rate limits & SHA cache', from: 0, to: 1 },
        { label: 'Serverless fetch & manifest analysis', from: 2, to: 3 },
        { label: 'Synthesis, Groq loop & validation', from: 4, to: 6 },
        { label: 'Confidence gate', from: 7, to: 7 }
      ],
      steps: [
        {
          title: '01 // Security & rate limit (POST /run)',
          detail: 'Checks URL allowlist (https://github.com/<owner>/<repo> or /tree/<branch>), 64 KB cap, strict Pydantic extra="forbid", optional constant-time X-API-Key, and per-IP sliding-window limit (10/min default).'
        },
        {
          title: '02 // Commit-SHA TTL cache check',
          detail: 'Looks up (repo_url, branch, commit_sha, target, options) in the bounded LRU/TTL cache (900s default). On cache hit, returns the stored non-fallback response immediately with cached: true.'
        },
        {
          title: '03 // GitHub tarball fetcher',
          detail: 'Downloads codeload.github.com HTTPS tarball (no git binary). Enforces redirect allowlists, Tar-Slip traversal blocks, symlink/hardlink/device skipping, 50 MB byte cap, and 2,500-file limit; supports optional GITHUB_TOKEN.'
        },
        {
          title: '04 // Manifest & prompt-injection scanner',
          detail: 'Extracts languages, versions, build tools, lockfiles, linters, test frameworks, Java wrappers, Node scripts, Dockerfiles, monorepo services, and evidence files. Strips ANSI/control/bidi chars and scans manifests & READMEs for injection/exfiltration/curl | sh.'
        },
        {
          title: '05 // Grounded baseline YAML generator',
          detail: 'Synthesizes least-privilege GitHub Actions (permissions: contents: read, concurrency, timeout-minutes, pinned actions, caching, optional lint/gitleaks/audit/placeholder deploy) or Experimental Harness YAML plus rationale list.'
        },
        {
          title: '06 // Optional Groq LLM refine + repair loop',
          detail: 'When use_llm is true and GROQ_API_KEY is set, calls qwen/qwen3.8-27b over stdlib HTTPS (max_tokens: 1500) using <repo_facts trusted="false"> delimiters, per-IP LLM limit (5/min), UTC daily cap (100/day), and up to 2 repair retries—falling back automatically to the verified baseline.'
        },
        {
          title: '07 // Validator & secret scanner',
          detail: 'Runs unique-key SafeLoader, alias-bomb guard, strict allowed GitHub Actions step keys (catching hallucinated keys like name_prefix:), needs: dependency and floating-ref checks, risky github.event.* / curl | sh blocking, secret scan, and actionlint when on PATH.'
        },
        {
          title: '08 // Confidence gate (generated vs needs_human_review)',
          detail: 'Emits status: "generated" when clear and high confidence, or status: "needs_human_review" with explicit review_reasons for risky, uncertain, or experimental outputs.'
        }
      ],
      note:
        'Only non-fallback responses are stored in the commit-SHA cache. Every response returns report.validator_engine, report.generation_mode, report.llm_model, report.repairs_needed, report.commit_sha, and report.cached.'
    },

    'safe-editing': {
      title: 'Live Editor & Protected Baseline Copy Workflow',
      subtitle:
        'Single-screen dark-mode workspace keeping interactive YAML edits safe, inspectable, and validated in real time.',
      steps: [
        {
          title: 'One-click sample repos & progress',
          detail: 'Start from 4 one-click sample repositories or paste any clean GitHub URL (with optional branch, lint, security, deploy, and Groq toggles) with step-by-step loading progress.'
        },
        {
          title: 'Protected baseline copy & view tabs',
          detail: 'The generated output is preserved as a protected baseline copy alongside Edit, Original, and Diff tabs so changes are always auditable.'
        },
        {
          title: 'Real-time POST /validate checks',
          detail: 'Live edits invoke POST /validate and surface valid, validator_engine (actionlint, schema+semantic, or harness-schema), errors, warnings, secret_findings, and used_actionlint.'
        },
        {
          title: 'Reset to generated, Save & Copy',
          detail: 'Restore the verified baseline anytime via Reset to generated, or export the validated YAML via Save and Copy. Full architecture diagrams and limitations live at /info.'
        }
      ]
    }
  },

  security: {
    summary:
      'Defense in depth across URL fetching, archive extraction, LLM prompt boundaries, YAML validation, secret scanning, and API abuse controls.',
    implemented: [
      {
        title: 'URL / SSRF lockdown & local-path lock',
        detail: 'Accepts only clean https://github.com/<owner>/<repo> (or /tree/<branch>) URLs and validates redirects stay on GitHub HTTPS hosts. Local paths are disabled by default (enable only via PIPELINEFORGE_ALLOW_LOCAL_REPOS=true and optional PIPELINEFORGE_ALLOWED_REPO_ROOT).'
      },
      {
        title: 'Tar-Slip & archive bomb protection',
        detail: 'Blocks .. and absolute paths, skips symlinks/hardlinks/devices, and enforces streaming byte (50 MB) and file-count (2,500) caps during tarball extraction.'
      },
      {
        title: 'Prompt-injection defense & LLM isolation',
        detail: 'Strips ANSI/control/Unicode bidi overrides, scans manifests & READMEs for override/exfiltration/curl | sh patterns (flagging for human review), and isolates structured facts inside <repo_facts trusted="false"> — never sending raw READMEs to the LLM.'
      },
      {
        title: 'Hard-coded secret scan & step-key allowlist',
        detail: 'Flags literal API keys, tokens, private keys, and credential assignments while permitting ${{ secrets.* }} and Harness secret expressions. Strict allowed GitHub Actions step keys catch hallucinated keys like name_prefix:.'
      },
      {
        title: 'Rate limiting, spend caps & payload guards',
        detail: 'Separate per-IP sliding-window limiters for /run (10/min), /validate (60/min), and LLM calls (5/min), plus a UTC daily LLM cap (100/day), request caps (64 KB / 192 KB), strict Pydantic extra="forbid", and optional constant-time X-API-Key auth.'
      },
      {
        title: 'Hardened HTTP security headers',
        detail: 'Enforces Content-Security-Policy, X-Frame-Options: DENY, X-Content-Type-Options: nosniff, Referrer-Policy: no-referrer, and Cache-Control: no-store.'
      }
    ],
    hardening: [
      'Bundle or invoke actionlint in production serverless runtime (currently runs schema+semantic+step-key+secret checks on Vercel and invokes actionlint only when present on PATH).',
      'Back per-IP rate limits, UTC daily LLM caps, and commit-SHA caches with Upstash Redis for globally shared enforcement across warm serverless instances.'
    ]
  },

  deployment: {
    summary:
      'Configured for Vercel native zero-config FastAPI runtime ([tool.vercel] entrypoint = "app.api:app" in pyproject.toml) with lean runtime dependencies in requirements.txt.',
    items: [
      {
        title: 'POST /run (Synthesis API)',
        detail: 'Accepts repo_url, target (github_actions or harness), and options (use_llm, include_lint, include_security, include_deploy, environment, branch). Returns status, confidence, review reasons, pipeline_yaml, detected evidence, and report metadata.'
      },
      {
        title: 'POST /validate (Live validation API)',
        detail: 'Real-time validation for live-edited YAML returning valid, validator_engine, errors, warnings, secret_findings, and used_actionlint.'
      },
      {
        title: 'GET / · /info · /health',
        detail: 'Serves the single-screen Generator UI (/), architecture overview with inline SVG flowchart and security matrix (/info), and liveness check (/health).'
      },
      {
        title: 'Production environment config',
        detail: 'Set GROQ_API_KEY (optional), GROQ_MODEL (default qwen/qwen3.8-27b), optional GITHUB_TOKEN, PIPELINEFORGE_TRUST_PROXY=true behind Vercel edge, plus configurable rate/daily/repair/cache/size limits documented in .env.example.'
      }
    ]
  },

  challenges: [
    {
      issue: 'Adding LLM refinement without hallucinations, prompt injection, or runaway spend.',
      area: 'AI Safety & Cost Control',
      challenge: 'Passing raw READMEs or unconstrained prompts to an LLM exposes CI synthesis to prompt injection, hallucinated GitHub Actions keys (e.g., name_prefix:), and unbounded API costs.',
      solution: 'Isolated structured manifest facts inside <repo_facts trusted="false"> (never sending raw READMEs), enforced strict step-key allowlists plus a max-2 validate/repair loop, added per-IP + UTC daily caps, and fell back automatically to the verified deterministic baseline.'
    },
    {
      issue: 'Inspecting GitHub repositories serverlessly without a git binary.',
      area: 'Serverless Ingestion',
      challenge: 'Serverless Python runtimes omit the git CLI, and untrusted tarballs introduce SSRF, redirect, Tar-Slip, symlink, and archive-bomb risks.',
      solution: 'Built app/fetcher.py to stream codeload.github.com tarballs over HTTPS with /tree/<branch> and optional GITHUB_TOKEN support, redirect allowlists, Tar-Slip/link guards, 50 MB / 2,500-file caps, and commit-SHA resolution for LRU/TTL caching.'
    },
    {
      issue: 'Keeping validation honest across local dev and Vercel serverless.',
      area: 'Validation & Trust',
      challenge: 'actionlint is convenient locally but not bundled on Vercel, so silently skipping checks or hiding which validator ran misleads engineers reviewing generated workflows.',
      solution: 'Implemented unique-key SafeLoader, alias-bomb, step-key, needs:, floating-ref, risky-pattern, and secret checks everywhere, auto-runs actionlint when on PATH, and reports the exact validator_engine in every API response and UI badge.'
    }
  ],

  sections: [
    { id: 'overview',           kind: 'overview',     num: '01', label: 'Project overview' },
    { id: 'features',           kind: 'features',     num: '02', label: 'Core capabilities',
      intro: 'Manifest-grounded synthesis, serverless GitHub tarball ingestion, optional Groq LLM refinement with bounded repair, honest validation, commit-SHA caching, and a protected baseline editor.' },
    { id: 'stack',              kind: 'stack',        num: '03', label: 'Repository modules & stack' },
    { id: 'architecture',       kind: 'architecture', num: '04', label: 'System architecture' },
    { id: 'synthesis-pipeline', kind: 'workflow',     num: '05' },
    { id: 'safe-editing',       kind: 'workflow',     num: '06' },
    { id: 'security',           kind: 'security',     num: '07', label: 'Security controls' },
    { id: 'deployment',         kind: 'deployment',   num: '08', label: 'API contract & Vercel deployment' },
    { id: 'challenges',         kind: 'challenges',   num: '09', label: 'Engineering challenges & solutions' }
  ]
};
