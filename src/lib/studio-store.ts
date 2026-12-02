import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  NOTES,
  PEOPLE,
  PROJECTS,
  REQUESTS,
  type CollabRequest,
  type CollabStatus,
  type Note,
  type Person,
  type Project,
  type Stage,
} from "@/lib/studio-data";

type CreateProjectInput = {
  name: string;
  tagline: string;
  summary: string;
  category: string;
  stage: Stage;
  city: string;
  tech: string[];
  roles: { title: string; detail: string }[];
};

type ProfileInput = {
  name: string;
  title: string;
  city: string;
  bio: string;
  skills: string[];
  available: boolean;
};

type StudioState = {
  ready: boolean;
  sessionId: string | null;
  people: Person[];
  projects: Project[];
  requests: CollabRequest[];
  notifications: Note[];
  setReady: (ready: boolean) => void;
  signIn: (id: string) => void;
  signOut: () => void;
  toggleSave: (projectId: string) => void;
  publish: (projectId: string) => void;
  toggleMilestone: (projectId: string, milestoneId: string) => void;
  updateProfile: (input: ProfileInput) => void;
  createProject: (input: CreateProjectInput) => { ok: true; id: string } | { ok: false; error: string };
  sendRequest: (input: {
    projectId: string;
    roleId: string;
    note: string;
  }) => { ok: true; id: string } | { ok: false; error: string };
  decide: (
    requestId: string,
    status: Extract<CollabStatus, "accepted" | "declined">,
  ) => { ok: true } | { ok: false; error: string };
  withdraw: (requestId: string) => { ok: true } | { ok: false; error: string };
  reply: (requestId: string, body: string) => { ok: true } | { ok: false; error: string };
  markRead: (noteId: string) => void;
  markAllRead: () => void;
};

function id(prefix: string) {
  return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
}

function slug(name: string) {
  const base = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return `${base || "brief"}-${crypto.randomUUID().slice(0, 4)}`;
}

