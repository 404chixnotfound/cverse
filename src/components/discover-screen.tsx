import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ProjectCard } from "@/components/project-card";
import { Avatar } from "@/components/avatar";
import { TextInput } from "@/components/ui/primitives";
import { CATEGORIES, STAGES, openRoles } from "@/lib/studio-data";
import { useStudio } from "@/lib/studio-store";
import { cn } from "@/lib/cn";

export function DiscoverScreen({ openOnly }: { openOnly: boolean }) {
  const projects = useStudio((state) => state.projects);
  const people = useStudio((state) => state.people);
  const sessionId = useStudio((state) => state.sessionId);
  const [tab, setTab] = useState<"briefs" | "people">("briefs");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [stage, setStage] = useState("");
  const [open, setOpen] = useState(openOnly);
  const [featured, setFeatured] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);

  useEffect(() => {
    if (openOnly) setOpen(true);
  }, [openOnly]);

  const q = query.trim().toLowerCase();

  const briefs = useMemo(() => {
    return projects
      .filter((project) => !project.draft)
      .filter((project) => {
        const owner = people.find((person) => person.id === project.ownerId);
        const matchesQuery =
          !q ||
          project.name.toLowerCase().includes(q) ||
          project.tagline.toLowerCase().includes(q) ||
          project.tech.some((tech) => tech.toLowerCase().includes(q)) ||
          (owner?.name.toLowerCase().includes(q) ?? false);
        const matchesCategory = category === "All" || project.category === category;
        const matchesStage = !stage || project.stage === stage;
        const matchesOpen = !open || (project.accepting && openRoles(project).length > 0);
        const matchesFeatured = !featured || project.featured;
        const matchesSaved = !savedOnly || (!!sessionId && project.savedBy.includes(sessionId));
        return matchesQuery && matchesCategory && matchesStage && matchesOpen && matchesFeatured && matchesSaved;
      })
      .sort((a, b) => b.freshness - a.freshness);
  }, [projects, people, q, category, stage, open, featured, savedOnly, sessionId]);

  const creators = useMemo(() => {
    return people.filter((person) => {
      if (!q) return true;
      return (
        person.name.toLowerCase().includes(q) ||
        person.username.toLowerCase().includes(q) ||
        person.title.toLowerCase().includes(q) ||
        person.city.toLowerCase().includes(q) ||
        person.skills.some((skill) => skill.toLowerCase().includes(q)) ||
        person.bio.toLowerCase().includes(q)
      );
    });
  }, [people, q]);

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 md:px-10 md:py-10">
      <p className="text-sm text-muted">Discover</p>
      <h1 className="mt-2 font-serif text-4xl tracking-tight text-fg md:text-5xl">
        {tab === "people" ? "People" : "Briefs"}
      </h1>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
        What is being built, who is building it, and which seats are still open.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-1 rounded-xl border border-border p-1 sm:inline-grid">
        {(
          [
            ["briefs", "Briefs"],
            ["people", "People"],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={tab === value}
            onClick={() => setTab(value)}
            className={cn(
              "h-11 rounded-lg px-4 text-sm transition-colors duration-150 ease-out",
              tab === value ? "bg-primary text-primary-fg" : "text-muted hover:text-fg",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-4">
        <label className="block">
          <span className="sr-only">Search</span>
          <TextInput
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={tab === "people" ? "Search people, skills, cities" : "Search briefs, tools, names"}
          />
        </label>
      </div>

      {tab === "briefs" ? (
        <>
          <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
            {["All", ...CATEGORIES].map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
                className={cn(
                  "h-11 shrink-0 rounded-lg border px-3 text-sm transition-colors duration-150 ease-out",
                  category === item ? "border-fg bg-fg text-bg" : "border-border text-muted hover:text-fg",
                )}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <label className="sr-only" htmlFor="stage-filter">
              Stage
            </label>
            <select
              id="stage-filter"
              value={stage}
              onChange={(event) => setStage(event.target.value)}
              className="h-11 rounded-lg border border-border bg-surface px-3 text-sm text-fg"
            >
              <option value="">Any stage</option>
              {STAGES.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
            <FilterToggle on={open} onClick={() => setOpen((value) => !value)} label="Open roles" />
            <FilterToggle on={featured} onClick={() => setFeatured((value) => !value)} label="Featured" />
            {sessionId ? (
              <FilterToggle on={savedOnly} onClick={() => setSavedOnly((value) => !value)} label="Saved" />
            ) : null}
          </div>

          {briefs.length === 0 ? (
            <p className="mt-12 text-sm text-muted">No briefs match. Clear a filter and look again.</p>
          ) : (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {briefs.map((project) => (
                <ProjectCard key={project.id} project={project} people={people} />
              ))}
            </div>
          )}
        </>
      ) : (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {creators.map((person) => {
            const count = projects.filter((project) => project.ownerId === person.id && !project.draft).length;
            return (
              <li key={person.id}>
                <Link
                  to="/profile/$username"
                  params={{ username: person.username }}
                  className="flex h-full flex-col rounded-3xl border border-border bg-surface p-5 transition-colors duration-150 ease-out hover:border-fg/30"
                >
                  <span className="flex items-start gap-3">
                    <Avatar name={person.name} size="lg" />
                    <span className="min-w-0">
                      <span className="block text-lg font-medium tracking-tight text-fg">{person.name}</span>
                      <span className="mt-1 block text-sm text-muted">
                        {person.title} · {person.city}
                      </span>
                    </span>
                  </span>
                  <span className="mt-4 line-clamp-2 text-sm leading-relaxed text-muted">{person.bio}</span>
                  <span className="mt-4 text-sm text-fg">{person.skills.join(" · ")}</span>
                  <span className="mt-4 flex items-center justify-between text-sm text-muted">
                    <span>{person.available ? "Open to collaborate" : "Not taking new work"}</span>
                    <span className="tabular-nums">
                      {count} brief{count === 1 ? "" : "s"}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function FilterToggle({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cn(
        "h-11 rounded-lg border px-3 text-sm transition-colors duration-150 ease-out",
        on ? "border-fg bg-fg text-bg" : "border-border text-muted hover:text-fg",
      )}
    >
      {label}
    </button>
  );
}
