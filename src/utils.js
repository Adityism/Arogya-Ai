export function createPageUrl(page) {
  // Accepts "Home", "NewAssessment", "History", "Results?id=123", "Checklist?id=123", "Settings", etc.
  // Returns a path string for react-router
  if (!page) return "/";
  if (page.includes("?")) {
    const [base, query] = page.split("?");
    return `/${base}${query ? `?${query}` : ""}`;
  }
  return `/${page}`;
}
