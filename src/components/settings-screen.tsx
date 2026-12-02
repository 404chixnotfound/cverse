import { useState } from "react";
import { toast } from "sonner";
import { Button, Field, TextArea, TextInput } from "@/components/ui/primitives";
import { SignInGate } from "@/components/sign-in-gate";
import { useSessionPerson, useStudio } from "@/lib/studio-store";

export function SettingsScreen() {
  const ready = useStudio((state) => state.ready);
  const person = useSessionPerson();
  const updateProfile = useStudio((state) => state.updateProfile);
  const signOut = useStudio((state) => state.signOut);

  if (!ready) return <div className="px-5 py-16 text-sm text-muted">Loading studio…</div>;
  if (!person) return <SignInGate title="Settings belong to a studio." body="Sign in to edit your profile." />;

  return (
    <SettingsForm
      key={person.id}
      name={person.name}
      title={person.title}
      city={person.city}
      bio={person.bio}
      skills={person.skills.join(", ")}
      available={person.available}
      plan={person.plan}
      onSave={(input) => {
        updateProfile(input);
        toast("Profile saved");
      }}
      onSignOut={signOut}
    />
  );
}

function SettingsForm({
  name,
  title,
  city,
  bio,
  skills,
  available,
  plan,
  onSave,
  onSignOut,
}: {
  name: string;
  title: string;
  city: string;
  bio: string;
  skills: string;
  available: boolean;
  plan: "starter" | "creator";
  onSave: (input: {
    name: string;
    title: string;
    city: string;
    bio: string;
    skills: string[];
    available: boolean;
  }) => void;
  onSignOut: () => void;
}) {
  const [draft, setDraft] = useState({ name, title, city, bio, skills, available });

  return (
    <div className="mx-auto max-w-2xl px-5 py-8 md:px-10 md:py-10">
      <p className="text-sm text-muted">Settings</p>
      <h1 className="mt-2 font-serif text-4xl tracking-tight text-fg">Profile</h1>
      <form
        className="mt-8 space-y-5"
        onSubmit={(event) => {
          event.preventDefault();
          onSave({
            ...draft,
            skills: draft.skills
              .split(",")
              .map((item) => item.trim())
              .filter(Boolean),
          });
        }}
      >
        <Field label="Name">
          <TextInput value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} />
        </Field>
        <Field label="Title">
          <TextInput value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} />
        </Field>
        <Field label="City">
          <TextInput value={draft.city} onChange={(event) => setDraft({ ...draft, city: event.target.value })} />
        </Field>
        <Field label="Bio">
          <TextArea value={draft.bio} onChange={(event) => setDraft({ ...draft, bio: event.target.value })} />
        </Field>
        <Field label="Skills" hint="Separate with commas.">
          <TextInput value={draft.skills} onChange={(event) => setDraft({ ...draft, skills: event.target.value })} />
        </Field>
        <label className="flex items-center justify-between gap-4 rounded-3xl border border-border px-4 py-3">
          <span>
            <span className="block text-sm font-medium text-fg">Open to collaborate</span>
            <span className="mt-1 block text-sm text-muted">Shows on your profile and in Discover.</span>
          </span>
          <input
            type="checkbox"
            checked={draft.available}
            onChange={(event) => setDraft({ ...draft, available: event.target.checked })}
            className="h-5 w-5"
          />
        </label>
        <Button type="submit">Save profile</Button>
      </form>

      <section className="mt-14">
        <h2 className="font-serif text-3xl text-fg">Plan</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          You are on the {plan === "creator" ? "Creator" : "Starter"} plan.
          {plan === "creator" ? " Briefs can be featured, and requests are unlimited." : " Three published briefs and three requests."}
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-3xl border border-border p-4">
            <p className="text-sm font-medium text-fg">Starter · ₦0</p>
            <p className="mt-2 text-sm text-muted">A public profile and a small board.</p>
          </div>
          <div className="rounded-3xl border border-border p-4">
            <p className="text-sm font-medium text-fg">Creator · ₦1,500</p>
            <p className="mt-2 text-sm text-muted">Unlimited briefs, featured placement, priority search.</p>
          </div>
        </div>
        <button
          type="button"
          className="mt-4 text-sm text-muted underline-offset-4 hover:text-fg hover:underline"
          onClick={() => toast("Billing is not connected in this preview.")}
        >
          Manage plan
        </button>
      </section>

      <section className="mt-14 border-t border-border pt-6">
        <button type="button" onClick={onSignOut} className="text-sm text-danger">
          Sign out
        </button>
      </section>
    </div>
  );
}
