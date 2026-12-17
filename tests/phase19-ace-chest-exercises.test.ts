import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import bindings from "../src/content/provenance/exercise-media-bindings.json";
import snapshot from "../src/content/provenance/ace-chest-exercise-snapshot.json";
import sources from "../src/content/provenance/ace-chest-exercise-sources.json";
import verifiedSources from "../src/content/provenance/verified-sources.json";
import {
  exerciseRecords,
  exerciseIdentities,
  validateExercises,
} from "../src/features/exercises/repository";
import { verifyExerciseMediaBindings } from "../scripts/content/exercise-media-bindings";

test("publishes four exact ACE chest exercise identities with scoped sources and no invented dose", () => {
  const records = snapshot.recordIds.map((id) =>
    exerciseRecords.find((record) => record.id === id)!,
  );
  expect(records).toHaveLength(4);
  expect(validateExercises(exerciseRecords)).toEqual([]);
  for (const record of records) {
    const seed = exerciseIdentities.find((item) => item.id === record.id)!;
    expect([record.slug, record.displayName]).toEqual([
      seed.slug,
      seed.displayName,
    ]);
    expect(record.contentStatus).toBe("published");
    expect(record.review?.contentReviewer).toContain("no human review");
    expect(
      record.sources?.some((source) =>
        sources.some(
          (entry) => entry.id === source.id && entry.url === source.url,
        ),
      ),
    ).toBe(true);
    expect(
      record.muscleRoles?.every(
        (role) =>
          role.role === "context-dependent" &&
          role.qualifier?.includes("Anatomy-based"),
      ),
    ).toBe(true);
    for (const row of record.programmingGuidance ?? []) {
      expect(row.setRange).toBeNull();
      expect(row.repRange).toBeNull();
      expect(row.durationSeconds).toBeNull();
      expect(row.restSeconds).toBeNull();
    }
    for (const media of record.media ?? []) {
      const bytes = readFileSync(`public${media.url}`);
      expect(createHash("sha256").update(bytes).digest("hex")).toBe(
        snapshot.mediaHashes[media.url as keyof typeof snapshot.mediaHashes],
      );
      expect(media.alt).toContain("not an anatomical model");
      expect(media.whySelected).toContain("No independent human");
    }
  }
  expect(
    verifyExerciseMediaBindings(
      bindings,
      exerciseRecords,
      verifiedSources,
      (url) => readFileSync(`public${url}`),
    ),
  ).toEqual(bindings);
});