export const useStudio = create<StudioState>()(
  persist(
    (set, get) => ({
      ready: false,
      sessionId: null,
      people: PEOPLE,
      projects: PROJECTS,
      requests: REQUESTS,
      notifications: NOTES,
      setReady: (ready) => set({ ready }),
      signIn: (sessionId) => set({ sessionId }),
      signOut: () => set({ sessionId: null }),
      toggleSave: (projectId) => {
        const sessionId = get().sessionId;
        if (!sessionId) return;
        set({
          projects: get().projects.map((project) => {
            if (project.id !== projectId) return project;
            const saved = project.savedBy.includes(sessionId);
            return {
              ...project,
              savedBy: saved
                ? project.savedBy.filter((personId) => personId !== sessionId)
                : [...project.savedBy, sessionId],
            };
          }),
        });
      },
      publish: (projectId) => {
        const sessionId = get().sessionId;
        set({
          projects: get().projects.map((project) =>
            project.id === projectId && project.ownerId === sessionId
              ? { ...project, draft: false, accepting: true, updatedLabel: "Just now", freshness: 100 }
              : project,
          ),
        });
      },
      toggleMilestone: (projectId, milestoneId) => {
        const sessionId = get().sessionId;
        set({
          projects: get().projects.map((project) => {
            if (project.id !== projectId || project.ownerId !== sessionId) return project;
            return {
              ...project,
              milestones: project.milestones.map((milestone) =>
                milestone.id === milestoneId ? { ...milestone, done: !milestone.done } : milestone,
              ),
            };
          }),
        });
      },
      updateProfile: (input) => {
        const sessionId = get().sessionId;
        if (!sessionId) return;
        set({
          people: get().people.map((person) =>
            person.id === sessionId
              ? {
                  ...person,
                  name: input.name.trim() || person.name,
                  title: input.title.trim() || person.title,
                  city: input.city.trim() || person.city,
                  bio: input.bio.trim(),
                  skills: input.skills,
                  available: input.available,
                }
              : person,
          ),
        });
      },
      createProject: (input) => {
        const sessionId = get().sessionId;
        if (!sessionId) return { ok: false, error: "Sign in before posting a brief." };
        const name = input.name.trim();
        if (name.length < 2) return { ok: false, error: "Give the brief a name." };
        if (input.tagline.trim().length < 8) return { ok: false, error: "Add a one-line description." };
        const roles = input.roles
          .map((role) => ({ title: role.title.trim(), detail: role.detail.trim() }))
          .filter((role) => role.title.length > 0);
        if (roles.length === 0) return { ok: false, error: "Name at least one open role." };
        const project: Project = {
          id: slug(name),
          name,
          tagline: input.tagline.trim(),
          summary: input.summary.trim() || input.tagline.trim(),
          category: input.category,
          stage: input.stage,
          city: input.city.trim() || "Lagos",
          ownerId: sessionId,
          tech: input.tech,
          roles: roles.map((role) => ({
            id: id("role"),
            title: role.title,
            detail: role.detail || "Open seat.",
            filled: false,
          })),
          milestones: [],
          team: [{ personId: sessionId, role: "Owner" }],
          references: [],
          featured: false,
          accepting: true,
          draft: false,
          savedBy: [],
          freshness: 100,
          updatedLabel: "Just now",
          cover: name.length % 6,
        };
        set({ projects: [project, ...get().projects] });
        return { ok: true, id: project.id };
      },
      sendRequest: ({ projectId, roleId, note }) => {
        const sessionId = get().sessionId;
        if (!sessionId) return { ok: false, error: "Sign in to send a request." };
        const project = get().projects.find((item) => item.id === projectId);
        if (!project || project.draft) return { ok: false, error: "That brief is not open." };
        if (project.ownerId === sessionId) return { ok: false, error: "You own this brief." };
        const role = project.roles.find((item) => item.id === roleId);
        if (!role || role.filled) return { ok: false, error: "That role is no longer open." };
        const pitch = note.trim();
        if (pitch.length < 20) return { ok: false, error: "Write a short note. Twenty characters at least." };
        const duplicate = get().requests.some(
          (request) =>
            request.projectId === projectId && request.fromId === sessionId && request.status === "pending",
        );
        if (duplicate) return { ok: false, error: "You already have a pending request on this brief." };
        const me = get().people.find((person) => person.id === sessionId);
        const requestId = id("req");
        const messageId = id("msg");
        const request: CollabRequest = {
          id: requestId,
          projectId,
          fromId: sessionId,
          roleId,
          note: pitch,
          status: "pending",
          at: "Just now",
          messages: [{ id: messageId, authorId: sessionId, body: pitch, at: "Just now" }],
        };
        const notification: Note = {
          id: id("note"),
          userId: project.ownerId,
          title: `Request for ${project.name}`,
          body: `${me?.name ?? "Someone"} asked to join as ${role.title}.`,
          link: { kind: "request", id: requestId },
          at: "Just now",
          read: false,
        };
        set({
          requests: [request, ...get().requests],
          notifications: [notification, ...get().notifications],
        });
        return { ok: true, id: requestId };
      },
      decide: (requestId, status) => {
        const sessionId = get().sessionId;
        const request = get().requests.find((item) => item.id === requestId);
        if (!sessionId || !request) return { ok: false, error: "Request not found." };
        const project = get().projects.find((item) => item.id === request.projectId);
        if (!project || project.ownerId !== sessionId) return { ok: false, error: "Only the owner can decide." };
        if (request.status !== "pending") return { ok: false, error: "This request is already closed." };
        const role = project.roles.find((item) => item.id === request.roleId);
        const from = get().people.find((person) => person.id === request.fromId);
        const at = "Just now";
        let projects = get().projects;
        let requests = get().requests.map((item) => (item.id === requestId ? { ...item, status } : item));
        if (status === "accepted" && role) {
          projects = projects.map((item) => {
            if (item.id !== project.id) return item;
            const already = item.team.some((member) => member.personId === request.fromId);
            return {
              ...item,
              roles: item.roles.map((candidate) =>
                candidate.id === role.id ? { ...candidate, filled: true } : candidate,
              ),
              team: already ? item.team : [...item.team, { personId: request.fromId, role: role.title }],
              updatedLabel: at,
            };
          });
          requests = requests.map((item) =>
            item.id !== requestId &&
            item.projectId === project.id &&
            item.roleId === role.id &&
            item.status === "pending"
              ? { ...item, status: "declined" }
              : item,
          );
        }
        const notification: Note = {
          id: id("note"),
          userId: request.fromId,
          title: status === "accepted" ? `You're on ${project.name}` : `Request declined`,
          body:
            status === "accepted"
              ? `${project.name} accepted you as ${role?.title ?? "a collaborator"}.`
              : `${project.name} declined the request${role ? ` for ${role.title}` : ""}.`,
          link: { kind: "request", id: requestId },
          at,
          read: false,
        };
        const extra: Note[] = [];
        if (status === "accepted" && role) {
          for (const other of requests) {
            if (
              other.projectId === project.id &&
              other.roleId === role.id &&
              other.status === "declined" &&
              other.id !== requestId &&
              get().requests.find((item) => item.id === other.id)?.status === "pending"
            ) {
              extra.push({
                id: id("note"),
                userId: other.fromId,
                title: `${role.title} was filled`,
                body: `${project.name} filled ${role.title} with someone else.`,
                link: { kind: "project", id: project.id },
                at,
                read: false,
              });
            }
          }
        }
        void from;
        set({
          projects,
          requests,
          notifications: [notification, ...extra, ...get().notifications],
        });
        return { ok: true };
      },
      withdraw: (requestId) => {
        const sessionId = get().sessionId;
        const request = get().requests.find((item) => item.id === requestId);
        if (!sessionId || !request || request.fromId !== sessionId) {
          return { ok: false, error: "You can only withdraw your own request." };
        }
        if (request.status !== "pending") return { ok: false, error: "This request is already closed." };
        const project = get().projects.find((item) => item.id === request.projectId);
        const me = get().people.find((person) => person.id === sessionId);
        set({
          requests: get().requests.map((item) =>
            item.id === requestId ? { ...item, status: "withdrawn" } : item,
          ),
          notifications: project
            ? [
                {
                  id: id("note"),
                  userId: project.ownerId,
                  title: "Request withdrawn",
                  body: `${me?.name ?? "A creator"} withdrew their request on ${project.name}.`,
                  link: { kind: "request", id: requestId },
                  at: "Just now",
                  read: false,
                },
                ...get().notifications,
              ]
            : get().notifications,
        });
        return { ok: true };
      },
      reply: (requestId, body) => {
        const sessionId = get().sessionId;
        const text = body.trim();
        if (!sessionId) return { ok: false, error: "Sign in to reply." };
        if (text.length < 2) return { ok: false, error: "Write a reply." };
        const request = get().requests.find((item) => item.id === requestId);
        if (!request) return { ok: false, error: "Request not found." };
        const project = get().projects.find((item) => item.id === request.projectId);
        const allowed = request.fromId === sessionId || project?.ownerId === sessionId;
        if (!allowed) return { ok: false, error: "You are not on this thread." };
        if (request.status === "declined" || request.status === "withdrawn") {
          return { ok: false, error: "This thread is closed." };
        }
        const me = get().people.find((person) => person.id === sessionId);
        const otherId = sessionId === request.fromId ? project?.ownerId : request.fromId;
        const message = { id: id("msg"), authorId: sessionId, body: text, at: "Just now" };
        set({
          requests: get().requests.map((item) =>
            item.id === requestId ? { ...item, messages: [...item.messages, message] } : item,
          ),
          notifications: otherId
            ? [
                {
                  id: id("note"),
                  userId: otherId,
                  title: `Reply on ${project?.name ?? "a brief"}`,
                  body: `${me?.name ?? "Someone"}: ${text.slice(0, 120)}`,
                  link: { kind: "request", id: requestId },
                  at: "Just now",
                  read: false,
                },
                ...get().notifications,
              ]
            : get().notifications,
        });
        return { ok: true };
      },
      markRead: (noteId) => {
        const sessionId = get().sessionId;
        set({
          notifications: get().notifications.map((note) =>
            note.id === noteId && note.userId === sessionId ? { ...note, read: true } : note,
          ),
        });
      },
      markAllRead: () => {
        const sessionId = get().sessionId;
        set({
          notifications: get().notifications.map((note) =>
            note.userId === sessionId ? { ...note, read: true } : note,
          ),
        });
      },
    }),
    {
      name: "creatorverse-studio-v1",
      skipHydration: true,
      partialize: (state) => ({
        sessionId: state.sessionId,
        people: state.people,
        projects: state.projects,
        requests: state.requests,
        notifications: state.notifications,
      }),
    },
  ),
);

export function useSessionPerson() {
  return useStudio((state) => state.people.find((person) => person.id === state.sessionId) ?? null);
}
