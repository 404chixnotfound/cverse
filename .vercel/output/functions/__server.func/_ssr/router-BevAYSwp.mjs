import { i as __toESM } from "../_runtime.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { S as useRouter, _ as lazyRouteComponent, b as Link, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, p as useRouterState, v as createFileRoute, y as createRootRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
import { a as DropdownMenuSeparator, i as DropdownMenuPortal, n as DropdownMenuContent, o as DropdownMenuTrigger, r as DropdownMenuItem, t as DropdownMenu } from "../_libs/@radix-ui/react-dropdown-menu+[...].mjs";
import { a as Compass, i as House, n as Settings, o as CircleUser, r as Plus, s as Bell, t as Users } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/studio-store-mPqr8t-p.js
var STAGES = [
	{
		id: "idea",
		label: "Idea"
	},
	{
		id: "prototype",
		label: "Prototype"
	},
	{
		id: "building",
		label: "Building"
	},
	{
		id: "beta",
		label: "Beta"
	},
	{
		id: "shipped",
		label: "Shipped"
	}
];
var CATEGORIES = [
	"Tools",
	"Media",
	"Games",
	"Commerce",
	"Fashion",
	"Education"
];
var PERSONAS = ["adaeze", "chinedu"];
var PEOPLE = [
	{
		id: "adaeze",
		username: "adaeze",
		name: "Adaeze Okonkwo",
		title: "Product designer",
		city: "Lagos",
		bio: "Designs tools for people who make things by hand and then have to explain them on a screen. Previously at a fashion studio in Surulere.",
		skills: [
			"Product design",
			"Design systems",
			"Research"
		],
		available: true,
		plan: "creator"
	},
	{
		id: "chinedu",
		username: "chinedu",
		name: "Chinedu Adeyemi",
		title: "Full-stack engineer",
		city: "Abuja",
		bio: "Builds offline-first software for markets, clinics and desks where the network drops. Writes TypeScript, ships SQLite.",
		skills: [
			"TypeScript",
			"React",
			"SQLite"
		],
		available: true,
		plan: "creator"
	},
	{
		id: "zainab",
		username: "zainab",
		name: "Zainab Bello",
		title: "Motion designer",
		city: "Kano",
		bio: "Cuts picture and motion for short films and product films. Cares more about the note in the margin than the export preset.",
		skills: [
			"Editing",
			"Motion",
			"After Effects"
		],
		available: true,
		plan: "starter"
	},
	{
		id: "kwame",
		username: "kwame",
		name: "Kwame Mensah",
		title: "Game developer",
		city: "Accra",
		bio: "Makes small games with teachers. Currently a reading game in Igbo, built slowly and tested with children, not with a pitch deck.",
		skills: [
			"Unity",
			"Game design",
			"C#"
		],
		available: false,
		plan: "creator"
	},
	{
		id: "amara",
		username: "amara",
		name: "Amara Diallo",
		title: "Writer and editor",
		city: "Dakar",
		bio: "Essays, field notes and the odd script. Looking for engineers who will not bury the writing under a feed.",
		skills: [
			"Editing",
			"Essays",
			"Audio"
		],
		available: true,
		plan: "starter"
	},
	{
		id: "funke",
		username: "funke",
		name: "Funke Adebayo",
		title: "Illustrator",
		city: "Lagos",
		bio: "Draws for children's books and games. Likes a tight brief and a named credit.",
		skills: [
			"Illustration",
			"Character",
			"Print"
		],
		available: true,
		plan: "starter"
	},
	{
		id: "ifeanyi",
		username: "ifeanyi",
		name: "Ifeanyi Nwosu",
		title: "Mobile engineer",
		city: "Enugu",
		bio: "Ships language tools. Believes a product that only speaks English is unfinished.",
		skills: [
			"React Native",
			"Node.js",
			"i18n"
		],
		available: true,
		plan: "starter"
	},
	{
		id: "tunde",
		username: "tunde",
		name: "Tunde Bakare",
		title: "Studio operator",
		city: "Ibadan",
		bio: "Runs the unglamorous half of freelance studios: retainers, invoices, who is actually free next week.",
		skills: [
			"Operations",
			"Growth",
			"Finance"
		],
		available: true,
		plan: "starter"
	},
	{
		id: "seyi",
		username: "seyi",
		name: "Seyi Lawal",
		title: "Product engineer",
		city: "Lagos",
		bio: "Dispatch and logistics for pharmacies that still close the loop in a chat thread.",
		skills: [
			"Flutter",
			"Go",
			"Maps"
		],
		available: false,
		plan: "starter"
	}
];
var PROJECTS = [
	{
		id: "marketday",
		name: "MarketDay",
		tagline: "A stock book for open-air markets that works before the network does.",
		summary: "Traders in Computer Village and Mile 12 still count stock in a notebook because the apps assume a signal. MarketDay is an offline ledger: what came in, what sold, what is owed. Sync is a courtesy, not a requirement.",
		category: "Commerce",
		stage: "building",
		city: "Lagos",
		ownerId: "chinedu",
		tech: [
			"TypeScript",
			"React",
			"SQLite"
		],
		roles: [{
			id: "md-design",
			title: "Product designer",
			detail: "Stall-side flows. Large type, few taps, readable in sun.",
			filled: false
		}, {
			id: "md-research",
			title: "Field researcher",
			detail: "Sit with traders for a week. Bring back the words they actually use.",
			filled: false
		}],
		milestones: [
			{
				id: "md-m1",
				title: "Stall interviews in Yaba",
				done: true
			},
			{
				id: "md-m2",
				title: "Offline sync that survives a killed app",
				done: false
			},
			{
				id: "md-m3",
				title: "Pilot with eight traders",
				done: false
			}
		],
		team: [{
			personId: "chinedu",
			role: "Engineering"
		}],
		references: ["Notes from Mile 12", "SQLite sync sketch"],
		featured: true,
		accepting: true,
		draft: false,
		savedBy: ["adaeze"],
		freshness: 90,
		updatedLabel: "Updated yesterday",
		cover: 0
	},
	{
		id: "aso-draft",
		name: "Aso Draft",
		tagline: "A lookbook where the tailor, the illustrator and the founder mark the same cloth.",
		summary: "Collections fall apart in chat threads: a sketch here, a measurement in someone else's camera roll. Aso Draft is one brief per piece — fabric, silhouette, who is cutting, who is drawing — before anyone spends money on a bolt.",
		category: "Fashion",
		stage: "building",
		city: "Lagos",
		ownerId: "adaeze",
		tech: ["Figma", "React"],
		roles: [{
			id: "aso-fe",
			title: "Frontend engineer",
			detail: "The lookbook grid, comments, and a measurement sheet that prints cleanly.",
			filled: false
		}, {
			id: "aso-pattern",
			title: "Pattern maker",
			detail: "Turn approved sketches into a cutting note a tailor can trust.",
			filled: false
		}],
		milestones: [
			{
				id: "aso-m1",
				title: "Lookbook grid",
				done: true
			},
			{
				id: "aso-m2",
				title: "Measurement notes",
				done: false
			},
			{
				id: "aso-m3",
				title: "First capsule with two tailors",
				done: false
			}
		],
		team: [{
			personId: "adaeze",
			role: "Design"
		}],
		references: ["Capsule 01 board"],
		featured: true,
		accepting: true,
		draft: false,
		savedBy: ["chinedu"],
		freshness: 80,
		updatedLabel: "Updated 2 days ago",
		cover: 1
	},
	{
		id: "kelechi",
		name: "Kelechi",
		tagline: "A reading game in Igbo, tested with children and their teachers.",
		summary: "Not a global launch. Three levels, one dialect handled carefully, and art that does not talk down. Teachers in Enugu and Accra are already in the notes.",
		category: "Games",
		stage: "prototype",
		city: "Accra",
		ownerId: "kwame",
		tech: ["Unity", "C#"],
		roles: [{
			id: "kel-sound",
			title: "Sound designer",
			detail: "Short cues. Nothing cute for its own sake. Voice is recorded, not synthesized.",
			filled: false
		}, {
			id: "kel-art",
			title: "Illustrator",
			detail: "Characters and objects for the first three levels.",
			filled: true
		}],
		milestones: [{
			id: "kel-m1",
			title: "Paper prototype with two classrooms",
			done: true
		}, {
			id: "kel-m2",
			title: "Playable first level",
			done: false
		}],
		team: [{
			personId: "kwame",
			role: "Game design"
		}, {
			personId: "funke",
			role: "Illustration"
		}],
		references: ["Level 1 script"],
		featured: true,
		accepting: true,
		draft: false,
		savedBy: ["chinedu"],
		freshness: 70,
		updatedLabel: "Updated 4 days ago",
		cover: 2
	},
	{
		id: "nollywood-cut",
		name: "Nollywood Cut",
		tagline: "One timeline for the editor and the director, instead of six exports.",
		summary: "A rough-cut room. Comments sit on the picture, not in a separate chat that loses the timestamp. Built for short films first, series later.",
		category: "Media",
		stage: "prototype",
		city: "Kano",
		ownerId: "zainab",
		tech: ["React", "WebRTC"],
		roles: [{
			id: "nol-edit",
			title: "Picture editor",
			detail: "Help shape the review tools. You will use them on a real cut.",
			filled: false
		}],
		milestones: [{
			id: "nol-m1",
			title: "Comment pins on a still",
			done: true
		}, {
			id: "nol-m2",
			title: "Playback that stays in sync",
			done: false
		}],
		team: [{
			personId: "zainab",
			role: "Motion"
		}],
		references: ["Sample scene, 4 min"],
		featured: false,
		accepting: true,
		draft: false,
		savedBy: [],
		freshness: 60,
		updatedLabel: "Updated last week",
		cover: 3
	},
	{
		id: "pidginkit",
		name: "PidginKit",
		tagline: "Ship Pidgin, Igbo, Yoruba and Hausa in the same release.",
		summary: "A localization kit for product teams who are done pretending English is the whole market. Strings, review, and a glossary a linguist can argue with.",
		category: "Tools",
		stage: "beta",
		city: "Enugu",
		ownerId: "ifeanyi",
		tech: ["TypeScript", "Node.js"],
		roles: [{
			id: "pid-ling",
			title: "Linguist",
			detail: "Own one language. Review the glossary. Reject bad strings in public.",
			filled: false
		}],
		milestones: [
			{
				id: "pid-m1",
				title: "Glossary for Pidgin and Igbo",
				done: true
			},
			{
				id: "pid-m2",
				title: "Review queue",
				done: true
			},
			{
				id: "pid-m3",
				title: "Yoruba pass",
				done: false
			}
		],
		team: [{
			personId: "ifeanyi",
			role: "Engineering"
		}],
		references: ["Glossary v0.4"],
		featured: false,
		accepting: true,
		draft: false,
		savedBy: ["adaeze"],
		freshness: 55,
		updatedLabel: "Updated last week",
		cover: 4
	},
	{
		id: "harmattan",
		name: "Harmattan",
		tagline: "Slow radio: field recordings and essays from along the coast.",
		summary: "An hour, not a feed. Essays by Amara, recordings from markets, ferries and rooms. Needs someone who can ship a quiet player on iOS.",
		category: "Media",
		stage: "building",
		city: "Dakar",
		ownerId: "amara",
		tech: ["React Native"],
		roles: [{
			id: "har-ios",
			title: "iOS engineer",
			detail: "A player, a download for the commute, and no account wall for the first episode.",
			filled: false
		}],
		milestones: [{
			id: "har-m1",
			title: "Three essays recorded",
			done: true
		}, {
			id: "har-m2",
			title: "Player prototype",
			done: false
		}],
		team: [{
			personId: "amara",
			role: "Editorial"
		}],
		references: ["Episode 01 script"],
		featured: false,
		accepting: true,
		draft: false,
		savedBy: [],
		freshness: 40,
		updatedLabel: "Updated 2 weeks ago",
		cover: 5
	},
	{
		id: "studio-ledger",
		name: "Studio Ledger",
		tagline: "Retainers and invoices for freelance studios, in naira, without a spreadsheet.",
		summary: "Who is on the retainer, what was delivered, what is still owed. A ledger, not a startup finance suite. The idea is clear. The build has not started.",
		category: "Tools",
		stage: "idea",
		city: "Ibadan",
		ownerId: "tunde",
		tech: ["Postgres"],
		roles: [{
			id: "led-be",
			title: "Backend engineer",
			detail: "Model retainers, invoices and partial payments. No payment processor inside the product.",
			filled: false
		}],
		milestones: [{
			id: "led-m1",
			title: "Write the ledger rules with three studios",
			done: false
		}],
		team: [{
			personId: "tunde",
			role: "Operations"
		}],
		references: ["Sample invoice"],
		featured: false,
		accepting: true,
		draft: false,
		savedBy: [],
		freshness: 30,
		updatedLabel: "Updated 3 weeks ago",
		cover: 1
	},
	{
		id: "routenine",
		name: "Route Nine",
		tagline: "Dispatch for pharmacies that still close the loop on WhatsApp.",
		summary: "A rider, a prescription, a confirmation that it arrived. Route Nine replaces the group chat without pretending to be a super-app.",
		category: "Commerce",
		stage: "beta",
		city: "Lagos",
		ownerId: "seyi",
		tech: ["Flutter", "Go"],
		roles: [{
			id: "rn-ops",
			title: "Dispatch operator",
			detail: "Run the pilot desk for two weeks and tell us which screen is a lie.",
			filled: false
		}],
		milestones: [{
			id: "rn-m1",
			title: "Rider app beta",
			done: true
		}, {
			id: "rn-m2",
			title: "Pharmacy desk",
			done: false
		}],
		team: [{
			personId: "seyi",
			role: "Product"
		}],
		references: ["Pilot map, Yaba"],
		featured: false,
		accepting: true,
		draft: false,
		savedBy: [],
		freshness: 48,
		updatedLabel: "Updated 8 days ago",
		cover: 0
	},
	{
		id: "palette-index",
		name: "Palette Index",
		tagline: "A swatch library for tailors mixing aso-oke with digital print.",
		summary: "Still a draft. Adaeze is deciding whether it is its own brief or a chapter of Aso Draft.",
		category: "Fashion",
		stage: "idea",
		city: "Lagos",
		ownerId: "adaeze",
		tech: [],
		roles: [{
			id: "pal-research",
			title: "Textile researcher",
			detail: "Name the cloth correctly. Photograph it in daylight.",
			filled: false
		}],
		milestones: [],
		team: [{
			personId: "adaeze",
			role: "Design"
		}],
		references: [],
		featured: false,
		accepting: false,
		draft: true,
		savedBy: [],
		freshness: 20,
		updatedLabel: "Draft",
		cover: 3
	}
];
var REQUESTS = [{
	id: "req-chinedu-aso",
	projectId: "aso-draft",
	fromId: "chinedu",
	roleId: "aso-fe",
	note: "I shipped a lookbook for a small studio in Abuja last year — grid, comments, a print stylesheet. I can take the frontend seat without turning it into a dashboard.",
	status: "pending",
	at: "Yesterday",
	messages: [{
		id: "msg-1",
		authorId: "chinedu",
		body: "I shipped a lookbook for a small studio in Abuja last year — grid, comments, a print stylesheet. I can take the frontend seat without turning it into a dashboard.",
		at: "Yesterday"
	}]
}, {
	id: "req-adaeze-md",
	projectId: "marketday",
	fromId: "adaeze",
	roleId: "md-design",
	note: "I spent two Saturdays in Yaba watching how traders rewrite a notebook when a line is wrong. I want the design seat, and I will test on a phone in the sun, not in Figma only.",
	status: "pending",
	at: "3 days ago",
	messages: [{
		id: "msg-2",
		authorId: "adaeze",
		body: "I spent two Saturdays in Yaba watching how traders rewrite a notebook when a line is wrong. I want the design seat, and I will test on a phone in the sun, not in Figma only.",
		at: "3 days ago"
	}]
}];
var NOTES = [
	{
		id: "note-1",
		userId: "adaeze",
		title: "Request for Aso Draft",
		body: "Chinedu Adeyemi asked to join as frontend engineer.",
		link: {
			kind: "request",
			id: "req-chinedu-aso"
		},
		at: "Yesterday",
		read: false
	},
	{
		id: "note-2",
		userId: "adaeze",
		title: "Aso Draft is on the board",
		body: "Your brief is featured for creators on the Creator plan.",
		link: {
			kind: "project",
			id: "aso-draft"
		},
		at: "4 days ago",
		read: true
	},
	{
		id: "note-3",
		userId: "chinedu",
		title: "Request for MarketDay",
		body: "Adaeze Okonkwo asked to join as product designer.",
		link: {
			kind: "request",
			id: "req-adaeze-md"
		},
		at: "3 days ago",
		read: false
	},
	{
		id: "note-4",
		userId: "chinedu",
		title: "MarketDay is open",
		body: "Two roles are still unfilled. Requests will land here.",
		link: {
			kind: "project",
			id: "marketday"
		},
		at: "Last week",
		read: true
	}
];
function stageLabel(stage) {
	return STAGES.find((item) => item.id === stage)?.label ?? stage;
}
function openRoles(project) {
	return project.roles.filter((role) => !role.filled);
}
function personById(people, id) {
	if (!id) return null;
	return people.find((person) => person.id === id) ?? null;
}
function initials(name) {
	return name.split(" ").filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? "").join("");
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function id(prefix) {
	return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
}
function slug(name) {
	return `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "brief"}-${crypto.randomUUID().slice(0, 4)}`;
}
var useStudio = create()(persist((set, get) => ({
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
		set({ projects: get().projects.map((project) => {
			if (project.id !== projectId) return project;
			const saved = project.savedBy.includes(sessionId);
			return {
				...project,
				savedBy: saved ? project.savedBy.filter((personId) => personId !== sessionId) : [...project.savedBy, sessionId]
			};
		}) });
	},
	publish: (projectId) => {
		const sessionId = get().sessionId;
		set({ projects: get().projects.map((project) => project.id === projectId && project.ownerId === sessionId ? {
			...project,
			draft: false,
			accepting: true,
			updatedLabel: "Just now",
			freshness: 100
		} : project) });
	},
	toggleMilestone: (projectId, milestoneId) => {
		const sessionId = get().sessionId;
		set({ projects: get().projects.map((project) => {
			if (project.id !== projectId || project.ownerId !== sessionId) return project;
			return {
				...project,
				milestones: project.milestones.map((milestone) => milestone.id === milestoneId ? {
					...milestone,
					done: !milestone.done
				} : milestone)
			};
		}) });
	},
	updateProfile: (input) => {
		const sessionId = get().sessionId;
		if (!sessionId) return;
		set({ people: get().people.map((person) => person.id === sessionId ? {
			...person,
			name: input.name.trim() || person.name,
			title: input.title.trim() || person.title,
			city: input.city.trim() || person.city,
			bio: input.bio.trim(),
			skills: input.skills,
			available: input.available
		} : person) });
	},
	createProject: (input) => {
		const sessionId = get().sessionId;
		if (!sessionId) return {
			ok: false,
			error: "Sign in before posting a brief."
		};
		const name = input.name.trim();
		if (name.length < 2) return {
			ok: false,
			error: "Give the brief a name."
		};
		if (input.tagline.trim().length < 8) return {
			ok: false,
			error: "Add a one-line description."
		};
		const roles = input.roles.map((role) => ({
			title: role.title.trim(),
			detail: role.detail.trim()
		})).filter((role) => role.title.length > 0);
		if (roles.length === 0) return {
			ok: false,
			error: "Name at least one open role."
		};
		const project = {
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
				filled: false
			})),
			milestones: [],
			team: [{
				personId: sessionId,
				role: "Owner"
			}],
			references: [],
			featured: false,
			accepting: true,
			draft: false,
			savedBy: [],
			freshness: 100,
			updatedLabel: "Just now",
			cover: name.length % 6
		};
		set({ projects: [project, ...get().projects] });
		return {
			ok: true,
			id: project.id
		};
	},
	sendRequest: ({ projectId, roleId, note }) => {
		const sessionId = get().sessionId;
		if (!sessionId) return {
			ok: false,
			error: "Sign in to send a request."
		};
		const project = get().projects.find((item) => item.id === projectId);
		if (!project || project.draft) return {
			ok: false,
			error: "That brief is not open."
		};
		if (project.ownerId === sessionId) return {
			ok: false,
			error: "You own this brief."
		};
		const role = project.roles.find((item) => item.id === roleId);
		if (!role || role.filled) return {
			ok: false,
			error: "That role is no longer open."
		};
		const pitch = note.trim();
		if (pitch.length < 20) return {
			ok: false,
			error: "Write a short note. Twenty characters at least."
		};
		if (get().requests.some((request) => request.projectId === projectId && request.fromId === sessionId && request.status === "pending")) return {
			ok: false,
			error: "You already have a pending request on this brief."
		};
		const me = get().people.find((person) => person.id === sessionId);
		const requestId = id("req");
		const request = {
			id: requestId,
			projectId,
			fromId: sessionId,
			roleId,
			note: pitch,
			status: "pending",
			at: "Just now",
			messages: [{
				id: id("msg"),
				authorId: sessionId,
				body: pitch,
				at: "Just now"
			}]
		};
		const notification = {
			id: id("note"),
			userId: project.ownerId,
			title: `Request for ${project.name}`,
			body: `${me?.name ?? "Someone"} asked to join as ${role.title}.`,
			link: {
				kind: "request",
				id: requestId
			},
			at: "Just now",
			read: false
		};
		set({
			requests: [request, ...get().requests],
			notifications: [notification, ...get().notifications]
		});
		return {
			ok: true,
			id: requestId
		};
	},
	decide: (requestId, status) => {
		const sessionId = get().sessionId;
		const request = get().requests.find((item) => item.id === requestId);
		if (!sessionId || !request) return {
			ok: false,
			error: "Request not found."
		};
		const project = get().projects.find((item) => item.id === request.projectId);
		if (!project || project.ownerId !== sessionId) return {
			ok: false,
			error: "Only the owner can decide."
		};
		if (request.status !== "pending") return {
			ok: false,
			error: "This request is already closed."
		};
		const role = project.roles.find((item) => item.id === request.roleId);
		get().people.find((person) => person.id === request.fromId);
		const at = "Just now";
		let projects = get().projects;
		let requests = get().requests.map((item) => item.id === requestId ? {
			...item,
			status
		} : item);
		if (status === "accepted" && role) {
			projects = projects.map((item) => {
				if (item.id !== project.id) return item;
				const already = item.team.some((member) => member.personId === request.fromId);
				return {
					...item,
					roles: item.roles.map((candidate) => candidate.id === role.id ? {
						...candidate,
						filled: true
					} : candidate),
					team: already ? item.team : [...item.team, {
						personId: request.fromId,
						role: role.title
					}],
					updatedLabel: at
				};
			});
			requests = requests.map((item) => item.id !== requestId && item.projectId === project.id && item.roleId === role.id && item.status === "pending" ? {
				...item,
				status: "declined"
			} : item);
		}
		const notification = {
			id: id("note"),
			userId: request.fromId,
			title: status === "accepted" ? `You're on ${project.name}` : `Request declined`,
			body: status === "accepted" ? `${project.name} accepted you as ${role?.title ?? "a collaborator"}.` : `${project.name} declined the request${role ? ` for ${role.title}` : ""}.`,
			link: {
				kind: "request",
				id: requestId
			},
			at,
			read: false
		};
		const extra = [];
		if (status === "accepted" && role) {
			for (const other of requests) if (other.projectId === project.id && other.roleId === role.id && other.status === "declined" && other.id !== requestId && get().requests.find((item) => item.id === other.id)?.status === "pending") extra.push({
				id: id("note"),
				userId: other.fromId,
				title: `${role.title} was filled`,
				body: `${project.name} filled ${role.title} with someone else.`,
				link: {
					kind: "project",
					id: project.id
				},
				at,
				read: false
			});
		}
		set({
			projects,
			requests,
			notifications: [
				notification,
				...extra,
				...get().notifications
			]
		});
		return { ok: true };
	},
	withdraw: (requestId) => {
		const sessionId = get().sessionId;
		const request = get().requests.find((item) => item.id === requestId);
		if (!sessionId || !request || request.fromId !== sessionId) return {
			ok: false,
			error: "You can only withdraw your own request."
		};
		if (request.status !== "pending") return {
			ok: false,
			error: "This request is already closed."
		};
		const project = get().projects.find((item) => item.id === request.projectId);
		const me = get().people.find((person) => person.id === sessionId);
		set({
			requests: get().requests.map((item) => item.id === requestId ? {
				...item,
				status: "withdrawn"
			} : item),
			notifications: project ? [{
				id: id("note"),
				userId: project.ownerId,
				title: "Request withdrawn",
				body: `${me?.name ?? "A creator"} withdrew their request on ${project.name}.`,
				link: {
					kind: "request",
					id: requestId
				},
				at: "Just now",
				read: false
			}, ...get().notifications] : get().notifications
		});
		return { ok: true };
	},
	reply: (requestId, body) => {
		const sessionId = get().sessionId;
		const text = body.trim();
		if (!sessionId) return {
			ok: false,
			error: "Sign in to reply."
		};
		if (text.length < 2) return {
			ok: false,
			error: "Write a reply."
		};
		const request = get().requests.find((item) => item.id === requestId);
		if (!request) return {
			ok: false,
			error: "Request not found."
		};
		const project = get().projects.find((item) => item.id === request.projectId);
		if (!(request.fromId === sessionId || project?.ownerId === sessionId)) return {
			ok: false,
			error: "You are not on this thread."
		};
		if (request.status === "declined" || request.status === "withdrawn") return {
			ok: false,
			error: "This thread is closed."
		};
		const me = get().people.find((person) => person.id === sessionId);
		const otherId = sessionId === request.fromId ? project?.ownerId : request.fromId;
		const message = {
			id: id("msg"),
			authorId: sessionId,
			body: text,
			at: "Just now"
		};
		set({
			requests: get().requests.map((item) => item.id === requestId ? {
				...item,
				messages: [...item.messages, message]
			} : item),
			notifications: otherId ? [{
				id: id("note"),
				userId: otherId,
				title: `Reply on ${project?.name ?? "a brief"}`,
				body: `${me?.name ?? "Someone"}: ${text.slice(0, 120)}`,
				link: {
					kind: "request",
					id: requestId
				},
				at: "Just now",
				read: false
			}, ...get().notifications] : get().notifications
		});
		return { ok: true };
	},
	markRead: (noteId) => {
		const sessionId = get().sessionId;
		set({ notifications: get().notifications.map((note) => note.id === noteId && note.userId === sessionId ? {
			...note,
			read: true
		} : note) });
	},
	markAllRead: () => {
		const sessionId = get().sessionId;
		set({ notifications: get().notifications.map((note) => note.userId === sessionId ? {
			...note,
			read: true
		} : note) });
	}
}), {
	name: "creatorverse-studio-v1",
	skipHydration: true,
	partialize: (state) => ({
		sessionId: state.sessionId,
		people: state.people,
		projects: state.projects,
		requests: state.requests,
		notifications: state.notifications
	})
}));
function useSessionPerson() {
	return useStudio((state) => state.people.find((person) => person.id === state.sessionId) ?? null);
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/router-BevAYSwp.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-dvh flex-col items-center justify-center gap-3 bg-bg px-6 text-center text-fg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-serif text-3xl",
			children: "Something went wrong"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "max-w-md text-sm break-words text-muted",
			children: errorMessage(error)
		})]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
