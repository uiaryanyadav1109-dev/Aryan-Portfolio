/**
 * Centralized Collaborators & Community Data — Chapter 04: People Behind the Builds
 *
 * Only verified people, programs, relationships, and links are included.
 * Dynamic project connections join with `src/data/projects.js` by `projectId`
 * so project metadata is never duplicated.
 */

export const PEOPLE_CATEGORIES = [
  "Project Collaborators",
  "Hackathon Teammates",
  "Open-Source Community",
  "Mentors and Guides",
  "Internship and Professional Connections",
  "Developer Communities",
];

export function sanitizeProfileUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return null;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed === "#") return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
  } catch {
    return null;
  }
  return null;
}

export function sanitizeAvatarPath(rawAvatar) {
  if (!rawAvatar || typeof rawAvatar !== "string") return null;
  const trimmed = rawAvatar.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("/")) return trimmed;
  return sanitizeProfileUrl(trimmed);
}

export const peopleBehindBuilds = [
  {
    id: "ecwoc-somnath",
    name: "Somnath",
    initials: "SO",
    avatar: null,
    role: "Campus Representative",
    association: "Elite Coders Winter of Code 2027 (ECWoC)",
    category: "Open-Source Community",
    howWeMet:
      "Connected through Elite Coders Winter of Code 2027 (ECWoC) open-source program.",
    collaboration:
      "Acknowledged as Campus Representative during participation in Elite Coders Winter of Code 2027 (ECWoC).",
    projectIds: [],
    links: {},
  },
  {
    id: "ecwoc-nishant-rana",
    name: "Nishant Rana",
    initials: "NR",
    avatar: null,
    role: "Program Lead",
    association: "Elite Coders Winter of Code 2027 (ECWoC)",
    category: "Open-Source Community",
    howWeMet:
      "Connected through Elite Coders Winter of Code 2027 (ECWoC) open-source program.",
    collaboration:
      "Acknowledged as Program Lead during participation in Elite Coders Winter of Code 2027 (ECWoC).",
    projectIds: [],
    links: {},
  },
];

export const programHighlights = [
  {
    id: "prog-ecwoc-2027",
    name: "Elite Coders Winter of Code 2027 (ECWoC)",
    relationship: "Open-Source Contributor (Participating)",
    period: "Winter of Code 2027",
    description:
      "Participating in an open-source contribution program focused on collaborative software development and community-driven projects.",
    peopleNames: ["Somnath (Campus Representative)", "Nishant Rana (Program Lead)"],
    link: null,
  },
  {
    id: "prog-devnest-2026",
    name: "Devnest — Remote Internship",
    relationship: "Full Stack Development Intern (Joining Scheduled: 16 Dec 2026)",
    period: "Offer: 12 Dec 2026",
    description:
      "Selected for a remote Full Stack Development Internship opportunity at Devnest.",
    peopleNames: [],
    link: null,
  },
];

/**
 * Add verified project-collaborator mappings here when teammate details are confirmed:
 * { projectId: "nlams", collaboratorIds: ["teammate-id"], sharedWork: "...", responsibilities: [] }
 */
export const builtTogetherLinks = [];

/**
 * Add verified editorial collaboration stories here when confirmed:
 * { id, title, projectOrProgram, challenge, howWeCollaborated, myContribution, learned, outcome }
 */
export const collaborationStories = [];

export function getValidatedPeople(entries = peopleBehindBuilds) {
  if (!Array.isArray(entries)) return [];

  const seenIds = new Set();
  const seenPeople = new Set();
  const validated = [];

  for (const item of entries) {
    if (!item || typeof item !== "object") continue;

    const id = typeof item.id === "string" ? item.id.trim() : "";
    const name = typeof item.name === "string" ? item.name.trim() : "";
    const role = typeof item.role === "string" ? item.role.trim() : "";
    const association =
      typeof item.association === "string" ? item.association.trim() : "";
    const collaboration =
      typeof item.collaboration === "string" ? item.collaboration.trim() : "";

    if (!id || !name || !role || !association || !collaboration) continue;

    const personKey = `${name.toLowerCase()}::${association.toLowerCase()}`;
    if (seenIds.has(id) || seenPeople.has(personKey)) continue;

    seenIds.add(id);
    seenPeople.add(personKey);

    const rawLinks = item.links && typeof item.links === "object" ? item.links : {};
    const links = {
      github: sanitizeProfileUrl(rawLinks.github),
      linkedin: sanitizeProfileUrl(rawLinks.linkedin),
      portfolio: sanitizeProfileUrl(rawLinks.portfolio || rawLinks.website),
    };

    validated.push({
      id,
      name,
      initials:
        typeof item.initials === "string" && item.initials.trim()
          ? item.initials.trim().slice(0, 2).toUpperCase()
          : name
              .split(" ")
              .map((part) => part[0])
              .join("")
              .slice(0, 2)
              .toUpperCase(),
      avatar: sanitizeAvatarPath(item.avatar),
      role,
      association,
      category:
        typeof item.category === "string" ? item.category.trim() : "",
      howWeMet:
        typeof item.howWeMet === "string" ? item.howWeMet.trim() : "",
      collaboration,
      projectIds: Array.isArray(item.projectIds) ? item.projectIds : [],
      links,
    });
  }

  return validated;
}

export function getValidatedPrograms(entries = programHighlights) {
  if (!Array.isArray(entries)) return [];
  return entries
    .filter((p) => p && p.id && p.name && p.relationship)
    .map((p) => ({
      ...p,
      link: sanitizeProfileUrl(p.link),
      peopleNames: Array.isArray(p.peopleNames) ? p.peopleNames : [],
    }));
}

export function getBuiltTogetherProjects(allProjects = []) {
  if (!Array.isArray(builtTogetherLinks) || builtTogetherLinks.length === 0) {
    return [];
  }
  const byId = new Map(allProjects.map((p) => [p.id, p]));
  return builtTogetherLinks
    .map((entry) => {
      const project = byId.get(entry.projectId);
      if (!project) return null;
      return {
        ...entry,
        project,
      };
    })
    .filter(Boolean);
}
