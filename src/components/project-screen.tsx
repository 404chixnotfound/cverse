import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { Avatar } from "@/components/avatar";
import { Cover } from "@/components/cover";
import { Button, Field, StatusText, TextArea } from "@/components/ui/primitives";
import { openRoles, personById, stageLabel } from "@/lib/studio-data";
import { useStudio } from "@/lib/studio-store";

export function ProjectScreen({ id }: { id: string }) {
  const navigate = useNavigate();
  const project = useStudio((state) => state.projects.find((item) => item.id === id) ?? null);
  const people = useStudio((state) => state.people);
  const requests = useStudio((state) => state.requests);
  const sessionId = useStudio((state) => state.sessionId);
  const toggleSave = useStudio((state) => state.toggleSave);
  const publish = useStudio((state) => state.publish);
  const toggleMilestone = useStudio((state) => state.toggleMilestone);
  const sendRequest = useStudio((state) => state.sendRequest);

  const [tab, setTab] = useState<"brief" | "roles" | "milestones" | "team">("brief");
  const [roleId, setRoleId] = useState("");
  const [note, setNote] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const [reported, setReported] = useState(false);

  if (!project) {
    return (
      <div className="mx-auto max-w-lg px-5 py-24">
        <h1 className="font-serif text-4xl text-fg">This brief is not on the board.</h1>
        <Link to="/discover" search={{ open: false }} className="mt-6 inline-block text-sm text-fg underline">
          Back to discover
        </Link>
      </div>
    );
  }

  const isOwner = sessionId === project.ownerId;
  if (project.draft && !isOwner) {
    return (
      <div className="mx-auto max-w-lg px-5 py-24">
        <h1 className="font-serif text-4xl text-fg">This brief is still a draft.</h1>
        <p className="mt-3 text-sm text-muted">Only the owner can see it until it is published.</p>
      </div>
    );
  }

  const owner = personById(people, project.ownerId);
  const openings = openRoles(project);
  const saved = !!sessionId && project.savedBy.includes(sessionId);
  const mine = requests.find(
    (request) => request.projectId === project.id && request.fromId === sessionId && request.status === "pending",
  );
  const selectedRole = roleId || openings[0]?.id || "";

  function onRequest() {
    if (!agreed) {
      setError("Confirm that ownership stays between you and the team.");
      return;
    }
    const result = sendRequest({ projectId: project!.id, roleId: selectedRole, note });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setError("");
    setNote("");
    toast("Request sent");
    void navigate({ to: "/collaborate/$id", params: { id: result.id } });
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast("Link copied");
    } catch {
      toast("Could not copy the link");
    }
  }

  return (
    <article className="mx-auto max-w-5xl px-5 py-8 md:px-10 md:py-10">
      <Cover
        variant={project.cover}
        label={project.name}
        kicker={project.draft ? "Draft" : project.category}
        meta={`${stageLabel(project.stage)} · ${project.city}`}
        heading
        className="min-h-56 rounded-3xl border border-border p-6 md:min-h-64 md:p-8"
      />
      <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
        <p className="max-w-2xl text-base leading-relaxed text-muted">{project.tagline}</p>
        <div className="flex gap-2">
          <Button type="button" variant="secondary" onClick={() => void copyLink()}>
            Copy link
          </Button>
          {sessionId && !isOwner ? (
            <Button type="button" variant="secondary" onClick={() => toggleSave(project.id)}>
              {saved ? "Saved" : "Save"}
            </Button>
          ) : null}
        </div>
      </div>
      {owner ? (
        <Link
          to="/profile/$username"
          params={{ username: owner.username }}
          className="mt-6 inline-flex items-center gap-3"
        >
          <Avatar name={owner.name} size="sm" />
          <span>
            <span className="block text-sm font-medium text-fg">{owner.name}</span>
            <span className="block text-sm text-muted">
              {owner.title} · {owner.city}
            </span>
          </span>
        </Link>
      ) : null}

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div>
            <div className="flex gap-1 overflow-x-auto border-b border-border">
              {(
                [
                  ["brief", "Brief"],
                  ["roles", "Roles"],
                  ["milestones", "Milestones"],
                  ["team", "Team"],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={tab === value}
                  onClick={() => setTab(value)}
                  className={
                    tab === value
                      ? "h-11 shrink-0 border-b border-fg px-3 text-sm text-fg"
                      : "h-11 shrink-0 px-3 text-sm text-muted hover:text-fg"
                  }
                >
                  {label}
                </button>
              ))}
            </div>

            {tab === "brief" && (
              <div className="mt-6 max-w-2xl">
                <p className="text-base leading-relaxed text-fg">{project.summary}</p>
                {project.tech.length > 0 ? (
                  <p className="mt-6 text-sm text-muted">{project.tech.join(" · ")}</p>
                ) : null}
                {project.references.length > 0 ? (
                  <div className="mt-8">
                    <h2 className="text-sm font-medium text-fg">References</h2>
                    <ul className="mt-2 space-y-1 text-sm text-muted">
                      {project.references.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            )}

            {tab === "roles" && (
              <ul className="mt-4 divide-y divide-border">
                {project.roles.map((role) => (
                  <li key={role.id} className="py-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <h2 className="text-base font-medium text-fg">{role.title}</h2>
                      <StatusText tone={role.filled ? "neutral" : "success"}>{role.filled ? "Filled" : "Open"}</StatusText>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{role.detail}</p>
                  </li>
                ))}
              </ul>
            )}

            {tab === "milestones" && (
              <ul className="mt-4">
                {project.milestones.length === 0 ? (
                  <li className="text-sm text-muted">No milestones yet.</li>
                ) : (
                  project.milestones.map((milestone) => (
                    <li key={milestone.id} className="border-b border-border">
                      {isOwner ? (
                        <button
                          type="button"
                          onClick={() => toggleMilestone(project.id, milestone.id)}
                          className="flex w-full items-center justify-between gap-3 py-4 text-left"
                        >
                          <span className={milestone.done ? "text-sm text-muted line-through" : "text-sm text-fg"}>
                            {milestone.title}
                          </span>
                          <span className="text-xs text-muted">{milestone.done ? "Done" : "Mark done"}</span>
                        </button>
                      ) : (
                        <div className="flex items-center justify-between gap-3 py-4">
                          <span className={milestone.done ? "text-sm text-muted line-through" : "text-sm text-fg"}>
                            {milestone.title}
                          </span>
                          <span className="text-xs text-muted">{milestone.done ? "Done" : "Open"}</span>
                        </div>
                      )}
                    </li>
                  ))
                )}
              </ul>
            )}

            {tab === "team" && (
              <ul className="mt-4 divide-y divide-border">
                {project.team.map((member) => {
                  const person = personById(people, member.personId);
                  if (!person) return null;
                  return (
                    <li key={member.personId}>
                      <Link
                        to="/profile/$username"
                        params={{ username: person.username }}
                        className="flex items-center gap-3 py-4"
                      >
                        <Avatar name={person.name} size="sm" />
                        <span>
                          <span className="block text-sm font-medium text-fg">{person.name}</span>
                          <span className="block text-sm text-muted">{member.role}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <aside className="h-fit rounded-3xl border border-border p-4 lg:sticky lg:top-8">
            {project.draft && isOwner ? (
              <div>
                <h2 className="text-lg font-medium text-fg">Still a draft</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">Publish it when the brief is something you would send to a stranger.</p>
                <Button type="button" className="mt-4 w-full" onClick={() => publish(project.id)}>
                  Publish brief
                </Button>
              </div>
            ) : isOwner ? (
              <div>
                <h2 className="text-lg font-medium text-fg">You own this brief</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {openings.length === 0
                    ? "Every listed role is filled."
                    : `${openings.length} role${openings.length === 1 ? "" : "s"} still open. Requests arrive in Collaborate.`}
                </p>
                <Link to="/collaborate" className="mt-4 inline-block text-sm font-medium text-fg underline-offset-4 hover:underline">
                  Open inbox
                </Link>
              </div>
            ) : !sessionId ? (
              <div>
                <h2 className="text-lg font-medium text-fg">Request a seat</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">Sign in to write to the owner. The note is the whole application.</p>
                <Link
                  to="/enter"
                  className="mt-4 inline-flex h-11 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-fg"
                >
                  Enter the studio
                </Link>
              </div>
            ) : mine ? (
              <div>
                <h2 className="text-lg font-medium text-fg">Request pending</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">The owner has your note. You can add to the thread or withdraw.</p>
                <Link
                  to="/collaborate/$id"
                  params={{ id: mine.id }}
                  className="mt-4 inline-block text-sm font-medium text-fg underline-offset-4 hover:underline"
                >
                  Open thread
                </Link>
              </div>
            ) : openings.length === 0 ? (
              <div>
                <h2 className="text-lg font-medium text-fg">No open roles</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">This brief is not taking requests right now.</p>
              </div>
            ) : (
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  onRequest();
                }}
              >
                <h2 className="text-lg font-medium text-fg">Request a seat</h2>
                <div className="mt-4">
                  <Field label="Role">
                    <select
                      value={selectedRole}
                      onChange={(event) => setRoleId(event.target.value)}
                      className="h-11 w-full rounded-lg border border-border bg-bg px-3 text-sm text-fg"
                    >
                      {openings.map((role) => (
                        <option key={role.id} value={role.id}>
                          {role.title}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>
                <div className="mt-4">
                  <Field label="Note" hint="Say what you have shipped that is close to this, and how you would start.">
                    <TextArea value={note} onChange={(event) => setNote(event.target.value)} maxLength={600} />
                  </Field>
                </div>
                <label className="mt-4 flex items-start gap-3 text-sm leading-relaxed text-muted">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(event) => setAgreed(event.target.checked)}
                    className="mt-1 h-4 w-4 accent-white"
                  />
                  Credit and ownership stay between us. The studio only records the team.
                </label>
                {error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}
                <Button type="submit" className="mt-4 w-full">
                  Send request
                </Button>
              </form>
            )}
          </aside>
        </div>

        <details className="mt-12 max-w-xl border-t border-border pt-4">
          <summary className="text-sm text-muted">Report this brief</summary>
          {reported ? (
            <p className="mt-3 text-sm text-muted">Report noted in this preview. A moderator would see it on the live studio.</p>
          ) : (
            <form
              className="mt-3"
              onSubmit={(event) => {
                event.preventDefault();
                setReported(true);
                toast("Report noted");
              }}
            >
              <label className="block text-sm text-muted">
                Reason
                <select className="mt-2 h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm text-fg" defaultValue="Misleading">
                  <option>Spam</option>
                  <option>Harassment</option>
                  <option>Misleading</option>
                  <option>Something else</option>
                </select>
              </label>
              <Button type="submit" variant="secondary" className="mt-3">
                File report
              </Button>
            </form>
          )}
        </details>
    </article>
  );
}
