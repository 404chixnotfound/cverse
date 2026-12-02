import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { b as useSessionPerson, f as Avatar, o as Button, r as Route$2, x as useStudio } from "./router-BevAYSwp.mjs";
import { t as ProjectCard } from "./project-card-CGHaR9WP.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/profile._username-C1x2na2J.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProfileScreen({ username }) {
	const people = useStudio((state) => state.people);
	const projects = useStudio((state) => state.projects);
	const session = useSessionPerson();
	const person = people.find((item) => item.username === username) ?? null;
	const [reported, setReported] = (0, import_react.useState)(false);
	if (!person) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-lg px-5 py-20",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-serif text-4xl text-fg",
			children: "No one by that name."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/discover",
			search: { open: false },
			className: "mt-4 inline-block text-sm underline",
			children: "Find people"
		})]
	});
	const mine = session?.id === person.id;
	const briefs = projects.filter((project) => project.ownerId === person.id && (mine || !project.draft));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl px-5 py-8 md:px-10 md:py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl border border-border bg-surface-2 p-6 md:p-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-start justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
								name: person.name,
								size: "lg"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs uppercase tracking-widest text-faint",
									children: person.city
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "mt-2 font-serif text-4xl tracking-tight text-fg md:text-5xl",
									children: person.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-base text-muted",
									children: person.title
								})
							] })]
						}), mine ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/settings",
							className: "inline-flex h-11 items-center rounded-lg border border-border bg-bg px-4 text-sm text-fg hover:bg-surface",
							children: "Edit profile"
						}) : null]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 max-w-2xl text-base leading-relaxed text-fg",
						children: person.bio
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex flex-wrap items-end justify-between gap-3 border-t border-border pt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: person.skills.join(" · ")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-faint",
							children: person.plan === "creator" ? "Creator plan" : "Starter plan"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: person.available ? "text-sm text-success" : "text-sm text-muted",
							children: person.available ? "Open to collaborate" : "Not taking new work"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-12 font-serif text-3xl text-fg",
				children: "Briefs"
			}),
			briefs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-muted",
				children: "No published briefs yet."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3",
				children: briefs.map((project) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectCard, {
					project,
					people
				}, project.id))
			}),
			mine ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
				className: "mt-12 max-w-xl border-t border-border pt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
					className: "text-sm text-muted",
					children: "Report this profile"
				}), reported ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-muted",
					children: "Report noted in this preview."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
					className: "mt-3",
					onSubmit: (event) => {
						event.preventDefault();
						setReported(true);
						toast("Report noted");
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						variant: "secondary",
						children: "File report"
					})
				})]
			})
		]
	});
}
var SplitComponent = function ProfileRoute() {
	const { username } = Route$2.useParams();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileScreen, { username });
};
//#endregion
export { SplitComponent as component };
