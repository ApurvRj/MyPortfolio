/* ---------------------------------------------------------------------------
 * data/projects.js
 * Aggregates every project case-study module into one ordered collection so
 * components never import individual projects directly.
 * ------------------------------------------------------------------------- */
window.PORTFOLIO_PROJECTS = [
  window.PORTFOLIO_PROJECT_KARMAVRITI,
  window.PORTFOLIO_PROJECT_SUTRA,
  window.PORTFOLIO_PROJECT_DEPLOYDOCTOR,
  window.PORTFOLIO_PROJECT_MIGRATEMATE,
  window.PORTFOLIO_PROJECT_DESIGNLENS,
  window.PORTFOLIO_PROJECT_PIPELINEFORGE
].filter(Boolean);
