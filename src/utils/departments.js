export const DEPARTMENTS = [
  "Computer Science Engineering (CSE)",
  "Electrical and Electronics Engineering (EEE)",
  "Electronics and Communication Engineering (ECE)",
  "Civil Engineering",
  "Mechanical Engineering",
  "Artificial Intelligence and Data Science (ADS)"
];

const ABBR_MAP = {
  CSE: "Computer Science Engineering (CSE)",
  EEE: "Electrical and Electronics Engineering (EEE)",
  ECE: "Electronics and Communication Engineering (ECE)",
  ADS: "Artificial Intelligence and Data Science (ADS)"
};

export const normalizeDepartment = (input) => {
  if (!input) return DEPARTMENTS[0];
  const raw = String(input).trim();
  const upper = raw.toUpperCase();

  // Direct abbreviation match
  if (ABBR_MAP[upper]) return ABBR_MAP[upper];

  // Case-insensitive canonical match
  const exact = DEPARTMENTS.find(d => d.toUpperCase() === upper);
  if (exact) return exact;

  // Contains abbreviation in parentheses
  const abbrMatch = upper.match(/\(([^)]+)\)/);
  if (abbrMatch && ABBR_MAP[abbrMatch[1]]) {
    return ABBR_MAP[abbrMatch[1]];
  }

  // Fuzzy includes match
  const byIncludes = DEPARTMENTS.find(d => d.toUpperCase().includes(upper));
  if (byIncludes) return byIncludes;

  // Fallback to first canonical
  return DEPARTMENTS[0];
};


