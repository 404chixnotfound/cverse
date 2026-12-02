import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { d as buttonStyles, g as cn } from "./router-BevAYSwp.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/sign-in-gate-G0-1WB9H.js
var import_jsx_runtime = require_jsx_runtime();
function SignInGate({ title, body }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-lg px-5 py-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-serif text-4xl tracking-tight text-fg",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm leading-relaxed text-muted",
				children: body
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/enter",
				className: cn(buttonStyles(), "mt-6"),
				children: "Enter the studio"
			})
		]
	});
}
//#endregion
export { SignInGate as t };
