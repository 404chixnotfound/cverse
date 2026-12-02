import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { _ as openRoles, a as Route$7, f as Avatar, g as cn, h as STAGES, p as CATEGORIES, u as TextInput, x as useStudio } from "./router-BevAYSwp.mjs";
import { t as ProjectCard } from "./project-card-CGHaR9WP.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/discover-Ds-Ealjl.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function DiscoverScreen({ openOnly }) {
	const projects = useStudio((state) => state.projects);
	const people = useStudio((state) => state.people);
	const sessionId = useStudio((state) => state.sessionId);
	const [tab, setTab] = (0, import_react.useState)("briefs");
	const [query, setQuery] = (0, import_react.useState)("");
	const [category, setCategory] = (0, import_react.useState)("All");
	const [stage, setStage] = (0, import_react.useState)("");
	const [open, setOpen] = (0, import_react.useState)(openOnly);
	const [featured, setFeatured] = (0, import_react.useState)(false);
	const [savedOnly, setSavedOnly] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (openOnly) setOpen(true);
	}, [openOnly]);
	const q = query.trim().toLowerCase();
	const briefs = (0, import_react.useMemo)(() => {
		return projects.filter((project) => !project.draft).filter((project) => {
			const owner = people.find((person) => person.id === project.ownerId);
			const matchesQuery = !q || project.name.toLowerCase().includes(q) || project.tagline.toLowerCase().includes(q) || project.tech.some((tech) => tech.toLowerCase().includes(q)) || (owner?.name.toLowerCase().includes(q) ?? false);
			const matchesCategory = category === "All" || project.category === category;
			const matchesStage = !stage || project.stage === stage;
			const matchesOpen = !open || project.accepting && openRoles(project).length > 0;
			const matchesFeatured = !featured || project.featured;
			const matchesSaved = !savedOnly || !!sessionId && project.savedBy.includes(sessionId);
			return matchesQuery && matchesCategory && matchesStage && matchesOpen && matchesFeatured && matchesSaved;
		}).sort((a, b) => b.freshness - a.freshness);
	}, [
		projects,
		people,
		q,
		category,
		stage,
		open,
		featured,
		savedOnly,
		sessionId
	]);
	const creators = (0, import_react.useMemo)(() => {
		return people.filter((person) => {
			if (!q) return true;
			return person.name.toLowerCase().includes(q) || person.username.toLowerCase().includes(q) || person.title.toLowerCase().includes(q) || person.city.toLowerCase().includes(q) || person.skills.some((skill) => skill.toLowerCase().includes(q)) || person.bio.toLowerCase().includes(q);
		});
	}, [people, q]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-5 py-8 md:px-10 md:py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Discover"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-serif text-4xl tracking-tight text-fg md:text-5xl",
				children: tab === "people" ? "People" : "Briefs"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-xl text-sm leading-relaxed text-muted",
				children: "What is being built, who is building it, and which seats are still open."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid grid-cols-2 gap-1 rounded-xl border border-border p-1 sm:inline-grid",
				children: [["briefs", "Briefs"], ["people", "People"]].map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": tab === value,
					onClick: () => setTab(value),
					className: cn("h-11 rounded-lg px-4 text-sm transition-colors duration-150 ease-out", tab === value ? "bg-primary text-primary-fg" : "text-muted hover:text-fg"),
					children: label
				}, value))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sr-only",
						children: "Search"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						value: query,
						onChange: (event) => setQuery(event.target.value),
						placeholder: tab === "people" ? "Search people, skills, cities" : "Search briefs, tools, names"
					})]
				})
			}),
			tab === "briefs" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 flex gap-2 overflow-x-auto pb-1",
					children: ["All", ...CATEGORIES].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": category === item,
						onClick: () => setCategory(item),
						className: cn("h-11 shrink-0 rounded-lg border px-3 text-sm transition-colors duration-150 ease-out", category === item ? "border-fg bg-fg text-bg" : "border-border text-muted hover:text-fg"),
						children: item
					}, item))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "sr-only",
							htmlFor: "stage-filter",
							children: "Stage"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							id: "stage-filter",
							value: stage,
							onChange: (event) => setStage(event.target.value),
							className: "h-11 rounded-lg border border-border bg-surface px-3 text-sm text-fg",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "Any stage"
							}), STAGES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: item.id,
								children: item.label
							}, item.id))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterToggle, {
							on: open,
							onClick: () => setOpen((value) => !value),
							label: "Open roles"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterToggle, {
							on: featured,
							onClick: () => setFeatured((value) => !value),
							label: "Featured"
						}),
						sessionId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterToggle, {
							on: savedOnly,
							onClick: () => setSavedOnly((value) => !value),
							label: "Saved"
						}) : null
					]
				}),
				briefs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-12 text-sm text-muted",
					children: "No briefs match. Clear a filter and look again."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
					children: briefs.map((project) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectCard, {
						project,
						people
					}, project.id))
				})
			] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-8 grid gap-4 sm:grid-cols-2",
				children: creators.map((person) => {
					const count = projects.filter((project) => project.ownerId === person.id && !project.draft).length;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/profile/$username",
						params: { username: person.username },
						className: "flex h-full flex-col rounded-3xl border border-border bg-surface p-5 transition-colors duration-150 ease-out hover:border-fg/30",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-start gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
									name: person.name,
									size: "lg"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-lg font-medium tracking-tight text-fg",
										children: person.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "mt-1 block text-sm text-muted",
										children: [
											person.title,
											" · ",
											person.city
										]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-4 line-clamp-2 text-sm leading-relaxed text-muted",
								children: person.bio
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-4 text-sm text-fg",
								children: person.skills.join(" · ")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "mt-4 flex items-center justify-between text-sm text-muted",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: person.available ? "Open to collaborate" : "Not taking new work" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "tabular-nums",
									children: [
										count,
										" brief",
										count === 1 ? "" : "s"
									]
								})]
							})
						]
					}) }, person.id);
				})
			})
		]
	});
}
function FilterToggle({ on, onClick, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-pressed": on,
		onClick,
		className: cn("h-11 rounded-lg border px-3 text-sm transition-colors duration-150 ease-out", on ? "border-fg bg-fg text-bg" : "border-border text-muted hover:text-fg"),
		children: label
	});
}
var SplitComponent = function DiscoverRoute() {
	const { open } = Route$7.useSearch();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DiscoverScreen, { openOnly: open });
};
//#endregion
export { SplitComponent as component };
