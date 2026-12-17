import { metadataFor } from "../lib/route-metadata";
import { createFileRoute } from "@tanstack/react-router";
import { ToolsHub } from "../features/hubs/pages";
export const Route = createFileRoute("/tools")({
  head: () => metadataFor("/tools"),
  component: ToolsHub,
});
