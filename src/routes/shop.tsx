import { createFileRoute, redirect } from "@tanstack/react-router";

// The shop page was removed; old /shop links now go to the blends catalog.
export const Route = createFileRoute("/shop")({
  beforeLoad: () => { throw redirect({ to: "/blends", statusCode: 301 }); },
});
