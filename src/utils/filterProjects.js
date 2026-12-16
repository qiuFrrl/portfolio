/**
 * Extracts unique project categories prefixed with "All".
 * @param {Array<{ category: string }>} projects
 * @returns {string[]}
 */
export function getProjectCategories(projects) {
  const unique = Array.from(new Set(projects.map((item) => item.category)))
  return ['All', ...unique]
}

/**
 * Filters projects by active category.
 * @param {Array<{ category: string }>} projects
 * @param {string} activeCategory
 * @returns {Array}
 */
export function filterProjectsByCategory(projects, activeCategory) {
  if (!activeCategory || activeCategory === 'All') {
    return projects
  }
  return projects.filter((project) => project.category === activeCategory)
}
