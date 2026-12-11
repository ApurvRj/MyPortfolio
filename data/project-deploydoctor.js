/* ---------------------------------------------------------------------------
 * data/project-deploydoctor.js
 * Third featured project — Agentic DevOps & CI/CD Root-Cause Analysis (RCA).
 *
 * Source of truth: DeployDoctor live deployment & info walkthrough page
 * (https://deploydoctor-pi.vercel.app/ and https://deploydoctor-pi.vercel.app/info)
 * ------------------------------------------------------------------------- */
window.PORTFOLIO_PROJECT_DEPLOYDOCTOR = {
  slug: 'deploydoctor',
  order: 3,
  featured: true,
  name: 'DeployDoctor',
  categoryLabel: 'Generative AI / Agentic DevOps RCA',
  categories: ['ai', 'fullstack'],
  statusLabel: 'Live',
  statusTone: 'live',
  accent: 'primary',

  tagline:
    'An agentic LangGraph assistant that parses failed CI/CD logs, classifies failures, retrieves runbooks via Supabase pgvector, and enforces a grounded confidence gate.',

  shortDescription:
    'An agentic CI/CD failure root-cause analysis (RCA) assistant built with LangGraph, Gemini, FastAPI, and Supabase pgvector — scrubbing secrets deterministically, searching past incidents, and escalating low-confidence cases.',

  detailedDescription:
    'When CI/CD pipelines fail across GitHub Actions, Jenkins, or Harness, engineers spend hours sifting through noisy logs and old postmortems. DeployDoctor condenses raw logs in pure Python (redacting leaked credentials before any LLM call), classifies failures into 7 operational buckets, runs hybrid cosine + full-text retrieval against Supabase pgvector, and returns structured root causes, ordered fix steps, optional YAML patches, and cited evidence—or escalates for human review whenever confidence or similarity falls below threshold.',

  live: 'https://deploydoctor-pi.vercel.app/',
  infoUrl: 'https://deploydoctor-pi.vercel.app/info',
  github: 'https://github.com/ApurvRj/deploydoctor',

  thumbnail: 'assets/images/projects/deploydoctor.svg',
  thumbnailAlt: 'DeployDoctor — agentic LangGraph CI/CD failure root-cause analysis assistant',

  techTags: ['LangGraph', 'Gemini 3.5', 'FastAPI', 'Supabase pgvector', 'Hybrid Search', 'Vercel'],

  metrics: [
    { label: 'Category Accuracy', value: '21 / 21', note: '100% across 7 buckets' },
    { label: 'Confidence Gate', value: '21 / 21', note: '100% escalation precision' },
    { label: 'Fix Keyword Match', value: '18 / 18', note: '100% on covered incidents' },
    { label: 'Avg RCA Latency', value: '6.41s', note: 'End-to-end LangGraph · 8/8 unit tests' }
  ],

  overview: {
    introduction:
      'DeployDoctor is an agentic LangGraph root-cause analysis (RCA) assistant for CI/CD pipeline failures. Exposed through both a FastAPI REST API and an interactive web workspace, it pairs deterministic log pre-processing with hybrid pgvector retrieval and a strict confidence gate.',
    problem:
      'When builds or deployments fail in GitHub Actions, Jenkins, or Harness, engineers spend hours scrolling through noisy multi-thousand-line terminal logs, hunting down old postmortems, and pinging teammates—often repeating investigations for incidents already solved in runbooks.',
    users: [
      'Software and DevOps engineers triaging failed GitHub Actions, Jenkins, or Harness pipeline runs.',
      'Platform and SRE teams maintaining internal runbooks and historical incident postmortems.',
      'Developers needing quick, actionable remediation steps or YAML fixes without exposing CI secrets.'
    ],
    objectives: [
      'Condense noisy CI/CD terminal logs and scrub leaked secrets deterministically before any LLM invocation.',
      'Classify failure signals reliably into structured operational categories using JSON Schema outputs.',
      'Combine semantic vector similarity with full-text keyword boosting so exact exit codes (like 137 or OOMKilled) rank accurately.',
      'Prevent hallucinated remediation steps by enforcing a dual-threshold confidence gate that routes uncertain failures to human review.'
    ],
    solution:
      'A stateful LangGraph pipeline (parse -> classify -> retrieve -> diagnose -> confidence gate) deployed on Vercel serverless via FastAPI. Raw logs are stripped of ANSI codes and secrets in Python, embedded with gemini-embedding-001 (1024 dims), matched against Supabase pgvector via match_knowledge_docs, and synthesized with Gemini 3.5 Flash Lite into a structured RCAReport.'
  },

  features: [
    {
      title: 'Deterministic log parser & secret redaction',
      detail:
        'Runs in pure Python before any LLM call (app/nodes/parse.py). Strips ANSI escape codes and leading ISO timestamps, scrubs leaked credentials (Bearer tokens, GitHub PATs, AWS keys, sk-... keys, and password=/token= assignments), detects the failing pipeline stage, and merges [-3, +8] line windows around error signals (capped at 140 lines / 8,000 chars).',
      codeLabel: 'app/nodes/parse.py',
      code:
        'def parse_log_text(raw_log: str) -> ParsedLog:\n' +
        '    cleaned = strip_ansi(raw_log)\n' +
        '    redacted, secret_count = redact_secrets(cleaned)\n' +
        '    ...\n' +
        '    windows = _merge_windows(error_indices, raw_count, before=3, after=8)\n' +
        '    return ParsedLog(\n' +
        '        failing_stage=failing_stage,\n' +
        '        error_summary=summary,\n' +
        '        redacted_secrets_count=secret_count,\n' +
        '    )'
    },
    {
      title: 'Structured 7-bucket failure classifier',
      detail:
        'Uses ChatGoogleGenerativeAI.with_structured_output(ClassificationResult, method="json_schema") to classify condensed error windows into one of 7 operational buckets: build, test, config/YAML, auth/RBAC, infra, deployment/verification, or unknown.',
      codeLabel: 'app/nodes/classify.py · app/llm.py',
      code:
        'def get_structured_llm(schema: type[T]):\n' +
        '    return get_chat_model().with_structured_output(schema, method="json_schema")'
    },
    {
      title: '1024-dim embeddings & hybrid pgvector search',
      detail:
        'Embeds the condensed summary via gemini-embedding-001 (output_dimensionality=1024, L2-normalized, task_type="RETRIEVAL_QUERY") on Vercel, or local Qwen/Qwen3-Embedding-0.6B when EMBEDDING_PROVIDER=huggingface. Postgres RPC match_knowledge_docs filters by category (with automatic unfiltered fallback if 0 rows match) and ranks by cosine similarity plus 0.15 * ts_rank FTS boost.',
      codeLabel: 'supabase/migrations/001_init_pgvector.sql',
      code:
        'ORDER BY (\n' +
        '    (1 - (kd.embedding <=> query_embedding))\n' +
        '    + 0.15 * COALESCE(ts_rank(kd.fts, websearch_to_tsquery(\'english\', query_text)), 0.0)\n' +
        ') DESC'
    },
    {
      title: 'Grounded diagnosis & optional YAML patching',
      detail:
        'Gemini generates DiagnosisLLMOutput containing root_cause, confidence score, ordered fix steps, cited evidence IDs, and an optional yaml_patch when diagnosing config/YAML failures, anchored exclusively to retrieved runbook and incident chunks.',
      codeLabel: 'app/nodes/diagnose.py',
      code:
        'DiagnosisLLMOutput -> root_cause, confidence, suggested_fix[], evidence[], optional yaml_patch'
    },
    {
      title: 'Two-part confidence gate & human escalation',
      detail:
        'Evaluated by LangGraph before finalizing a report: both model confidence (>= 0.65) and top retrieval similarity (>= 0.45) must pass with non-empty docs. Unseen or ambiguous failures route to escalate_node, setting needs_human_review = true and returning clarifying questions instead of fabricated fixes.',
      codeLabel: 'app/graph.py',
      code:
        'top_similarity = max((d.similarity for d in docs), default=0.0)\n' +
        'needs_review = (\n' +
        '    diagnosis.confidence < settings.min_confidence           # 0.65\n' +
        '    or top_similarity < settings.min_retrieval_similarity  # 0.45\n' +
        '    or not docs\n' +
        ')'
    },
    {
      title: 'Offline runbook & incident ingestion',
      detail:
        'scripts/ingest.py scans data/runbooks/*.md and data/incidents/*.md, parses frontmatter (category, doc_type, title), chunks paragraphs into overlapping 1800-char segments (200-char overlap), and upserts idempotently on doc_id into public.knowledge_docs.'
    },
    {
      title: 'Interactive RCA workspace, API docs & walkthrough',
      detail:
        'Ships an interactive web UI (/) pre-loaded with 21 sample failure logs (/samples) across GitHub Actions, Jenkins, and Harness, Swagger API documentation (/docs), and a live visual walkthrough (/info), plus Streamlit support for local experimentation.'
    }
  ],

  techStack: [
    {
      group: 'Agent & Orchestration',
      items: ['LangGraph (StateGraph)', 'Stateful AgentState transitions', 'Conditional confidence routing', 'eval/run_eval.py (21-case benchmark)']
    },
    {
      group: 'LLM & Embeddings',
      items: ['gemini-3.5-flash-lite (JSON Schema structured output)', 'gemini-embedding-001 (1024-dim, L2-normalized)', 'Local Qwen/Qwen3-Embedding-0.6B support', 'LangChain Google GenAI integration']
    },
    {
      group: 'Vector Database',
      items: ['Supabase PostgreSQL', 'pgvector extension (HNSW vector index)', 'PostgreSQL GIN full-text index (fts)', 'match_knowledge_docs hybrid RPC']
    },
    {
      group: 'Backend & Web UI',
      items: ['FastAPI (app.api:app)', 'Static HTML / CSS / Vanilla JS workspace', 'Interactive Swagger API (/docs)', 'Local Streamlit UI option']
    },
    {
      group: 'Pre-processing & Testing',
      items: ['Pure-Python ANSI & timestamp parser', 'Regex secret scrubbing (PAT, AWS, Bearer, sk-)', 'Error-window merging ([-3, +8], 140-line cap)', 'Unit test suite (8/8 parser, redaction & gate)']
    },
    {
      group: 'Serverless Packaging',
      items: ['Vercel Python serverless ([tool.vercel])', '~61 MB slim runtime (no PyTorch on Vercel)', 'Lazy-loaded run_rca for fast cold starts', 'Idempotent scripts/ingest.py pipeline']
    }
  ],

  architecture: {
    summary:
      'A two-band architecture: an offline Markdown ingestion pipeline indexes runbooks and postmortem incidents into Supabase pgvector, while the online LangGraph workflow executes stateful parsing, classification, hybrid retrieval, structured diagnosis, and confidence gating behind FastAPI on Vercel.',
    layers: [
      {
        title: 'Offline ingestion band',
        node: 'scripts/ingest.py',
        detail: 'Reads data/runbooks/*.md and data/incidents/*.md, parses frontmatter (category, doc_type, title), chunks text (1800 chars / 200 overlap), embeds with gemini-embedding-001 (or local Qwen3), and upserts idempotently to public.knowledge_docs.'
      },
      {
        title: 'API & interactive UI layer',
        node: 'Vercel · FastAPI',
        detail: 'Serves the interactive RCA Web UI (/), architecture guide (/info), Swagger docs (/docs), health endpoint (/health), and sample loader (/samples). POST /diagnose lazy-loads run_rca for low cold-start latency.'
      },
      {
        title: 'LangGraph agent state machine',
        node: 'parse -> classify -> retrieve -> diagnose',
        detail: 'Executes parse_node (ANSI strip & secret scrubbing), classify_node (7 failure categories), retrieve_node (hybrid search Top-K=5), and diagnose_node (structured root_cause, suggested_fix, evidence, optional yaml_patch).'
      },
      {
        title: 'Hybrid vector & FTS store',
        node: 'Supabase pgvector',
        detail: 'Stores 1024-dim HNSW vector embeddings alongside a GIN full-text search index (fts). The match_knowledge_docs RPC filters by category (with unfiltered fallback) and blends cosine similarity with 0.15 * ts_rank.'
      },
      {
        title: 'Confidence gate & escalation',
        node: 'GateCheck -> Finalize | Escalate',
        detail: 'Routes to finalize_report_node (needs_human_review = false) only when diagnosis confidence >= 0.65, top similarity >= 0.45, and retrieved_docs is non-empty; otherwise routes to escalate_node with clarifying questions.'
      }
    ],
    principles: [
      {
        principle: 'Redact before reasoning',
        meaning: 'ANSI escape codes, Bearer tokens, PATs, AWS keys, and inline secrets are scrubbed deterministically in Python before any text leaves for LLM classification or diagnosis.'
      },
      {
        principle: 'Hybrid retrieval over pure vectors',
        meaning: 'Combining 1024-dim cosine similarity with a 0.15 * ts_rank PostgreSQL FTS boost preserves semantic matching while pinning exact exit codes like 137 or OOMKilled.'
      },
      {
        principle: 'Fail closed via confidence gate',
        meaning: 'Low model confidence or weak document similarity routes cleanly to human escalation with clarifying questions rather than risking hallucinated production fixes.'
      },
      {
        principle: 'Thin serverless runtime',
        meaning: 'Production deployment swaps heavy local PyTorch embeddings for API embeddings (~61 MB bundle) and lazy-loads graph initialization on POST /diagnose.'
      }
    ],
    notes: [
      'Evaluated across 21 labelled CI/CD failure logs (GitHub Actions, Jenkins, Harness) against 12 indexed chunks (6 runbooks + 6 past incidents).',
      'Achieved 21/21 category classification accuracy, 21/21 confidence-gate precision, 18/18 fix keyword match on covered incidents, and 6.41s average end-to-end latency.'
    ],
    diagram: {
      src: 'assets/diagrams/deploydoctor-system-design.svg',
      alt: 'DeployDoctor Visual Architecture and Agent Flow: offline ingestion into Supabase pgvector and online LangGraph parse, classify, retrieve, diagnose, and confidence gate workflow',
      caption: 'DeployDoctor end-to-end architecture — offline runbook/incident indexing and online LangGraph RCA pipeline with confidence gate.'
    }
  },

  workflows: {
    'rca-pipeline': {
      title: 'Online LangGraph RCA & Confidence Gate Flow',
      subtitle:
        'How a raw failed CI/CD log submitted to POST /diagnose moves through AgentState transitions to an auto-approved report or human escalation.',
      groups: [
        { label: 'Pre-processing & classification', from: 0, to: 1 },
        { label: 'Hybrid retrieval & grounded RCA', from: 2, to: 3 },
        { label: 'Confidence gate decision', from: 4, to: 5 }
      ],
      steps: [
        {
          title: '1. parse_node (Deterministic Python parser)',
          detail: 'Strips ANSI escape sequences and leading ISO timestamps, redacts Bearer tokens, GitHub PATs, AWS keys, sk-... keys, and password=/token= assignments, identifies the failing stage across GitHub Actions/Jenkins/Harness, and merges [-3, +8] line error windows capped at 140 lines / 8,000 chars.'
        },
        {
          title: '2. classify_node (Structured 7-bucket classifier)',
          detail: 'Gemini 3.5 Flash Lite with JSON Schema structured output classifies error_summary into build, test, config/YAML, auth/RBAC, infra, deployment/verification, or unknown.'
        },
        {
          title: '3. retrieve_node (1024-dim embed + hybrid Supabase search)',
          detail: 'Embeds error_summary using gemini-embedding-001 (1024 dims, L2-normalized, RETRIEVAL_QUERY) and invokes match_knowledge_docs to fetch Top-K=5 chunks ranked by cosine similarity + 0.15 * ts_rank (retrying unfiltered if category filtering returns 0 rows).'
        },
        {
          title: '4. diagnose_node (Grounded root-cause synthesis)',
          detail: 'Synthesizes DiagnosisLLMOutput (root_cause, confidence, ordered suggested_fix steps, cited evidence IDs, and an optional yaml_patch for config/YAML incidents) strictly from retrieved chunks.'
        },
        {
          title: 'Confidence Gate check',
          detail: 'Evaluates diagnosis.confidence >= 0.65 AND max(similarity) >= 0.45 AND retrieved_docs non-empty before accepting any automated fix.'
        },
        {
          title: '5a. finalize_report_node OR 5b. escalate_node',
          detail: 'PASS routes to finalize_report_node (needs_human_review = false, returns cited RCA + optional yaml_patch). FAIL routes to escalate_node (needs_human_review = true, flags unseen/ambiguous failures with clarifying_questions for the engineer).'
        }
      ],
      note:
        'Verified across all 21 benchmark cases with 100% escalation precision (21/21) and 8/8 passing unit tests covering parser, secret redaction, and confidence gate thresholds.'
    },

    ingestion: {
      title: 'Offline Runbook & Incident Ingestion Pipeline',
      subtitle:
        'How Markdown runbooks and postmortem incident logs are chunked, embedded, and synced into Supabase pgvector via scripts/ingest.py.',
      steps: [
        {
          title: 'Markdown discovery & frontmatter parsing',
          detail: 'scripts/ingest.py scans data/runbooks/*.md and data/incidents/*.md, extracting structured frontmatter metadata: category, doc_type, and title.'
        },
        {
          title: 'Overlapping paragraph chunking',
          detail: 'Splits document bodies into coherent 1800-character chunks with 200-character overlap to preserve error context across boundaries.'
        },
        {
          title: '1024-dim document embedding',
          detail: 'Generates L2-normalized 1024-dim embeddings via gemini-embedding-001 (or Qwen/Qwen3-Embedding-0.6B locally when EMBEDDING_PROVIDER=huggingface).'
        },
        {
          title: 'Idempotent pgvector + FTS upsert',
          detail: 'Upserts chunks idempotently on doc_id into public.knowledge_docs, populating both the HNSW vector index (embedding) and the GIN full-text search index (fts).'
        }
      ]
    }
  },

  database: {
    summary:
      'Supabase PostgreSQL with pgvector powers hybrid semantic + lexical knowledge retrieval inside public.knowledge_docs via the match_knowledge_docs RPC.',
    tables: [
      {
        name: 'public.knowledge_docs',
        key: 'doc_id (idempotent upsert)',
        fields: [
          'id / doc_id (unique chunk ID)',
          'category, doc_type (runbook | incident), title',
          'content (1800-char chunk)',
          'embedding vector(1024) [HNSW index]',
          'fts tsvector [GIN index]'
        ],
        note: 'Indexed from data/runbooks/*.md and data/incidents/*.md. Supports category-scoped vector similarity combined with English full-text search.'
      }
    ],
    rpc: {
      name: 'match_knowledge_docs',
      note: 'Hybrid retrieval RPC executed by retrieve_node. Combines semantic vector closeness with lexical exact-code boosting and category fallback.',
      steps: [
        'Accept 1024-dim query_embedding, condensed query_text, failure category filter, and match_count (Top-K = 5).',
        'Compute hybrid score: (1 - (kd.embedding <=> query_embedding)) + 0.15 * COALESCE(ts_rank(kd.fts, websearch_to_tsquery(\'english\', query_text)), 0.0).',
        'Filter rows by classified category; if 0 rows match, execute an automatic unfiltered retry so out-of-bucket incidents still surface.'
      ]
    },
    vector: {
      extension: 'CREATE EXTENSION IF NOT EXISTS vector;  -- Supabase pgvector with HNSW (embedding) & GIN (fts)',
      table: 'public.knowledge_docs (doc_id, category, doc_type, title, content, embedding vector(1024), fts tsvector)',
      fnLabel: 'match_knowledge_docs()',
      fn:
        'ORDER BY (\n' +
        '    (1 - (kd.embedding <=> query_embedding))\n' +
        '    + 0.15 * COALESCE(ts_rank(kd.fts, websearch_to_tsquery(\'english\', query_text)), 0.0)\n' +
        ') DESC\n' +
        'LIMIT match_count;  -- Top-K = 5 docs'
    },
    interactions: [
      'Offline ingest (scripts/ingest.py): Idempotent upserts keyed by doc_id rebuild HNSW vector and GIN FTS indexes cleanly.',
      'Online RCA (retrieve_node): Single RPC round-trip fetches top-5 runbook/incident chunks plus similarity scores for the confidence gate.'
    ]
  },

  security: {
    summary:
      'Security and safety focus on keeping leaked CI/CD credentials out of LLM prompts and preventing ungrounded AI hallucinations from reaching operators.',
    implemented: [
      {
        title: 'Pre-LLM deterministic secret redaction',
        detail: 'app/nodes/parse.py scrubs Bearer tokens, GitHub PATs, AWS keys, sk-... API keys, and inline password=/token= assignments in pure Python before any log text is sent to Gemini or embedding APIs, reporting redacted_secrets_count.'
      },
      {
        title: 'Dual-threshold confidence gate',
        detail: 'LangGraph blocks auto-approval whenever diagnosis.confidence < 0.65, top retrieval similarity < 0.45, or retrieved_docs is empty—routing to escalate_node with needs_human_review = true.'
      },
      {
        title: 'Schema-constrained LLM outputs',
        detail: 'Both classify_node and diagnose_node use with_structured_output(..., method="json_schema") so downstream nodes and API consumers receive strictly typed Pydantic models.'
      },
      {
        title: 'Evidence grounding',
        detail: 'Diagnosis responses cite retrieved document IDs from Supabase knowledge_docs and display matched chunks alongside similarity scores in the UI for engineer verification.'
      }
    ]
  },

  deployment: {
    summary:
      'Packaged cleanly for Vercel Python serverless ([tool.vercel] entrypoint = "app.api:app") with a ~61 MB dependency footprint and local Streamlit/HuggingFace compatibility.',
    items: [
      {
        title: 'Serverless entrypoint & slim footprint',
        detail: 'pyproject.toml configures [tool.vercel] entrypoint = "app.api:app" using API-based gemini-embedding-001 instead of bundling PyTorch, keeping the Vercel runtime around ~61 MB.'
      },
      {
        title: 'Lazy cold-start optimization',
        detail: 'app/api.py lazy-loads run_rca inside the POST /diagnose handler so lightweight routes (GET /, /info, /samples, /health) respond immediately even on cold starts.'
      },
      {
        title: 'HTTP API surface',
        detail: 'Exposes GET / (interactive RCA workspace), GET /info (architecture & code guide), GET /samples (21 sample logs), POST /diagnose (returns RCAReport JSON), GET /health, and FastAPI /docs.'
      },
      {
        title: 'Local & portable embedding mode',
        detail: 'Supports running locally with Streamlit and HuggingFace Qwen/Qwen3-Embedding-0.6B via EMBEDDING_PROVIDER=huggingface without altering core LangGraph orchestration.'
      }
    ]
  },

  challenges: [
    {
      issue: 'Noisy multi-platform CI logs and leaked credentials.',
      area: 'Log pre-processing',
      challenge: 'Raw logs from GitHub Actions, Jenkins, and Harness exceed context budgets with ANSI colors, timestamps, and boilerplate—while often containing accidental tokens or environment secrets.',
      solution: 'Built a pure-Python parser (app/nodes/parse.py) that strips ANSI codes/timestamps, scrubs tokens/keys before LLM invocation, detects stage headers, and merges [-3, +8] line windows around failures capped at 140 lines / 8,000 chars.'
    },
    {
      issue: 'Exact exit codes drowned out by semantic vector search.',
      area: 'Hybrid retrieval',
      challenge: 'Dense embeddings capture natural descriptions well, but exact infrastructure error tokens like exit code 137 or OOMKilled can lose precision under pure cosine distance—or miss if classified into an adjacent category.',
      solution: 'Added a GIN full-text index on public.knowledge_docs and ranked match_knowledge_docs by cosine similarity + 0.15 * ts_rank, paired with an automatic unfiltered fallback search whenever category filtering returns 0 rows.'
    },
    {
      issue: 'Preventing hallucinated fixes for unseen pipeline failures.',
      area: 'Agent reliability',
      challenge: 'When a brand-new failure has no matching runbook or postmortem, an unconstrained LLM tends to invent plausible-sounding CI commands or YAML edits.',
      solution: 'Implemented a deterministic confidence gate in LangGraph checking diagnosis.confidence >= 0.65, top_similarity >= 0.45, and non-empty retrieved_docs—achieving 21/21 escalation precision on benchmarked unseen failures.'
    },
    {
      issue: 'Fitting an embedding-backed agent inside Vercel serverless limits.',
      area: 'Deployment',
      challenge: 'Bundling PyTorch and local transformer weights (like Qwen3-Embedding-0.6B) blows past serverless size limits and slows cold starts.',
      solution: 'Abstracted app/embeddings.py to run gemini-embedding-001 (1024 dims) on Vercel (~61 MB footprint without PyTorch) while retaining local HuggingFace support, and lazy-loaded run_rca inside POST /diagnose.'
    }
  ],

  sections: [
    { id: 'overview',     kind: 'overview',     num: '01', label: 'Project overview' },
    { id: 'features',     kind: 'features',     num: '02', label: 'Code & feature walkthrough' },
    { id: 'stack',        kind: 'stack',        num: '03', label: 'Technology stack' },
    { id: 'architecture', kind: 'architecture', num: '04', label: 'System architecture' },
    { id: 'rca-pipeline', kind: 'workflow',     num: '05' },
    { id: 'ingestion',    kind: 'workflow',     num: '06' },
    { id: 'database',     kind: 'database',     num: '07', label: 'Hybrid vector database' },
    { id: 'security',     kind: 'security',     num: '08', label: 'Safety, redaction & confidence gate' },
    { id: 'deployment',   kind: 'deployment',   num: '09', label: 'Serverless packaging & API' },
    { id: 'challenges',   kind: 'challenges',   num: '10', label: 'Technical challenges & solutions' }
  ]
};
