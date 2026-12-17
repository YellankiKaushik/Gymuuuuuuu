import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, renameSync } from "node:fs";
import { z } from "zod";
import {
  exerciseSchema,
  type Exercise,
} from "../src/features/exercises/schema";
import {
  exerciseIdentities,
  validateExercises,
} from "../src/features/exercises/repository";
import { verifiedSourceSchema } from "../src/features/content-review/schema";

const root = "src/content/provenance/";
const read = (path: string): unknown => JSON.parse(readFileSync(path, "utf8"));
const digest = z.string().regex(/^[a-f0-9]{64}$/);
const snapshot = z
  .strictObject({
    extractedAt: z.iso.datetime(),
    definitionsSha256: digest,
    sourcesSha256: digest,
    recordIds: z.string().array().length(2),
    mediaHashes: z.record(z.string(), digest),
    reviewMethod: z.string().min(50),
  })
  .parse(read(root + "ace-barbell-exercise-snapshot.json"));

for (const [name, expected] of [
  ["definitions", snapshot.definitionsSha256],
  ["sources", snapshot.sourcesSha256],
] as const) {
  const actual = createHash("sha256")
    .update(readFileSync(root + "ace-barbell-exercise-" + name + ".json"))
    .digest("hex");
  if (actual !== expected)
    throw Error("ACE barbell exercise extraction hash mismatch.");
}

const additions = z
  .array(
    z.strictObject({
      sourceId: z.string().min(1),
      record: z.record(z.string(), z.unknown()),
    }),
  )
  .length(2)
  .parse(read(root + "ace-barbell-exercise-definitions.json")) as Array<{
  sourceId: string;
  record: Exercise;
}>;
const sources = verifiedSourceSchema
  .array()
  .length(3)
  .parse(read(root + "ace-barbell-exercise-sources.json"));
const registry = verifiedSourceSchema
  .array()
  .parse(read(root + "verified-sources.json"));

for (const source of sources) {
  if (
    source.reuse === "blocked" ||
    source.extractedAt !== snapshot.extractedAt ||
    JSON.stringify(source) !==
      JSON.stringify(registry.find((entry) => entry.id === source.id))
  )
    throw Error("ACE barbell exercise source is not approved.");
}
if (
  JSON.stringify(additions.map((entry) => entry.record.id)) !==
    JSON.stringify(snapshot.recordIds) ||
  new Set(snapshot.recordIds).size !== 2
)
  throw Error("ACE approved barbell exercise identities changed.");

const knownSources = new Map(registry.map((source) => [source.id, source]));
function sourceType(evidenceType: string) {
  if (evidenceType === "professional_summary")
    return "professional-technique-guide" as const;
  if (["historical_anatomy", "textbook_reference"].includes(evidenceType))
    return "textbook" as const;
  if (evidenceType === "government_guideline")
    return "government-guideline" as const;
  throw Error("Unmapped barbell exercise source type " + evidenceType);
}

const records = additions.map(({ sourceId, record }) => {
  const seed = exerciseIdentities.find((item) => item.id === record.id);
  if (
    !seed ||
    seed.slug !== record.slug ||
    seed.displayName !== record.displayName ||
    record.contentStatus !== "published" ||
    record.reviewRequired !== false
  )
    throw Error("Exercise stable identity or publication state changed.");
  const claimIds = [
    ...(record.muscleRoles ?? []).flatMap((claim) => claim.sourceIds),
    ...(record.jointActions ?? []).flatMap((claim) => claim.sourceIds),
    ...(record.mistakes ?? []).flatMap((claim) => claim.sourceIds),
    ...(record.programmingGuidance ?? []).flatMap((claim) => claim.sourceIds),
  ];
  const sourceIds = [...new Set([sourceId, ...claimIds])];
  const recordSources = sourceIds.map((id) => {
    const source = knownSources.get(id);
    if (!source || source.reuse === "blocked")
      throw Error("Exercise source is unresolved or blocked: " + id);
    return {
      id: source.id,
      title: source.title,
      publisher: source.publisher,
      sourceType: sourceType(source.evidenceType),
      url: source.url,
      doi: null,
      publicationYear: source.sourceDate
        ? Number(source.sourceDate.slice(0, 4))
        : null,
      reviewedAt: source.lastReviewedAt,
      notes: source.limitations.join(" "),
    };
  });
  const versioned = exerciseSchema.parse({
    ...record,
    sources: recordSources,
    review: {
      contentReviewer:
        "Codex source verification; published_personal_use; no human review",
      techniqueReviewedAt: snapshot.extractedAt.slice(0, 10),
      anatomyReviewedAt: snapshot.extractedAt.slice(0, 10),
      safetyReviewedAt: snapshot.extractedAt.slice(0, 10),
      mediaReviewedAt: snapshot.extractedAt.slice(0, 10),
      nextReviewDue: "2027-06-17",
      notes:
        "Technique scope, safety limits and original cue art machine-validated. No independent human or clinical review. Publication does not establish individual suitability.",
    },
  });
  for (const media of versioned.media ?? []) {
    if (
      !/^\/media\/[a-z0-9-]+-cue\.svg$/.test(media.url) ||
      createHash("sha256")
        .update(readFileSync("public" + media.url))
        .digest("hex") !== snapshot.mediaHashes[media.url]
    )
      throw Error("Original barbell exercise media hash mismatch.");
  }
  if (
    versioned.programmingGuidance?.some((row) =>
      [row.setRange, row.repRange, row.durationSeconds, row.restSeconds].some(
        (range) => range != null,
      ),
    )
  )
    throw Error(
      "Technique sources cannot acquire invented numeric programming or durations.",
    );
  return versioned;
});

const path = "src/content/exercises/records.json";
const current = exerciseSchema.array().parse(read(path));
for (const record of records) {
  const prior = current.find((entry) => entry.id === record.id);
  if (prior && JSON.stringify(prior) !== JSON.stringify(record))
    throw Error("Published exercise version cannot be overwritten.");
}
const proposed = [
  ...current,
  ...records.filter(
    (record) => !current.some((prior) => prior.id === record.id),
  ),
];
const errors = validateExercises(proposed);
if (errors.length) throw Error(errors.join("; "));
const output = JSON.stringify(proposed, null, 2) + "\n";
if (process.argv.includes("--check")) {
  if (readFileSync(path, "utf8") !== output)
    throw Error("ACE barbell exercise publication output is stale.");
} else {
  writeFileSync(path + ".tmp", output);
  renameSync(path + ".tmp", path);
}
console.log(
  "Validated two source-scoped ACE barbell techniques, original cue diagrams and unknown numeric programming.",
);
