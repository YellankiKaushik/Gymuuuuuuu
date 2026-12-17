import { metadataFor } from "../lib/route-metadata";
import { createFileRoute } from "@tanstack/react-router";
import { TrainHub } from "../features/hubs/pages";
export const Route = createFileRoute("/train")({
  head: () => metadataFor("/train"),
  component: TrainHub,
});
