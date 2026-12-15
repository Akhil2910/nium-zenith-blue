import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/careers/")({
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ to: "/careers/jobs" });
  },
});
