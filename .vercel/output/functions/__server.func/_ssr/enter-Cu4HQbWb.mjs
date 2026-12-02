import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { f as Avatar, m as PERSONAS, v as personById, x as useStudio } from "./router-BevAYSwp.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/enter-Cu4HQbWb.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function EnterScreen() {
	const ready = useStudio((state) => state.ready);
	const sessionId = useStudio((state) => state.sessionId);
	const people = useStudio((state) => state.people);
	const signIn = useStudio((state) => state.signIn);
	const navigate = useNavigate();
	(0, import_react.useEffect)(() => {
		if (ready && sessionId) navigate({ to: "/" });
	}, [
		ready,
		sessionId,
		navigate
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-5 py-16 md:py-24",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Studio door"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 max-w-xl font-serif text-4xl tracking-tight text-fg md:text-5xl",
				children: "Step in as someone who already has work on the board."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 max-w-xl text-sm leading-relaxed text-muted",
				children: "This preview keeps the studio in your browser. No account is created, and nothing is billed. Pick a seat to review requests, post a brief, or write to an open role."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 grid gap-4 md:grid-cols-2",
				children: PERSONAS.map((id) => {
					const person = personById(people, id);
					if (!person) return null;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							signIn(id);
							navigate({ to: "/" });
						},
						className: "rounded-3xl border border-border p-5 text-left transition-colors duration-150 ease-out hover:border-fg/30",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, { name: person.name }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-4 block text-lg font-medium text-fg",
								children: person.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "mt-1 block text-sm text-muted",
								children: [
									person.title,
									" · ",
									person.city
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-4 block text-sm leading-relaxed text-muted",
								children: person.bio
							})
						]
					}, id);
				})
			})
		]
	});
}
var SplitComponent = EnterScreen;
//#endregion
export { SplitComponent as component };
