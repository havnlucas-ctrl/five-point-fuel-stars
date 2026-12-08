import { createFileRoute, redirect } from "@tanstack/react-router";

// Fundraising was folded into Donations; keep old links working.
export const Route = createFileRoute("/fundraising")({ beforeLoad: () => { throw redirect({ to: "/donations", statusCode: 301 }); } });
