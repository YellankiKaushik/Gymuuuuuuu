import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import bindings from "../src/content/provenance/exercise-media-bindings.json";
import snapshot from "../src/content/provenance/ace-barbell-exercise-snapshot.json";
import definitions from "../src/content/provenance/ace-barbell-exercise-definitions.json";
import sources from "../src/content/provenance/ace-barbell-exercise-sources.json";
import verifiedSources from "../src/content/provenance/verified-sources.json";
import {
  exerciseRecords,
  exerciseIdentities,
  validateExercises,
} from "../src/features/exercises/repository";
import { verifyExerciseMediaBindings } from "../scripts/content/exercise-media-bindings";

test("publishes the exact ACE barbell exercise identities with qualified anatomy and unknown dose", () => {
  const records = snapshot.recordIds.map((id) =>
    exerciseRecords.find((record) => record.id === id)!,
  );
  expect(records).toHaveLength(2);
  expect(validateExercises(exerciseRecords)).toEqual([]);
  expect(
    createHash("sha256")
      .update(
        readFileSync(
          "src/content/provenance/ace-barbell-exercise-definitions.json",
        ),
      )
      .digest("hex"),
  ).toBe(snapshot.definitionsSha256);
  expect(
    createHash("sha256")
      .update(
        readFileSync(
          "src/content/provenance/ace-barbell-exercise-sources.json",
        ),
      )
      .digest("hex"),
  ).toBe(snapshot.sourcesSha256);

  for (const record of records) {
    const seed = exerciseIdentities.find((item) => item.id === record.id)!;
    expect([record.slug, record.displayName]).toEqual([
      seed.slug,
      seed.displayName,
    ]);
    expect(record.contentStatus).toBe("published");
    expect(record.review?.contentReviewer).toContain("no human review");
    expect(record.muscleRoles?.length).toBeGreaterThan(0);
    expect(
      record.muscleRoles?.every(
        (role) =>
          role.role === "context-dependent" &&
          role.qualifier?.includes("no exercise activation percentage"),
      ),
    ).toBe(true);
    expect(
      record.sources?.some((source) =>
        sources.some(
          (entry) => entry.id === source.id && entry.url === source.url,
        ),
      ),
    ).toBe(true);

    for (const row of record.programmingGuidance ?? []) {
      expect(row.setRange).toBeNull();
      expect(row.repRange).toBeNull();
      expect(row.durationSeconds).toBeNull();
      expect(row.restSeconds).toBeNull();
    }
    for (const media of record.media ?? []) {
      const bytes = readFileSync("public" + media.url);
      expect(createHash("sha256").update(bytes).digest("hex")).toBe(
        snapshot.mediaHashes[media.url as keyof typeof snapshot.mediaHashes],
      );
      expect(media.alt).toContain("not a complete demonstration");
      expect(media.whySelected).toContain("no independent human");
    }
  }

  expect(definitions.map((entry) => entry.record.id)).toEqual(
    snapshot.recordIds,
  );
  expect(
    sources.every((entry) =>
      verifiedSources.some((source) => source.id === entry.id),
    ),
  ).toBe(true);
  expect(
    verifyExerciseMediaBindings(
      bindings,
      exerciseRecords,
      verifiedSources,
      (url) => readFileSync("public" + url),
    ),
  ).toEqual(bindings);
});
