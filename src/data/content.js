// Legacy re-export barrel pointing to modular data files.
export { site } from "./site.js"
export { skillsData, proficiencyLegend } from "./skills.js"
export { projects, archivedProjects, allProjects, getProjectBySlug } from "./projects.js"
export { researchData, researchStatuses, getResearchBySlug } from "./research.js"
export {
  publicationsData,
  publicationCategories,
  getPublicationBySlug,
  journalData,
  journalCategories,
  getArticleBySlug,
} from "./journal.js"
export { openSourceData } from "./opensource.js"
export { experienceData, recognitionData } from "./recognition.js"
