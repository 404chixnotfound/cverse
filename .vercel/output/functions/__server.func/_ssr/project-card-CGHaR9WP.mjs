import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { _ as openRoles, f as Avatar, v as personById, y as stageLabel } from "./router-BevAYSwp.mjs";
import { t as Cover } from "./cover-DY5p_JDK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/project-card-CGHaR9WP.js
var import_jsx_runtime = require_jsx_runtime();
function ProjectCard({ project, people }) {
	const owner = personById(people, project.ownerId);
	const openings = openRoles(project).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/projects/$id",
		params: { id: project.id },
		className: "group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface transition-colors duration-150 ease-out hover:border-fg/30",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cover, {
			variant: project.cover,
			label: project.name,
			kicker: project.category,
			meta: `${stageLabel(project.stage)} · ${project.city}`
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-1 flex-col p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "line-clamp-2 text-sm leading-relaxed text-muted",
				children: project.tagline
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex min-w-0 items-center gap-2 text-sm text-fg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
						name: owner?.name ?? "Studio",
						size: "sm"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate",
						children: owner?.name ?? "Studio"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "shrink-0 text-sm tabular-nums text-muted",
					children: openings > 0 ? `${openings} open` : "Filled"
				})]
			})]
		})]
	});
}
//#endregion
export { ProjectCard as t };
