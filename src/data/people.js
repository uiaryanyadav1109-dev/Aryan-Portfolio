/**
 * Centralized Collaborators & Mentors Data — Chapter 04: People Behind the Builds
 *
 * Only include verified names, roles, associations, photos, and profile URLs.
 */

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
    category: "Open Source",
    collaboration:
      "Acknowledged as Campus Representative during participation in Elite Coders Winter of Code 2027 (ECWoC).",
    links: {},
  },
  {
    id: "ecwoc-nishant-rana",
    name: "Nishant Rana",
    initials: "NR",
    avatar: null,
    role: "Program Lead",
    association: "Elite Coders Winter of Code 2027 (ECWoC)",
    category: "Open Source",
    collaboration:
      "Acknowledged as Program Lead during participation in Elite Coders Winter of Code 2027 (ECWoC).",
    links: {},
  },
];

/**
 * Validate, deduplicate, and sanitize collaborator profiles.
 * Prevents duplicate IDs, duplicate people, incomplete records, and invalid URLs.
 */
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
      collaboration,
      links,
    });
  }

  return validated;
}
