import { Link, useRouterState } from "@tanstack/react-router";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import type { ReactNode } from "react";
import { Bell, CircleUser, Compass, Home, Plus, Settings, Users } from "lucide-react";
import { Avatar } from "@/components/avatar";
import { buttonStyles } from "@/components/ui/primitives";
import { PERSONAS, personById } from "@/lib/studio-data";
import { useSessionPerson, useStudio } from "@/lib/studio-store";
import { cn } from "@/lib/cn";

function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary font-serif text-lg leading-none text-primary-fg">
        C
      </span>
      {compact ? null : (
        <span className="text-sm font-medium tracking-tight text-fg">
          CreatorVerse <span className="text-muted">NG</span>
        </span>
      )}
    </span>
  );
}

function SkipLink() {
  return (
    <a
      href="#content"
      className="absolute -top-16 left-4 z-50 rounded-lg bg-primary px-3 py-2 text-sm text-primary-fg focus:top-4"
    >
      Skip to content
    </a>
  );
}

export function PublicFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh">
      <SkipLink />
      <header className="sticky top-0 z-30 border-b border-border bg-bg">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5">
          <Link to="/" aria-label="CreatorVerse NG home">
            <Wordmark />
          </Link>
          <nav aria-label="Marketing" className="hidden items-center gap-6 md:flex">
            <Link to="/discover" search={{ open: false }} className="text-sm text-muted hover:text-fg">
              Discover
            </Link>
            <a href="/#pricing" className="text-sm text-muted hover:text-fg">
              Pricing
            </a>
            <a href="/#questions" className="text-sm text-muted hover:text-fg">
              Questions
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/discover" search={{ open: false }} className="text-sm text-muted hover:text-fg md:hidden">
              Discover
            </Link>
            <Link to="/enter" className={buttonStyles({ size: "sm" })}>
              Enter studio
            </Link>
          </div>
        </div>
      </header>
      <div id="content">{children}</div>
    </div>
  );
}

const NAV = [
  { to: "/", label: "Home", icon: Home, exact: true },
  { to: "/discover", label: "Discover", icon: Compass, exact: false },
  { to: "/collaborate", label: "Collaborate", icon: Users, exact: false },
  { to: "/notifications", label: "Alerts", icon: Bell, exact: false },
] as const;

