import { createFileRoute, redirect } from "@tanstack/react-router";

// Preserve saved cart URLs without retaining the old checkout page.
export const Route = createFileRoute("/cart")({
  beforeLoad: () => { throw redirect({ to: "/blends", statusCode: 301 }); },
});