function NotFound() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-lg px-5 py-24 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "404"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 font-serif text-4xl text-fg",
				children: "This page is not in the studio."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "mt-6 inline-block text-sm text-fg underline-offset-4 hover:underline",
				children: "Back home"
			})
		]
	});
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var sizes = {
	sm: "h-8 w-8 text-xs",
	md: "h-10 w-10 text-sm",
	lg: "h-14 w-14 text-lg"
};
function Avatar({ name, size = "md" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		"aria-hidden": true,
		className: cn("inline-flex shrink-0 items-center justify-center rounded-full border border-border bg-surface-2 font-medium text-fg", sizes[size]),
		children: initials(name)
	});
}
var buttonStyles = cva("inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors duration-150 ease-out disabled:cursor-not-allowed disabled:opacity-50", {
	variants: {
		variant: {
			primary: "bg-primary text-primary-fg hover:bg-primary/90",
			secondary: "border border-border bg-transparent text-fg hover:bg-surface-2",
			quiet: "text-muted hover:bg-surface-2 hover:text-fg",
			danger: "border border-danger/40 text-danger hover:bg-danger/10"
		},
		size: {
			sm: "h-11 px-3 text-sm",
			md: "h-11 px-4 text-sm",
			lg: "h-12 px-5 text-base"
		}
	},
	defaultVariants: {
		variant: "primary",
		size: "md"
	}
});
function Button({ className, variant, size, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		className: cn(buttonStyles({
			variant,
			size
		}), className),
		...props
	});
}
var fieldClass = "h-11 w-full rounded-lg border border-border bg-bg px-3 text-sm text-fg transition-colors duration-150 ease-out";
function TextInput(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		...props,
		className: cn(fieldClass, props.className)
	});
}
function TextArea(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		...props,
		className: cn(fieldClass, "h-auto min-h-28 py-3 leading-relaxed", props.className)
	});
}
function Field({ label, hint, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mb-2 block text-sm font-medium text-fg",
				children: label
			}),
			children,
			hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-2 block text-sm leading-relaxed text-muted",
				children: hint
			}) : null
		]
	});
}
function StatusText({ tone, children }) {
	const color = {
		neutral: "text-muted",
		success: "text-success",
		warning: "text-warning",
		danger: "text-danger"
	}[tone];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("text-sm font-medium", color),
		children
	});
}
function Wordmark({ compact = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "flex items-center gap-2.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "flex h-8 w-8 items-center justify-center rounded-lg bg-primary font-serif text-lg leading-none text-primary-fg",
			children: "C"
		}), compact ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "text-sm font-medium tracking-tight text-fg",
			children: ["CreatorVerse ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-muted",
				children: "NG"
			})]
		})]
	});
}
function SkipLink() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href: "#content",
		className: "absolute -top-16 left-4 z-50 rounded-lg bg-primary px-3 py-2 text-sm text-primary-fg focus:top-4",
		children: "Skip to content"
	});
}
function PublicFrame({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipLink, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-30 border-b border-border bg-bg",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							"aria-label": "CreatorVerse NG home",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, {})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							"aria-label": "Marketing",
							className: "hidden items-center gap-6 md:flex",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/discover",
									search: { open: false },
									className: "text-sm text-muted hover:text-fg",
									children: "Discover"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/#pricing",
									className: "text-sm text-muted hover:text-fg",
									children: "Pricing"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/#questions",
									className: "text-sm text-muted hover:text-fg",
									children: "Questions"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/discover",
								search: { open: false },
								className: "text-sm text-muted hover:text-fg md:hidden",
								children: "Discover"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/enter",
								className: buttonStyles({ size: "sm" }),
								children: "Enter studio"
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				id: "content",
				children
			})
		]
	});
}
var NAV = [
	{
		to: "/",
		label: "Home",
		icon: House,
		exact: true
	},
	{
		to: "/discover",
		label: "Discover",
		icon: Compass,
		exact: false
	},
	{
		to: "/collaborate",
		label: "Collaborate",
		icon: Users,
		exact: false
	},
	{
		to: "/notifications",
		label: "Alerts",
		icon: Bell,
		exact: false
	}
];
function StudioFrame({ children }) {
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	const person = useSessionPerson();
	const people = useStudio((state) => state.people);
	const sessionId = useStudio((state) => state.sessionId);
	const requests = useStudio((state) => state.requests);
	const projects = useStudio((state) => state.projects);
	const notifications = useStudio((state) => state.notifications);
	const signIn = useStudio((state) => state.signIn);
	const signOut = useStudio((state) => state.signOut);
	const incoming = requests.some((request) => request.status === "pending" && projects.some((project) => project.id === request.projectId && project.ownerId === sessionId));
	const unread = notifications.some((note) => note.userId === sessionId && !note.read);
	function active(to, exact) {
		if (exact) return pathname === to;
		return pathname === to || pathname.startsWith(`${to}/`);
	}
	const profileActive = pathname.startsWith("/profile");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh md:flex",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipLink, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "sticky top-0 z-40 hidden h-dvh w-60 shrink-0 flex-col border-r border-border bg-bg md:flex",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "flex h-16 items-center px-4",
						"aria-label": "CreatorVerse NG home",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/projects/new",
							className: cn(buttonStyles({ size: "md" }), "w-full"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
								size: 16,
								strokeWidth: 1.75,
								"aria-hidden": true
							}), "New brief"]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						"aria-label": "Studio",
						className: "mt-4 flex flex-1 flex-col gap-1 px-3",
						children: [NAV.map((item) => {
							const Icon = item.icon;
							const on = active(item.to, item.exact);
							const dot = item.to === "/collaborate" && incoming || item.to === "/notifications" && unread;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: item.to,
								search: item.to === "/discover" ? { open: false } : void 0,
								"aria-current": on ? "page" : void 0,
								className: cn("flex h-11 items-center gap-3 rounded-lg px-3 text-sm transition-colors duration-150 ease-out", on ? "bg-surface-2 text-fg" : "text-muted hover:bg-surface-2 hover:text-fg"),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
										size: 18,
										strokeWidth: 1.75,
										"aria-hidden": true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex-1",
										children: item.label
									}),
									dot ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "h-1.5 w-1.5 rounded-full bg-fg",
										"aria-label": "New"
									}) : null
								]
							}, item.to);
						}), person ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/profile/$username",
							params: { username: person.username },
							"aria-current": profileActive ? "page" : void 0,
							className: cn("flex h-11 items-center gap-3 rounded-lg px-3 text-sm transition-colors duration-150 ease-out", profileActive ? "bg-surface-2 text-fg" : "text-muted hover:bg-surface-2 hover:text-fg"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
								name: person.name,
								size: "sm"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Profile" })]
						}) : null]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-t border-border p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/settings",
							"aria-current": pathname.startsWith("/settings") ? "page" : void 0,
							className: cn("mb-1 flex h-11 items-center gap-3 rounded-lg px-3 text-sm transition-colors duration-150 ease-out", pathname.startsWith("/settings") ? "bg-surface-2 text-fg" : "text-muted hover:bg-surface-2 hover:text-fg"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, {
								size: 18,
								strokeWidth: 1.75,
								"aria-hidden": true
							}), "Settings"]
						}), person ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuTrigger, {
							className: "flex w-full items-center gap-3 rounded-2xl p-2 text-left hover:bg-surface-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
								name: person.name,
								size: "sm"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block truncate text-sm text-fg",
									children: person.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block truncate text-xs text-muted",
									children: person.city
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
							side: "top",
							align: "start",
							sideOffset: 8,
							className: "z-50 w-56 rounded-xl border border-border bg-surface p-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "px-3 py-2 text-xs text-faint",
									children: "Switch studio"
								}),
								PERSONAS.map((personaId) => {
									const candidate = personById(people, personaId);
									if (!candidate) return null;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
										onSelect: () => signIn(personaId),
										className: "flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm text-fg outline-none data-highlighted:bg-surface-2",
										children: [candidate.name.split(" ")[0], candidate.id === sessionId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs text-muted",
											children: "Current"
										}) : null]
									}, personaId);
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator, { className: "my-1 h-px bg-border" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
									onSelect: () => signOut(),
									className: "cursor-pointer rounded-lg px-3 py-2 text-sm text-fg outline-none data-highlighted:bg-surface-2",
									children: "Sign out"
								})
							]
						}) })] }) : null]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1 pb-24 md:pb-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-bg px-4 md:hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						"aria-label": "Home",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, {})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/projects/new",
						className: buttonStyles({ size: "sm" }),
						children: "New brief"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					id: "content",
					children
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				"aria-label": "Studio",
				className: "fixed inset-x-0 bottom-0 z-30 border-t border-border bg-bg md:hidden",
				style: { paddingBottom: "env(safe-area-inset-bottom)" },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid h-16 grid-cols-5",
					children: [NAV.map((item) => {
						const Icon = item.icon;
						const on = active(item.to, item.exact);
						const dot = item.to === "/collaborate" && incoming || item.to === "/notifications" && unread;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: item.to,
							search: item.to === "/discover" ? { open: false } : void 0,
							"aria-current": on ? "page" : void 0,
							className: cn("flex flex-col items-center justify-center gap-1 text-xs", on ? "text-fg" : "text-muted"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									size: 18,
									strokeWidth: 1.75,
									"aria-hidden": true
								}), dot ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -right-1 -top-0.5 h-1.5 w-1.5 rounded-full bg-fg" }) : null]
							}), item.label === "Collaborate" ? "Collab" : item.label === "Alerts" ? "Alerts" : item.label]
						}, item.to);
					}), person ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/profile/$username",
						params: { username: person.username },
						"aria-current": profileActive ? "page" : void 0,
						className: cn("flex flex-col items-center justify-center gap-1 text-xs", profileActive ? "text-fg" : "text-muted"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleUser, {
							size: 18,
							strokeWidth: 1.75,
							"aria-hidden": true
						}), "Profile"]
					}) : null]
				})
			})
		]
	});
}
function Frame({ children }) {
	const ready = useStudio((state) => state.ready);
	const sessionId = useStudio((state) => state.sessionId);
	if (ready && sessionId) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StudioFrame, { children });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicFrame, { children });
}
function Hydrate() {
	(0, import_react.useEffect)(() => {
		let alive = true;
		Promise.resolve(useStudio.persist.rehydrate()).then(() => {
			if (alive) useStudio.getState().setReady(true);
		});
		return () => {
			alive = false;
		};
	}, []);
	return null;
}
var styles_default = "/assets/styles-DZuRkuBI.css";
var Route$10 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "CreatorVerse NG" },
			{
				name: "description",
				content: "Post a project, name the roles you need, and choose the people who join."
			},
			{
				name: "theme-color",
				content: "#0c0d10"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,500&family=Outfit:wght@400;500;600&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthProvider, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hydrate, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
					theme: "dark",
					position: "top-center",
					toastOptions: { style: {
						background: "var(--color-surface)",
						color: "var(--color-fg)",
						border: "1px solid var(--color-border)"
					} }
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var $$splitComponentImporter$9 = () => import("./routes-CcMGSh22.mjs");
var Route$9 = createFileRoute("/")({
	head: () => ({ meta: [{ title: "CreatorVerse NG — Build. Showcase. Collaborate." }] }),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./collaborate-Cx7eqlYr.mjs");
var Route$8 = createFileRoute("/collaborate")({
	head: () => ({ meta: [{ title: "Requests · CreatorVerse NG" }] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./discover-Ds-Ealjl.mjs");
var Route$7 = createFileRoute("/discover")({
	validateSearch: (search) => ({ open: search.open === true || search.open === "true" || search.open === "1" }),
	head: () => ({ meta: [{ title: "Discover · CreatorVerse NG" }] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./enter-Cu4HQbWb.mjs");
var Route$6 = createFileRoute("/enter")({
	head: () => ({ meta: [{ title: "Enter the studio · CreatorVerse NG" }] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./notifications-D5EgPy6V.mjs");
var Route$5 = createFileRoute("/notifications")({
	head: () => ({ meta: [{ title: "Alerts · CreatorVerse NG" }] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./settings-B7JQXgWM.mjs");
var Route$4 = createFileRoute("/settings")({
	head: () => ({ meta: [{ title: "Settings · CreatorVerse NG" }] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./collaborate._id-CU5FrzNY.mjs");
var Route$3 = createFileRoute("/collaborate/$id")({
	head: () => ({ meta: [{ title: "Request · CreatorVerse NG" }] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./profile._username-C1x2na2J.mjs");
var Route$2 = createFileRoute("/profile/$username")({
	head: () => ({ meta: [{ title: "Profile · CreatorVerse NG" }] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./projects._id-CWTT0fWL.mjs");
var Route$1 = createFileRoute("/projects/$id")({
	head: () => ({ meta: [{ title: "Brief · CreatorVerse NG" }] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./projects.new-C0gB5NCH.mjs");
var Route = createFileRoute("/projects/new")({
	head: () => ({ meta: [{ title: "New brief · CreatorVerse NG" }] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$9.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$10
});
var CollaborateRoute = Route$8.update({
	id: "/collaborate",
	path: "/collaborate",
	getParentRoute: () => Route$10
});
var DiscoverRoute = Route$7.update({
	id: "/discover",
	path: "/discover",
	getParentRoute: () => Route$10
});
var EnterRoute = Route$6.update({
	id: "/enter",
	path: "/enter",
	getParentRoute: () => Route$10
});
var NotificationsRoute = Route$5.update({
	id: "/notifications",
	path: "/notifications",
	getParentRoute: () => Route$10
});
var SettingsRoute = Route$4.update({
	id: "/settings",
	path: "/settings",
	getParentRoute: () => Route$10
});
var CollaborateIdRoute = Route$3.update({
	id: "/$id",
	path: "/$id",
	getParentRoute: () => CollaborateRoute
});
var ProfileUsernameRoute = Route$2.update({
	id: "/profile/$username",
	path: "/profile/$username",
	getParentRoute: () => Route$10
});
var ProjectsIdRoute = Route$1.update({
	id: "/projects/$id",
	path: "/projects/$id",
	getParentRoute: () => Route$10
});
var ProjectsNewRoute = Route.update({
	id: "/projects/new",
	path: "/projects/new",
	getParentRoute: () => Route$10
});
var CollaborateRouteChildren = { CollaborateIdRoute };
var rootRouteChildren = {
	IndexRoute,
	CollaborateRoute: CollaborateRoute._addFileChildren(CollaborateRouteChildren),
	DiscoverRoute,
	EnterRoute,
	NotificationsRoute,
	SettingsRoute,
	ProfileUsernameRoute,
	ProjectsIdRoute,
	ProjectsNewRoute
};
var routeTree = Route$10._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent,
		defaultNotFoundComponent: NotFound
	});
}
//#endregion
export { openRoles as _, Route$7 as a, useSessionPerson as b, StatusText as c, buttonStyles as d, Avatar as f, cn as g, STAGES as h, Route$3 as i, TextArea as l, PERSONAS as m, Route$1 as n, Button as o, CATEGORIES as p, Route$2 as r, Field as s, router_exports as t, TextInput as u, personById as v, useStudio as x, stageLabel as y };
