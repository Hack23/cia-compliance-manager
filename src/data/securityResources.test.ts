import { describe, expect, it } from "vitest";
import { SECURITY_LEVEL_VALUES } from "../types/cia";
import type { SecurityResource } from "../types/securityResources";
import securityResourcesDefault, {
  securityResources,
  securityResourcesData,
} from "./securityResources";

const VALID_COMPONENTS = new Set(["availability", "integrity", "confidentiality"]);
const VALID_LEVELS = new Set(Object.keys(SECURITY_LEVEL_VALUES));

// The module exports two parallel collections: the default `securityResources`
// (consumed by securityResourceService) and `securityResourcesData` (the data
// barrel export). Both must stay internally consistent.
const COLLECTIONS: Array<[string, SecurityResource[]]> = [
  ["securityResources", securityResources],
  ["securityResourcesData", securityResourcesData],
];

describe("securityResources data", () => {
  it("exposes non-empty collections via named and default exports", () => {
    expect(securityResourcesDefault).toBe(securityResources);
    for (const [name, collection] of COLLECTIONS) {
      expect(collection.length, name).toBeGreaterThan(0);
    }
  });

  it.each(COLLECTIONS)(
    "%s gives every resource a unique id and required fields",
    (_name, collection) => {
      const ids = collection.map((r) => r.id);
      expect(new Set(ids).size).toBe(ids.length);

      for (const resource of collection) {
        expect(resource.title.length).toBeGreaterThan(0);
        expect((resource.description ?? "").length).toBeGreaterThan(0);
        expect((resource.source ?? "").length).toBeGreaterThan(0);
        expect(String(resource.type).length).toBeGreaterThan(0);
      }
    }
  );

  it.each(COLLECTIONS)("%s uses only real https URLs (no placeholders)", (_name, collection) => {
    for (const resource of collection) {
      expect(resource.url.startsWith("https://")).toBe(true);
      expect(resource.url).not.toContain("example.com");
      expect(resource.url).not.toContain("placeholder");
      expect(() => new URL(resource.url)).not.toThrow();
    }
  });

  it.each(COLLECTIONS)(
    "%s uses only valid components and security levels",
    (_name, collection) => {
      for (const resource of collection) {
        expect((resource.components ?? []).length).toBeGreaterThan(0);
        expect((resource.components ?? []).every((c) => VALID_COMPONENTS.has(c))).toBe(true);
        expect((resource.securityLevels ?? []).length).toBeGreaterThan(0);
        expect((resource.securityLevels ?? []).every((l) => VALID_LEVELS.has(l))).toBe(true);
      }
    }
  );

  it("covers all three CIA components across both collections", () => {
    const covered = new Set(
      [...securityResources, ...securityResourcesData].flatMap((r) => r.components)
    );
    expect(covered).toEqual(new Set(["availability", "integrity", "confidentiality"]));
  });
});
