import { metadataFor } from "../lib/route-metadata";
import { createFileRoute } from "@tanstack/react-router";
import { TrackHub } from "../features/hubs/pages";
export const Route = createFileRoute("/track")({
  head: () => metadataFor("/track"),
  component: TrackHub,
});
