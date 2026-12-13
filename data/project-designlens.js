/* ---------------------------------------------------------------------------
 * data/project-designlens.js
 * Fifth featured project — AI Low-Level Design Visualizer.
 *
 * Source of truth: DesignLens live application and architecture guide
 * (https://design-lens-omega.vercel.app/ and /info.html).
 * ------------------------------------------------------------------------- */
window.PORTFOLIO_PROJECT_DESIGNLENS = {
  slug: 'designlens',
  order: 5,
  featured: true,
  name: 'DesignLens',
  categoryLabel: 'Generative AI / Low-Level Design',
  categories: ['ai', 'fullstack'],
  statusLabel: 'Live',
  statusTone: 'live',
  accent: 'primary',

  tagline:
    'An AI low-level design studio that turns prompts, Mermaid diagrams, and Python or Java code into reviewed, exportable architecture.',

  shortDescription:
    'A LangGraph-powered LLD visualizer combining Gemini, Python and Java AST parsing, and local TF-IDF pattern retrieval to generate validated UML, review SOLID principles, and iteratively refine designs.',

  detailedDescription:
    'DesignLens helps developers create and inspect low-level designs from natural-language requirements, existing Mermaid class diagrams, or Python and Java source code. Its LangGraph workflows combine Gemini with deterministic fallbacks and a local TF-IDF pattern library, then validate Mermaid syntax, repair malformed output, review SOLID principles and design confidence, and save versioned snapshots for iteration and export.',

  live: 'https://design-lens-omega.vercel.app/',
  infoUrl: 'https://design-lens-omega.vercel.app/info.html',
  github: 'https://github.com/ApurvRj/DesignLens',

  thumbnail: 'assets/images/projects/designlens.svg',
  thumbnailAlt: 'DesignLens — AI low-level design visualizer and architecture review studio',

  techTags: ['LangGraph', 'Gemini AI', 'Python & Java AST', 'Mermaid', 'TF-IDF RAG'],

  metrics: [
    { label: 'Design inputs', value: '3 modes', note: 'Prompt · Mermaid · Python / Java' },
    { label: 'Pattern library', value: '11 docs', note: 'Local TF-IDF retrieval' },
    { label: 'Repair limit', value: '3 attempts', note: 'Bounded syntax repair loop' },
    { label: 'Export formats', value: '5', note: 'SVG · PNG · MMD · MD · JSON' }
  ],

  overview: {
    introduction:
      'DesignLens is an AI-assisted low-level design studio for turning requirements or existing source material into inspectable, iteratable architecture. It pairs LangGraph orchestration and Gemini with deterministic local fallbacks, source-code parsers, and a local design-pattern library.',
    problem:
      'Creating a useful low-level design from a requirement takes careful modeling, while reviewing existing code manually can miss relationships and common design smells. AI-generated diagrams also need structural checks before they can be trusted or reused.',
    users: [
      'Developers exploring class structure and object-oriented relationships before implementation.',
      'Engineers reviewing existing Python or Java code and surfacing design smells.',
      'Teams iterating on UML and sharing finalized architecture artifacts.'
    ],
    objectives: [
      'Support natural-language prompts, Mermaid class diagrams, and Python or Java source as design inputs.',
      'Ground suggested design patterns in a local library and extract code structure directly with AST parsers.',
      'Validate and repair Mermaid output, review SOLID principles, and flag low-confidence designs.',
      'Preserve design versions and export finalized artifacts in formats suited to both people and tools.'
    ],
    solution:
      'Three entry workflows converge on a shared LangGraph pipeline for pattern retrieval, Mermaid generation, syntax validation and bounded repair, SOLID review, and confidence scoring. A versioned session store supports iterative edits, finalization, and export to SVG, 2x PNG, .mmd, .md, and .json.'
  },

  features: [
    {
      title: 'Three paths into a low-level design',
      detail:
        'Generate an LLD from a natural-language prompt, bring a Mermaid classDiagram into the review studio, or analyze existing Python and Java code. Python parsing uses the standard-library ast module; Java parsing uses javalang. AST analysis extracts real classes and relationships and flags design smells such as god classes, type-branching, concrete dependencies, and fat interfaces.',
      codeLabel: 'POST /api/generate · /api/from-text · /api/analyze',
      code:
        'Prompt / Mermaid classDiagram / Python or Java source\n' +
        '                -> entities, relationships, and design review'
    },
    {
      title: 'Pattern-grounded generation and bounded repair',
      detail:
        'A local TF-IDF and keyword hybrid retrieves relevant patterns from 11 Markdown documents without an external database. Generated Mermaid is checked for its classDiagram header, balanced braces and method parentheses, valid arrows, and Mermaid-safe generics; malformed output can be repaired up to the configured default of three attempts.',
      codeLabel: 'Shared LangGraph pipeline',
      code:
        'Pattern retrieval -> Mermaid generation -> syntax validation\n' +
        '                     ^                       |\n' +
        '                     +---- repair (max 3) <---+'
    },
    {
      title: 'SOLID review, iteration, and export',
      detail:
        'The review checks SRP, OCP, ISP, DIP, coupling, and orphan classes, and flags designs below the 0.72 confidence threshold for human review with explicit reasons. Iterations append immutable version snapshots; users can inspect earlier versions, finalize a design, and export SVG, 2x PNG, Mermaid, Markdown, or JSON.',
      codeLabel: 'Review and session lifecycle',
      code:
        'SOLID review + confidence gate -> versioned snapshot\n' +
        'Iterate / auto-fix -> next version -> finalize -> export'
    }
  ],

  techStack: [
    { group: 'AI & orchestration', items: ['LangGraph', 'Gemini AI', 'Deterministic local fallbacks'] },
    { group: 'Analysis & retrieval', items: ['Python ast', 'javalang', 'Local TF-IDF + keyword pattern RAG'] },
    { group: 'Design & API', items: ['FastAPI', 'Mermaid classDiagram and sequenceDiagram', 'Versioned SessionStore'] },
    { group: 'Exports', items: ['SVG', '2x PNG', '.mmd', '.md', '.json'] }
  ],

  architecture: {
    summary:
      'Input-specific processing feeds a shared design pipeline. Retrieved patterns ground generation, syntax checks gate the diagram before SOLID review, and accepted results are saved as versioned snapshots for refinement and export.',
    layers: [
      {
        title: 'Input modes',
        node: 'Prompt · Mermaid · AST',
        detail:
          'Natural-language requirements extract entities and relationships; Mermaid text is parsed into a model; Python and Java source are inspected with language-specific AST parsers.'
      },
      {
        title: 'Orchestration & pattern retrieval',
        node: 'LangGraph · local RAG',
        detail:
          'LangGraph coordinates generation and analysis while local TF-IDF and keyword retrieval selects relevant design patterns from 11 Markdown documents.'
      },
      {
        title: 'Validation & design review',
        node: 'Repair · SOLID · confidence',
        detail:
          'Mermaid syntax is validated and repaired within a bounded loop, then the design is checked for SOLID issues, coupling, orphan classes, and low confidence.'
      },
      {
        title: 'Session & export',
        node: 'Versioned snapshots',
        detail:
          'SessionStore preserves immutable design versions for inspection and iterative edits; finalized designs can be exported as SVG, 2x PNG, .mmd, .md, or .json.'
      }
    ],
    notes: [
      'The pattern store is local TF-IDF plus keyword retrieval, so pattern search does not require an external vector database.',
      'Gemini-backed operations include deterministic or curated local fallbacks for resilience.'
    ]
  },

  sections: [
    { id: 'overview', kind: 'overview', num: '01', label: 'Project overview' },
    { id: 'features', kind: 'features', num: '02', label: 'Design workflows & safeguards' },
    { id: 'stack', kind: 'stack', num: '03', label: 'Technology stack' },
    { id: 'architecture', kind: 'architecture', num: '04', label: 'System architecture' }
  ]
};