export function StudioFrame({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const person = useSessionPerson();
  const people = useStudio((state) => state.people);
  const sessionId = useStudio((state) => state.sessionId);
  const requests = useStudio((state) => state.requests);
  const projects = useStudio((state) => state.projects);
  const notifications = useStudio((state) => state.notifications);
  const signIn = useStudio((state) => state.signIn);
  const signOut = useStudio((state) => state.signOut);

  const incoming = requests.some(
    (request) =>
      request.status === "pending" && projects.some((project) => project.id === request.projectId && project.ownerId === sessionId),
  );
  const unread = notifications.some((note) => note.userId === sessionId && !note.read);

  function active(to: string, exact: boolean) {
    if (exact) return pathname === to;
    return pathname === to || pathname.startsWith(`${to}/`);
  }

  const profileActive = pathname.startsWith("/profile");

  return (
    <div className="min-h-dvh md:flex">
      <SkipLink />
      <aside className="sticky top-0 z-40 hidden h-dvh w-60 shrink-0 flex-col border-r border-border bg-bg md:flex">
        <Link to="/" className="flex h-16 items-center px-4" aria-label="CreatorVerse NG home">
          <Wordmark />
        </Link>
        <div className="px-3">
          <Link to="/projects/new" className={cn(buttonStyles({ size: "md" }), "w-full")}>
            <Plus size={16} strokeWidth={1.75} aria-hidden />
            New brief
          </Link>
        </div>
        <nav aria-label="Studio" className="mt-4 flex flex-1 flex-col gap-1 px-3">
          {NAV.map((item) => {
            const Icon = item.icon;
            const on = active(item.to, item.exact);
            const dot = (item.to === "/collaborate" && incoming) || (item.to === "/notifications" && unread);
            return (
              <Link
                key={item.to}
                to={item.to}
                search={item.to === "/discover" ? { open: false } : undefined}
                aria-current={on ? "page" : undefined}
                className={cn(
                  "flex h-11 items-center gap-3 rounded-lg px-3 text-sm transition-colors duration-150 ease-out",
                  on ? "bg-surface-2 text-fg" : "text-muted hover:bg-surface-2 hover:text-fg",
                )}
              >
                <Icon size={18} strokeWidth={1.75} aria-hidden />
                <span className="flex-1">{item.label}</span>
                {dot ? <span className="h-1.5 w-1.5 rounded-full bg-fg" aria-label="New" /> : null}
              </Link>
            );
          })}
          {person ? (
            <Link
              to="/profile/$username"
              params={{ username: person.username }}
              aria-current={profileActive ? "page" : undefined}
              className={cn(
                "flex h-11 items-center gap-3 rounded-lg px-3 text-sm transition-colors duration-150 ease-out",
                profileActive ? "bg-surface-2 text-fg" : "text-muted hover:bg-surface-2 hover:text-fg",
              )}
            >
              <Avatar name={person.name} size="sm" />
              <span>Profile</span>
            </Link>
          ) : null}
        </nav>
        <div className="border-t border-border p-3">
          <Link
            to="/settings"
            aria-current={pathname.startsWith("/settings") ? "page" : undefined}
            className={cn(
              "mb-1 flex h-11 items-center gap-3 rounded-lg px-3 text-sm transition-colors duration-150 ease-out",
              pathname.startsWith("/settings") ? "bg-surface-2 text-fg" : "text-muted hover:bg-surface-2 hover:text-fg",
            )}
          >
            <Settings size={18} strokeWidth={1.75} aria-hidden />
            Settings
          </Link>
          {person ? (
            <DropdownMenu.Root>
              <DropdownMenu.Trigger className="flex w-full items-center gap-3 rounded-2xl p-2 text-left hover:bg-surface-2">
                <Avatar name={person.name} size="sm" />
                <span className="min-w-0">
                  <span className="block truncate text-sm text-fg">{person.name}</span>
                  <span className="block truncate text-xs text-muted">{person.city}</span>
                </span>
              </DropdownMenu.Trigger>
              <DropdownMenu.Portal>
                <DropdownMenu.Content
                  side="top"
                  align="start"
                  sideOffset={8}
                  className="z-50 w-56 rounded-xl border border-border bg-surface p-1"
                >
                  <p className="px-3 py-2 text-xs text-faint">Switch studio</p>
                  {PERSONAS.map((personaId) => {
                    const candidate = personById(people, personaId);
                    if (!candidate) return null;
                    return (
                      <DropdownMenu.Item
                        key={personaId}
                        onSelect={() => signIn(personaId)}
                        className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm text-fg outline-none data-highlighted:bg-surface-2"
                      >
                        {candidate.name.split(" ")[0]}
                        {candidate.id === sessionId ? <span className="text-xs text-muted">Current</span> : null}
                      </DropdownMenu.Item>
                    );
                  })}
                  <DropdownMenu.Separator className="my-1 h-px bg-border" />
                  <DropdownMenu.Item
                    onSelect={() => signOut()}
                    className="cursor-pointer rounded-lg px-3 py-2 text-sm text-fg outline-none data-highlighted:bg-surface-2"
                  >
                    Sign out
                  </DropdownMenu.Item>
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>
          ) : null}
        </div>
      </aside>

      <div className="min-w-0 flex-1 pb-24 md:pb-0">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-bg px-4 md:hidden">
          <Link to="/" aria-label="Home">
            <Wordmark />
          </Link>
          <Link to="/projects/new" className={buttonStyles({ size: "sm" })}>
            New brief
          </Link>
        </header>
        <div id="content">{children}</div>
      </div>

      <nav
        aria-label="Studio"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-bg md:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="grid h-16 grid-cols-5">
          {NAV.map((item) => {
            const Icon = item.icon;
            const on = active(item.to, item.exact);
            const dot = (item.to === "/collaborate" && incoming) || (item.to === "/notifications" && unread);
            return (
              <Link
                key={item.to}
                to={item.to}
                search={item.to === "/discover" ? { open: false } : undefined}
                aria-current={on ? "page" : undefined}
                className={cn(
                  "flex flex-col items-center justify-center gap-1 text-xs",
                  on ? "text-fg" : "text-muted",
                )}
              >
                <span className="relative">
                  <Icon size={18} strokeWidth={1.75} aria-hidden />
                  {dot ? <span className="absolute -right-1 -top-0.5 h-1.5 w-1.5 rounded-full bg-fg" /> : null}
                </span>
                {item.label === "Collaborate" ? "Collab" : item.label === "Alerts" ? "Alerts" : item.label}
              </Link>
            );
          })}
          {person ? (
            <Link
              to="/profile/$username"
              params={{ username: person.username }}
              aria-current={profileActive ? "page" : undefined}
              className={cn(
                "flex flex-col items-center justify-center gap-1 text-xs",
                profileActive ? "text-fg" : "text-muted",
              )}
            >
              <CircleUser size={18} strokeWidth={1.75} aria-hidden />
              Profile
            </Link>
          ) : null}
        </div>
      </nav>
    </div>
  );
}

export function Frame({ children }: { children: ReactNode }) {
  const ready = useStudio((state) => state.ready);
  const sessionId = useStudio((state) => state.sessionId);
  if (ready && sessionId) return <StudioFrame>{children}</StudioFrame>;
  return <PublicFrame>{children}</PublicFrame>;
}
