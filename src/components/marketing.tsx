import { Link } from "@tanstack/react-router";
import { ProjectCard } from "@/components/project-card";
import { buttonStyles } from "@/components/ui/primitives";
import { openRoles, personById, stageLabel } from "@/lib/studio-data";
import { useStudio } from "@/lib/studio-store";

const STEPS = [
  {
    n: "01",
    title: "Post the brief",
    body: "Say what you are building, where it stands, and what done looks like. Ideas are welcome. So are half-built products.",
  },
  {
    n: "02",
    title: "Name the open roles",
    body: "A seat is a job, not a vibe. Designer, editor, linguist, engineer — each role says what the person will actually do.",
  },
  {
    n: "03",
    title: "Read the requests",
    body: "People write to a role. You accept, decline, or keep talking. The thread is the only inbox.",
  },
  {
    n: "04",
    title: "Record the team",
    body: "Accepted collaborators sit on the brief. Credit and ownership stay between you. The studio does not decide them.",
  },
];

const FAQ = [
  {
    q: "Is the starter plan free?",
    a: "Yes. Three published briefs and three collaboration requests cost nothing. The Creator plan is ₦1,500 a month for unlimited briefs, a featured slot, and priority in search.",
  },
  {
    q: "Who owns the work?",
    a: "You and the people you accept. CreatorVerse records who is on the team. It does not take equity, hold a contract, or settle a dispute about credit.",
  },
  {
    q: "Do I need a finished product?",
    a: "No. A clear idea with a role to fill is enough. Mark the stage honestly so people know what they are walking into.",
  },
  {
    q: "Do you handle payment between collaborators?",
    a: "No. If money changes hands, that is between you. The studio does not escrow, vet, or guarantee a payment.",
  },
];

