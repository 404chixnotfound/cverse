import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { Avatar } from "@/components/avatar";
import { ProjectCard } from "@/components/project-card";
import { Button } from "@/components/ui/primitives";
import { useSessionPerson, useStudio } from "@/lib/studio-store";

export function ProfileScreen({ username }: { username: string }) {
  const people = useStudio((state) => state.people);
  const projects = useStudio((state) => state.projects);
  const session = useSessionPerson();
  const person = people.find((item) => item.username === username) ?? null;
  const [reported, setReported] = useState(false);

  if (!person) {
    return (
      <div className="mx-auto max-w-lg px-5 py-20">
        <h1 className="font-serif text-4xl text-fg">No one by that name.</h1>
        <Link to="/discover" search={{ open: false }} className="mt-4 inline-block text-sm underline">
          Find people
        </Link>
      </div>
    );
  }

  const mine = session?.id === person.id;
  const briefs = projects.filter((project) => project.ownerId === person.id && (mine || !project.draft));

  return (
    <div className="mx-auto max-w-5xl px-5 py-8 md:px-10 md:py-10">
      <div className="rounded-3xl border border-border bg-surface-2 p-6 md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <Avatar name={person.name} size="lg" />
            <div>
              <p className="text-xs uppercase tracking-widest text-faint">{person.city}</p>
              <h1 className="mt-2 font-serif text-4xl tracking-tight text-fg md:text-5xl">{person.name}</h1>
              <p className="mt-2 text-base text-muted">{person.title}</p>
            </div>
          </div>
          {mine ? (
            <Link
              to="/settings"
              className="inline-flex h-11 items-center rounded-lg border border-border bg-bg px-4 text-sm text-fg hover:bg-surface"
            >
              Edit profile
            </Link>
          ) : null}
        </div>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-fg">{person.bio}</p>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-3 border-t border-border pt-4">
          <div>
            <p className="text-sm text-muted">{person.skills.join(" · ")}</p>
            <p className="mt-1 text-sm text-faint">{person.plan === "creator" ? "Creator plan" : "Starter plan"}</p>
          </div>
          <p className={person.available ? "text-sm text-success" : "text-sm text-muted"}>
            {person.available ? "Open to collaborate" : "Not taking new work"}
          </p>
        </div>
      </div>

      <h2 className="mt-12 font-serif text-3xl text-fg">Briefs</h2>
      {briefs.length === 0 ? (
        <p className="mt-4 text-sm text-muted">No published briefs yet.</p>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {briefs.map((project) => (
            <ProjectCard key={project.id} project={project} people={people} />
          ))}
        </div>
      )}

      {mine ? null : (
        <details className="mt-12 max-w-xl border-t border-border pt-4">
          <summary className="text-sm text-muted">Report this profile</summary>
          {reported ? (
            <p className="mt-3 text-sm text-muted">Report noted in this preview.</p>
          ) : (
            <form
              className="mt-3"
              onSubmit={(event) => {
                event.preventDefault();
                setReported(true);
                toast("Report noted");
              }}
            >
              <Button type="submit" variant="secondary">
                File report
              </Button>
            </form>
          )}
        </details>
      )}
    </div>
  );
}
