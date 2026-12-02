import { createFileRoute } from "@tanstack/react-router";
import { DiscoverScreen } from "@/components/discover-screen";

export const Route = createFileRoute("/discover")({
  validateSearch: (search: Record<string, unknown>) => ({
    open: search.open === true || search.open === "true" || search.open === "1",
  }),
  head: () => ({ meta: [{ title: "Discover · CreatorVerse NG" }] }),
  component: function DiscoverRoute() {
    const { open } = Route.useSearch();
    return <DiscoverScreen openOnly={open} />;
  },
});
