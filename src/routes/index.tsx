import { createFileRoute } from "@tanstack/react-router";
import { Marketing } from "@/components/marketing";
import { StudioHome } from "@/components/studio-home";
import { useStudio } from "@/lib/studio-store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [{ title: "CreatorVerse NG — Build. Showcase. Collaborate." }],
  }),
  component: Home,
});

function Home() {
  const ready = useStudio((state) => state.ready);
  const sessionId = useStudio((state) => state.sessionId);
  if (ready && sessionId) return <StudioHome />;
  return <Marketing />;
}
