import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button, Field, TextArea, TextInput } from "@/components/ui/primitives";
import { SignInGate } from "@/components/sign-in-gate";
import { CATEGORIES, STAGES, type Stage } from "@/lib/studio-data";
import { useStudio } from "@/lib/studio-store";

export function NewBriefScreen() {
  const ready = useStudio((state) => state.ready);
  const sessionId = useStudio((state) => state.sessionId);
  const createProject = useStudio((state) => state.createProject);
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [tagline, setTagline] = useState("");
  const [summary, setSummary] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("Tools");
  const [stage, setStage] = useState<Stage>("idea");
  const [city, setCity] = useState("Lagos");
  const [tech, setTech] = useState("");
  const [roleTitle, setRoleTitle] = useState("");
  const [roleDetail, setRoleDetail] = useState("");
  const [error, setError] = useState("");

  if (!ready) return <div className="px-5 py-16 text-sm text-muted">Loading studio…</div>;
  if (!sessionId) return <SignInGate title="Post from inside the studio." body="Sign in, then write the brief." />;

  return (
    <div className="mx-auto max-w-2xl px-5 py-8 md:px-10 md:py-10">
      <p className="text-sm text-muted">New brief</p>
      <h1 className="mt-2 font-serif text-4xl tracking-tight text-fg">What are you building?</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        A stranger should understand the work and the seat in one sitting.
      </p>
      <form
        className="mt-8 space-y-5"
        onSubmit={(event) => {
          event.preventDefault();
          const result = createProject({
            name,
            tagline,
            summary,
            category,
            stage,
            city,
            tech: tech
              .split(",")
              .map((item) => item.trim())
              .filter(Boolean),
            roles: [{ title: roleTitle, detail: roleDetail }],
          });
          if (!result.ok) {
            setError(result.error);
            return;
          }
          toast("Brief published");
          void navigate({ to: "/projects/$id", params: { id: result.id } });
        }}
      >
        <Field label="Name">
          <TextInput value={name} onChange={(event) => setName(event.target.value)} required />
        </Field>
        <Field label="One line" hint="What it is, not a slogan.">
          <TextInput value={tagline} onChange={(event) => setTagline(event.target.value)} required />
        </Field>
        <Field label="The brief">
          <TextArea value={summary} onChange={(event) => setSummary(event.target.value)} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Category">
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value as (typeof CATEGORIES)[number])}
              className="h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm text-fg"
            >
              {CATEGORIES.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </Field>
          <Field label="Stage">
            <select
              value={stage}
              onChange={(event) => setStage(event.target.value as Stage)}
              className="h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm text-fg"
            >
              {STAGES.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <Field label="City">
          <TextInput value={city} onChange={(event) => setCity(event.target.value)} />
        </Field>
        <Field label="Tools" hint="Optional. Comma separated.">
          <TextInput value={tech} onChange={(event) => setTech(event.target.value)} placeholder="React, Postgres" />
        </Field>
        <Field label="First open role">
          <TextInput value={roleTitle} onChange={(event) => setRoleTitle(event.target.value)} placeholder="Backend engineer" />
        </Field>
        <Field label="What that person does">
          <TextArea value={roleDetail} onChange={(event) => setRoleDetail(event.target.value)} />
        </Field>
        {error ? <p className="text-sm text-danger">{error}</p> : null}
        <Button type="submit">Publish brief</Button>
      </form>
    </div>
  );
}