export function Marketing() {
  const projects = useStudio((state) => state.projects);
  const people = useStudio((state) => state.people);
  const live = projects.filter((project) => !project.draft);
  const featured = live.filter((project) => project.featured).slice(0, 3);
  const openings = live.reduce((sum, project) => sum + openRoles(project).length, 0);
  const cities = new Set(live.map((project) => project.city)).size;
  const spotlight = live.find((project) => project.id === "marketday") ?? featured[0];
  const owner = spotlight ? personById(people, spotlight.ownerId) : null;

  return (
    <div>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-12 md:grid-cols-12 md:gap-12 md:pb-20 md:pt-16">
        <div className="md:col-span-7">
          <p className="text-sm text-muted">For developers, designers and creators</p>
          <h1 className="mt-4 max-w-xl font-serif text-5xl leading-tight tracking-tight text-balance text-fg md:text-6xl">
            Show the work. Name the gap. Choose the team.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-pretty text-muted">
            CreatorVerse is where indie builders post a project, list the roles they still need, and review the people who want the seat.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/enter" className={buttonStyles({ size: "lg" })}>
              Enter the studio
            </Link>
            <Link to="/discover" search={{ open: true }} className={buttonStyles({ variant: "secondary", size: "lg" })}>
              Browse open roles
            </Link>
          </div>
        </div>

        {spotlight ? (
          <Link
            to="/projects/$id"
            params={{ id: spotlight.id }}
            className="block rounded-3xl border border-border bg-surface p-4 transition-colors duration-150 ease-out hover:border-fg/25 md:col-span-5"
          >
            <p className="text-xs uppercase tracking-widest text-faint">Open brief</p>
            <h2 className="mt-3 font-serif text-3xl text-fg">{spotlight.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{spotlight.tagline}</p>
            <p className="mt-4 text-sm text-muted">
              {stageLabel(spotlight.stage)} · {spotlight.city}
              {owner ? ` · ${owner.name}` : ""}
            </p>
            <ul className="mt-5 divide-y divide-border border-y border-border">
              {spotlight.roles.slice(0, 3).map((role) => (
                <li key={role.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                  <span className="text-fg">{role.title}</span>
                  <span className={role.filled ? "text-faint" : "text-fg"}>{role.filled ? "Filled" : "Open"}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm font-medium text-fg">Read the brief</p>
          </Link>
        ) : null}
      </section>

      <section className="border-y border-border">
        <dl className="mx-auto grid max-w-6xl grid-cols-3 px-5">
          {[
            { value: live.length, label: "Briefs" },
            { value: openings, label: "Open roles" },
            { value: cities, label: "Cities" },
          ].map((item) => (
            <div key={item.label} className="border-border py-6 md:py-8 [&:not(:last-child)]:border-r">
              <dt className="text-sm text-muted">{item.label}</dt>
              <dd className="mt-1 font-serif text-4xl tabular-nums text-fg">{item.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="how" className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-serif text-4xl tracking-tight text-fg">How a collaboration starts</h2>
        <ol className="mt-10 grid gap-10 md:grid-cols-4">
          {STEPS.map((step) => (
            <li key={step.n}>
              <p className="font-serif text-2xl text-faint">{step.n}</p>
              <h3 className="mt-3 text-lg font-medium text-fg">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-serif text-4xl tracking-tight text-fg">Briefs on the board</h2>
          <Link to="/discover" search={{ open: false }} className="text-sm text-muted hover:text-fg">
            All briefs
          </Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} people={people} />
          ))}
        </div>
      </section>

      <section className="border-y border-border">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-12">
          <p className="font-serif text-3xl leading-snug text-fg md:col-span-7">
            “You keep the work. The studio only keeps the record of who built it.”
          </p>
          <p className="text-sm leading-relaxed text-muted md:col-span-5 md:pt-2">
            Developers, designers, editors, illustrators, game makers and writers. Lagos, Abuja, Accra, Kano, Dakar, Enugu, Ibadan. The brief is the object. The profile is how someone decides to write to you.
          </p>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
        <h2 className="font-serif text-4xl tracking-tight text-fg">Pricing</h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
          Start free. Pay only when the board is part of how you find a team.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <article className="rounded-3xl border border-border p-6">
            <h3 className="text-lg font-medium text-fg">Starter</h3>
            <p className="mt-4 font-serif text-4xl text-fg">
              ₦0 <span className="font-sans text-base text-muted">/ month</span>
            </p>
            <ul className="mt-6 space-y-2 text-sm leading-relaxed text-muted">
              <li>Up to 3 published briefs</li>
              <li>3 collaboration requests</li>
              <li>A public profile</li>
            </ul>
          </article>
          <article className="rounded-3xl border border-fg/30 bg-surface p-6">
            <h3 className="text-lg font-medium text-fg">Creator</h3>
            <p className="mt-4 font-serif text-4xl text-fg">
              ₦1,500 <span className="font-sans text-base text-muted">/ month</span>
            </p>
            <ul className="mt-6 space-y-2 text-sm leading-relaxed text-muted">
              <li>Unlimited briefs and requests</li>
              <li>Featured on the board</li>
              <li>Priority when people search</li>
            </ul>
          </article>
        </div>
      </section>

      <section id="questions" className="mx-auto max-w-3xl scroll-mt-20 px-5 pb-20">
        <h2 className="font-serif text-4xl tracking-tight text-fg">Questions</h2>
        <div className="mt-8 border-t border-border">
          {FAQ.map((item) => (
            <details key={item.q} className="group border-b border-border py-4">
              <summary className="flex items-center justify-between gap-4 text-base font-medium text-fg">
                {item.q}
                <span className="text-muted transition-transform duration-150 ease-out group-open:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-16 md:flex-row md:items-end">
          <div>
            <h2 className="font-serif text-4xl tracking-tight text-fg">Bring a brief, or answer one.</h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
              Step into the studio as Adaeze or Chinedu and use the board as it stands.
            </p>
          </div>
          <Link to="/enter" className={buttonStyles({ size: "lg" })}>
            Enter the studio
          </Link>
        </div>
        <footer className="border-t border-border">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>CreatorVerse NG</p>
            <p>Build. Showcase. Collaborate.</p>
          </div>
        </footer>
      </section>
    </div>
  );
}
