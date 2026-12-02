import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { _ as openRoles, b as useSessionPerson, d as buttonStyles, f as Avatar, g as cn, v as personById, x as useStudio, y as stageLabel } from "./router-BevAYSwp.mjs";
import { t as ProjectCard } from "./project-card-CGHaR9WP.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CcMGSh22.js
var import_jsx_runtime = require_jsx_runtime();
var STEPS = [
	{
		n: "01",
		title: "Post the brief",
		body: "Say what you are building, where it stands, and what done looks like. Ideas are welcome. So are half-built products."
	},
	{
		n: "02",
		title: "Name the open roles",
		body: "A seat is a job, not a vibe. Designer, editor, linguist, engineer — each role says what the person will actually do."
	},
	{
		n: "03",
		title: "Read the requests",
		body: "People write to a role. You accept, decline, or keep talking. The thread is the only inbox."
	},
	{
		n: "04",
		title: "Record the team",
		body: "Accepted collaborators sit on the brief. Credit and ownership stay between you. The studio does not decide them."
	}
];
var FAQ = [
	{
		q: "Is the starter plan free?",
		a: "Yes. Three published briefs and three collaboration requests cost nothing. The Creator plan is ₦1,500 a month for unlimited briefs, a featured slot, and priority in search."
	},
	{
		q: "Who owns the work?",
		a: "You and the people you accept. CreatorVerse records who is on the team. It does not take equity, hold a contract, or settle a dispute about credit."
	},
	{
		q: "Do I need a finished product?",
		a: "No. A clear idea with a role to fill is enough. Mark the stage honestly so people know what they are walking into."
	},
	{
		q: "Do you handle payment between collaborators?",
		a: "No. If money changes hands, that is between you. The studio does not escrow, vet, or guarantee a payment."
	}
];
function Marketing() {
	const projects = useStudio((state) => state.projects);
	const people = useStudio((state) => state.people);
	const live = projects.filter((project) => !project.draft);
	const featured = live.filter((project) => project.featured).slice(0, 3);
	const openings = live.reduce((sum, project) => sum + openRoles(project).length, 0);
	const cities = new Set(live.map((project) => project.city)).size;
	const spotlight = live.find((project) => project.id === "marketday") ?? featured[0];
	const owner = spotlight ? personById(people, spotlight.ownerId) : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-12 md:grid-cols-12 md:gap-12 md:pb-20 md:pt-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "md:col-span-7",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "For developers, designers and creators"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-4 max-w-xl font-serif text-5xl leading-tight tracking-tight text-balance text-fg md:text-6xl",
						children: "Show the work. Name the gap. Choose the team."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 max-w-lg text-base leading-relaxed text-pretty text-muted",
						children: "CreatorVerse is where indie builders post a project, list the roles they still need, and review the people who want the seat."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-col gap-3 sm:flex-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/enter",
							className: buttonStyles({ size: "lg" }),
							children: "Enter the studio"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/discover",
							search: { open: true },
							className: buttonStyles({
								variant: "secondary",
								size: "lg"
							}),
							children: "Browse open roles"
						})]
					})
				]
			}), spotlight ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/projects/$id",
				params: { id: spotlight.id },
				className: "block rounded-3xl border border-border bg-surface p-4 transition-colors duration-150 ease-out hover:border-fg/25 md:col-span-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs uppercase tracking-widest text-faint",
						children: "Open brief"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 font-serif text-3xl text-fg",
						children: spotlight.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm leading-relaxed text-muted",
						children: spotlight.tagline
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 text-sm text-muted",
						children: [
							stageLabel(spotlight.stage),
							" · ",
							spotlight.city,
							owner ? ` · ${owner.name}` : ""
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-5 divide-y divide-border border-y border-border",
						children: spotlight.roles.slice(0, 3).map((role) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center justify-between gap-3 py-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-fg",
								children: role.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: role.filled ? "text-faint" : "text-fg",
								children: role.filled ? "Filled" : "Open"
							})]
						}, role.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm font-medium text-fg",
						children: "Read the brief"
					})
				]
			}) : null]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-y border-border",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
				className: "mx-auto grid max-w-6xl grid-cols-3 px-5",
				children: [
					{
						value: live.length,
						label: "Briefs"
					},
					{
						value: openings,
						label: "Open roles"
					},
					{
						value: cities,
						label: "Cities"
					}
				].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-border py-6 md:py-8 [&:not(:last-child)]:border-r",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-sm text-muted",
						children: item.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "mt-1 font-serif text-4xl tabular-nums text-fg",
						children: item.value
					})]
				}, item.label))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "how",
			className: "mx-auto max-w-6xl px-5 py-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-serif text-4xl tracking-tight text-fg",
				children: "How a collaboration starts"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-10 grid gap-10 md:grid-cols-4",
				children: STEPS.map((step) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-serif text-2xl text-faint",
						children: step.n
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-3 text-lg font-medium text-fg",
						children: step.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm leading-relaxed text-muted",
						children: step.body
					})
				] }, step.n))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-5 pb-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-4xl tracking-tight text-fg",
					children: "Briefs on the board"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/discover",
					search: { open: false },
					className: "text-sm text-muted hover:text-fg",
					children: "All briefs"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid gap-4 md:grid-cols-3",
				children: featured.map((project) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectCard, {
					project,
					people
				}, project.id))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-y border-border",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-serif text-3xl leading-snug text-fg md:col-span-7",
					children: "“You keep the work. The studio only keeps the record of who built it.”"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm leading-relaxed text-muted md:col-span-5 md:pt-2",
					children: "Developers, designers, editors, illustrators, game makers and writers. Lagos, Abuja, Accra, Kano, Dakar, Enugu, Ibadan. The brief is the object. The profile is how someone decides to write to you."
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "pricing",
			className: "mx-auto max-w-6xl scroll-mt-20 px-5 py-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-4xl tracking-tight text-fg",
					children: "Pricing"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-xl text-sm leading-relaxed text-muted",
					children: "Start free. Pay only when the board is part of how you find a team."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 grid gap-4 md:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-3xl border border-border p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-lg font-medium text-fg",
								children: "Starter"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-4 font-serif text-4xl text-fg",
								children: ["₦0 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-sans text-base text-muted",
									children: "/ month"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "mt-6 space-y-2 text-sm leading-relaxed text-muted",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Up to 3 published briefs" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "3 collaboration requests" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "A public profile" })
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-3xl border border-fg/30 bg-surface p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-lg font-medium text-fg",
								children: "Creator"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-4 font-serif text-4xl text-fg",
								children: ["₦1,500 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-sans text-base text-muted",
									children: "/ month"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "mt-6 space-y-2 text-sm leading-relaxed text-muted",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Unlimited briefs and requests" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Featured on the board" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Priority when people search" })
								]
							})
						]
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "questions",
			className: "mx-auto max-w-3xl scroll-mt-20 px-5 pb-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-serif text-4xl tracking-tight text-fg",
				children: "Questions"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 border-t border-border",
				children: FAQ.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
					className: "group border-b border-border py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
						className: "flex items-center justify-between gap-4 text-base font-medium text-fg",
						children: [item.q, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted transition-transform duration-150 ease-out group-open:rotate-45",
							"aria-hidden": true,
							children: "+"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-2xl text-sm leading-relaxed text-muted",
						children: item.a
					})]
				}, item.q))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "border-t border-border",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-16 md:flex-row md:items-end",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-4xl tracking-tight text-fg",
					children: "Bring a brief, or answer one."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-md text-sm leading-relaxed text-muted",
					children: "Step into the studio as Adaeze or Chinedu and use the board as it stands."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/enter",
					className: buttonStyles({ size: "lg" }),
					children: "Enter the studio"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t border-border",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "CreatorVerse NG" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Build. Showcase. Collaborate." })]
				})
			})]
		})
	] });
}
function StudioHome() {
	const person = useSessionPerson();
	const people = useStudio((state) => state.people);
	const projects = useStudio((state) => state.projects);
	const requests = useStudio((state) => state.requests);
	const publish = useStudio((state) => state.publish);
	const sessionId = person?.id ?? null;
	const mine = projects.filter((project) => project.ownerId === sessionId);
	const drafts = mine.filter((project) => project.draft);
	const published = mine.filter((project) => !project.draft);
	const incoming = requests.filter((request) => request.status === "pending" && projects.some((project) => project.id === request.projectId && project.ownerId === sessionId));
	const saved = projects.filter((project) => sessionId && project.savedBy.includes(sessionId) && !project.draft);
	const suggestions = projects.filter((project) => !project.draft && project.ownerId !== sessionId && project.accepting && openRoles(project).length > 0).slice(0, 3);
	const first = person?.name.split(" ")[0] ?? "there";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl px-5 py-8 md:px-10 md:py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Studio"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "mt-2 font-serif text-4xl tracking-tight text-fg md:text-5xl",
				children: [
					"Welcome back, ",
					first,
					"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-xl text-sm leading-relaxed text-muted",
				children: "Requests, drafts, and briefs that still have an open seat."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
				className: "mt-8 grid grid-cols-3 gap-3",
				children: [
					{
						label: "Waiting",
						value: incoming.length,
						to: "/collaborate"
					},
					{
						label: "Your briefs",
						value: mine.length,
						to: person ? `/profile/${person.username}` : null
					},
					{
						label: "Saved",
						value: saved.length,
						to: null
					}
				].map((item) => {
					const body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-sm text-muted",
						children: item.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "mt-1 font-serif text-3xl tabular-nums text-fg",
						children: item.value
					})] });
					return item.to === "/collaborate" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/collaborate",
						className: "rounded-3xl border border-border p-4 hover:border-fg/25",
						children: body
					}, item.label) : item.to && person ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/profile/$username",
						params: { username: person.username },
						className: "rounded-3xl border border-border p-4 hover:border-fg/25",
						children: body
					}, item.label) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-3xl border border-border p-4",
						children: body
					}, item.label);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-12 grid gap-12 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-baseline justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-medium text-fg",
						children: "Requests waiting"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/collaborate",
						className: "text-sm text-muted hover:text-fg",
						children: "Inbox"
					})]
				}), incoming.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm leading-relaxed text-muted",
					children: "Nothing waiting on you. New requests land here."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 divide-y divide-border border-y border-border",
					children: incoming.map((request) => {
						const project = projects.find((item) => item.id === request.projectId);
						const from = personById(people, request.fromId);
						const role = project?.roles.find((item) => item.id === request.roleId);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/collaborate/$id",
							params: { id: request.id },
							className: "flex items-start gap-3 py-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
								name: from?.name ?? "Creator",
								size: "sm"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-sm font-medium text-fg",
									children: from?.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "mt-1 block text-sm text-muted",
									children: [
										role?.title ?? "Role",
										" on ",
										project?.name,
										" · ",
										request.at
									]
								})]
							})]
						}) }, request.id);
					})
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-medium text-fg",
					children: "Your briefs"
				}), mine.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm leading-relaxed text-muted",
						children: "You have not posted a brief yet."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/projects/new",
						className: cn(buttonStyles(), "mt-4"),
						children: "New brief"
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-2 divide-y divide-border border-y border-border",
					children: [published.map((project) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center justify-between gap-3 py-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/projects/$id",
								params: { id: project.id },
								className: "text-sm font-medium text-fg hover:underline",
								children: project.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-sm text-muted",
								children: [
									stageLabel(project.stage),
									" · ",
									openRoles(project).length,
									" open"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "shrink-0 text-xs text-faint",
							children: project.updatedLabel
						})]
					}, project.id)), drafts.map((project) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center justify-between gap-3 py-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/projects/$id",
								params: { id: project.id },
								className: "text-sm font-medium text-fg hover:underline",
								children: project.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted",
								children: "Draft · not on the board"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => publish(project.id),
							className: "text-sm font-medium text-fg underline-offset-4 hover:underline",
							children: "Publish"
						})]
					}, project.id))]
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-14",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-end justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-serif text-3xl tracking-tight text-fg",
						children: "Open seats"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/discover",
						search: { open: true },
						className: "text-sm text-muted hover:text-fg",
						children: "Discover"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 grid gap-4 md:grid-cols-3",
					children: suggestions.map((project) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectCard, {
						project,
						people
					}, project.id))
				})]
			})
		]
	});
}
function Home() {
	const ready = useStudio((state) => state.ready);
	const sessionId = useStudio((state) => state.sessionId);
	if (ready && sessionId) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StudioHome, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Marketing, {});
}
//#endregion
export { Home as component };
