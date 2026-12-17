import { metadataFor } from "../lib/route-metadata";
import { createFileRoute } from "@tanstack/react-router";
import { EatHub } from "../features/hubs/pages";
export const Route = createFileRoute("/eat")({
  head: () => metadataFor("/eat"),
  component: EatHub,
});
