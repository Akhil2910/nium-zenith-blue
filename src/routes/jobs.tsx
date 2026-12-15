import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/jobs")({
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ to: "/careers/jobs" });
  },
});
