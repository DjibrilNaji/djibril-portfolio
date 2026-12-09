import type { Dictionary } from "./types";

export const en: Dictionary = {
	meta: {
		title: "Djibril Naji — Full Stack Developer",
		description:
			"Portfolio of Djibril Naji, full stack developer (React, TypeScript, Node.js, Java) based near Paris, eligible for the VIE program.",
	},
	skipLink: "Skip to content",
	nav: {
		label: "Main navigation",
		top: "Home",
		about: "About",
		expertise: "Expertise",
		projects: "Work",
		architecture: "Architecture",
		experience: "Experience",
		reviews: "Reviews",
		contact: "Contact",
		cta: "Let's talk",
		openMenu: "Open menu",
		closeMenu: "Close menu",
	},
	theme: {
		toLight: "Switch to light theme",
		toDark: "Switch to dark theme",
	},
	language: { label: "Language" },
	palette: {
		open: "Quick navigation",
		placeholder: "Jump to a section, switch theme…",
		goTo: "Go to",
		theme: "Switch theme",
		language: "Lire en français",
		copyEmail: "Copy my email address",
		empty: "No results",
		hint: "↑ ↓ to choose · Enter to run · Esc to close",
	},
	marquee: "Technologies and tools I use",
	hero: {
		eyebrow: "Hello, my name is",
		pitch:
			"I design, build and ship complete web applications: React interfaces, NestJS and Spring Boot APIs, PostgreSQL databases, tests and CI/CD.",
		intro:
			"Full stack developer with nearly 4 years of experience across a startup, a major French bank and a fully remote freelance role. I ship features end to end, from React to APIs (NestJS, Spring Boot) and databases.",
		availability:
			"Eligible for the VIE program · Open to relocation anywhere in the world (USA, Canada, Spain, Portugal…)",
		ctaProjects: "View my work",
		ctaContact: "Get in touch",
		trustedBy: "Worked with",
		portraitAlt: "Portrait of Djibril Naji",
		yearsLabel: ["Years of", "experience"],
		promoTitle: "Ranked first in class",
	},
	about: {
		eyebrow: "About me",
		title: ["Remote-ready,", "shipping end to end"],
		text: "For two years I worked in English every day with engineering teams in India. For almost a year now, I've been freelancing from Asia, fully on my own. I speak French and English. Outside work I travel, play sports and spend a lot of time with generative AI (Claude, Claude Code) and my own side projects. I'm now looking for a full stack developer VIE position.",
		cta: "View my LinkedIn",
		facts: [
			{ label: "Based in", value: "Paris, France" },
			{ label: "Available for", value: "VIE · relocation worldwide" },
			{ label: "Languages", value: "French (native) · professional English" },
			{ label: "Work setup", value: "Fully remote or hybrid" },
		],
		principles: [
			{
				title: "A whole feature, not a ticket",
				text: "I take a topic from the Figma mockup to production: the interface, the API, the queries and the tests.",
			},
			{
				title: "The business before the code",
				text: "I first try to understand what the feature is for and who uses it. That is what a Product Owner singled out in his recommendation.",
			},
			{
				title: "Ship often, break nothing",
				text: "Feature flags, automated tests, quality gates and CI/CD: that is what makes regular releases possible.",
			},
			{
				title: "AI as a working tool",
				text: "I use Claude Code every day and build my own tools with it: agents, scheduled routines, document generation.",
			},
		],
	},
	expertise: {
		eyebrow: "Tech stack",
		title: "What I use, and where",
		intro:
			"Each technology is tied to the project or company where I used it. No skill percentages: context says more.",
		usedOn: "Used on",
		toolsLabel: "Methods and tools",
		items: [
			{
				title: "Frontend",
				description:
					"Data-dense interfaces: shared filters, detail views, design system, from desktop to mobile.",
			},
			{
				title: "Backend",
				description:
					"Structured, secured REST APIs, from data modelling to authentication.",
			},
			{
				title: "Databases",
				description:
					"Relational and analytical databases, versioned migrations, queries over large volumes.",
			},
			{
				title: "Testing and quality",
				description:
					"Unit and end-to-end tests, quality gates before every release.",
			},
			{
				title: "DevOps and delivery",
				description:
					"Continuous integration, containers and progressive delivery behind feature flags.",
			},
		],
	},
	engineering: {
		eyebrow: "Architecture and engineering",
		title: "How I build",
		intro:
			"Four mechanisms taken from my projects and roles, as they actually work.",
		viewFile: "View the file on GitHub",
		items: [
			{
				title: "JWT authentication with a second factor",
				source: "Lootopia · Spring Security",
				text: "The JWT travels in a cookie and is validated by a Spring Security filter on every request. Sessions are stored in the database and sign-in can require a code sent by email.",
				steps: [
					"Request",
					"accessToken cookie",
					"JwtAuthFilter",
					"SecurityContext",
					"Controller",
				],
			},
			{
				title: "AI router with a local fallback",
				source: "E-commerce AI Company · FastAPI",
				text: "Agent tasks go through a PostgreSQL queue that resumes after a restart. The router calls Gemini first and switches to a local model if the API stops responding.",
				steps: [
					"Task",
					"PostgreSQL queue",
					"Worker",
					"Gemini → Ollama",
					"Result",
				],
			},
			{
				title: "Real-time dashboard without polling",
				source: "E-commerce AI Company · Next.js",
				text: "Every state change in the database is published with LISTEN/NOTIFY, then pushed to the browser over Server-Sent Events.",
				steps: [
					"Database write",
					"NOTIFY",
					"LISTEN (API)",
					"Server-Sent Events",
					"Dashboard",
				],
			},
			{
				title: "Safe releases",
				source: "Société Générale · MyNPSC",
				text: "Every change goes through automated tests and a SonarQube quality gate before the GitHub CI/CD deploys it.",
				steps: [
					"Pull request",
					"Jest · Cypress · JUnit",
					"SonarQube quality gate",
					"GitHub CI/CD",
					"Production",
				],
			},
		],
	},
	projects: {
		eyebrow: "Projects",
		title: "Case studies",
		cta: "All my GitHub repositories",
		code: "View code",
		site: "Visit site",
		privateNote: "Personal project · private code",
		architecture: "Architecture",
		context: "Context",
		built: "What I built",
		quality: "Tests and tooling",
		items: [
			{
				category: "SaaS · Freelance",
				description:
					"E-commerce intelligence SaaS: online stores, Meta, Google and TikTok ads, products and brand emails. I work on V3 across front end and back end.",
				highlights: [
					"Filter system shared by all 5 modules of the app, from desktop to mobile",
					"Detail views for Meta, Google, TikTok and Instagram ads and emails",
					"Features shipped behind feature flags, adoption tracked with PostHog",
				],
			},
			{
				category: "Generative AI · Agents",
				description:
					"A team of AI agents that finds e-commerce products, scores them out of 100, studies competitors and builds the brand, driven from a dashboard.",
				highlights: [
					"AI router: Gemini first, automatic fallback to a local model when the API stops answering",
					"PostgreSQL job queue that resumes after a restart",
					"Real-time dashboard through LISTEN/NOTIFY and Server-Sent Events",
				],
			},
			{
				category: "Web · Mobile AR · API",
				description:
					"Treasure-hunt platform: a website, a mobile app and one shared API. School project built in a team of two.",
				highlights: [
					"Secure Spring Boot API: JWT, database sessions, two-factor authentication by email",
					"Geolocated hunts created on a map",
					"React Native mobile app with an augmented-reality scanner (prototype)",
				],
			},
			{
				category: "Automation · AI",
				description:
					"My VIE job-search tool. Every morning it pulls the new Business France offers and scores them. For an offer I keep, one button starts a Claude Code routine that writes a tailored CV and cover letter.",
				highlights: [
					"Scheduled daily import and keyword scoring, with no AI cost",
					"CV and cover letter generated as PDF and Word, checked to fit on one page",
					"Token-protected API for the routines, email reminder before an offer closes",
				],
				note: "Private code · contains my personal data",
			},
			{
				category: "Automation · AI",
				description:
					"The twin of VIE Radar, for Service Civique missions abroad and in French overseas territories, built for applying as a pair.",
				highlights: [
					"Scored on destination, places for two, start date and length",
					"Country or territory found from each mission's coordinates",
					"One application pack, CV and letter, generated per person",
				],
				note: "Private code · contains my personal data",
			},
			{
				category: "E-commerce · Team project",
				description:
					"E-commerce site and back office for a furniture brand. Bachelor team project, 5 developers.",
				highlights: [
					"Complete checkout flow with Stripe payments",
					"Back office with dashboards (Chart.js)",
					"Translated site, images on AWS S3, emails through SendGrid",
				],
			},
			{
				category: "Data · Dashboard",
				description:
					"Combines three public APIs to give every country a strategic score, with charts and PDF export.",
				highlights: [
					"End-to-end typed Hono API with Kysely and Zod",
					"Aggregation and normalisation of heterogeneous sources",
					"The whole app starts with one Docker command",
				],
			},
		],
	},
	experience: {
		eyebrow: "Career",
		title: "Experience",
		techLabel: "Technologies",
		items: [
			{
				company: "TrendTrack",
				url: "https://www.trendtrack.io/fr",
				role: "Full Stack Developer (Freelance)",
				period: "Mar 2026 — Present",
				meta: ["Freelance", "Fully remote from Asia"],
				description:
					"E-commerce intelligence SaaS: online stores, Meta, Google and TikTok ads, products and brand emails.",
				missions: [
					"Evolved V2, then building V3 across front end and back end: 280+ merged pull requests",
					"Rebuilt the shared filter system used by all 5 modules (Explorer, Shops, Ads, Products, Emails), from desktop to mobile",
					"Redesigned the detail views for Meta, Google, TikTok and Instagram ads and emails",
					"Build NestJS endpoints on PostgreSQL and ClickHouse",
					"Ship features behind feature flags and track adoption with PostHog, in a UI localized into 7 languages",
					"Implement Figma designs in the design system (dark mode, shared components) and act on QA feedback",
				],
				stack: [
					"React",
					"TypeScript",
					"TanStack",
					"NestJS",
					"PostgreSQL",
					"ClickHouse",
					"PostHog",
				],
			},
			{
				company: "Career break — Travel",
				period: "Oct 2025 — Mar 2026",
				meta: [],
				isBreak: true,
			},
			{
				company: "Société Générale",
				role: "Full Stack Developer",
				period: "Oct 2023 — Oct 2025",
				meta: ["Work-study · Hybrid", "La Défense, Paris"],
				description:
					"MyNPSC: internal application used to approve the bank's new financial products.",
				missions: [
					"Developed front-end (React, TypeScript) and back-end (Java, Spring Boot) features",
					"Resolved production incidents and improved application performance",
					"Secured releases with automated tests (Jest, Cypress, JUnit, Mockito), SonarQube quality gates and GitHub CI/CD",
					"Worked daily in English with engineering teams in India, in Scrum, and documented changes",
				],
				stack: [
					"React",
					"TypeScript",
					"Java",
					"Spring Boot",
					"PostgreSQL",
					"Cypress",
					"Jest",
					"JUnit",
					"SonarQube",
				],
			},
			{
				company: "JProject",
				role: "Full Stack Developer (startup)",
				period: "Sep 2022 — Sep 2023",
				meta: ["Work-study · Hybrid", "Cergy-Pontoise"],
				description:
					"Turnkey platform for restaurants: website, takeaway ordering and click and collect.",
				missions: [
					"Designed and built nearly the whole platform (only the admin area existed) in a team of 2 developers and 1 intern",
					"Built REST APIs in Django, documented with Swagger, and a responsive Vue.js interface from mockups",
					"Diagnosed and fixed bugs during testing",
				],
				stack: ["Vue.js", "Django", "SQL", "Docker", "Swagger"],
			},
			{
				company: "HSSAINI Saad",
				role: "Full Stack Developer",
				period: "Jan 2022 — Feb 2022",
				meta: ["Ukraine"],
				description:
					"Built REST APIs in Java and PostgreSQL and React interfaces.",
				stack: ["Java", "PostgreSQL", "React"],
			},
		],
	},
	education: {
		eyebrow: "Education",
		title: "Academic path",
		topOfClass: "Top of class",
		items: [
			{
				title: "Master's degree, Full Stack Development",
				detail: "Sup de Vinci, Paris",
			},
			{
				title: "Bachelor's degree, Development",
				detail: "Sup de Vinci, Paris",
			},
			{ title: "BTS SIO, software development", detail: "Lycée de l'Hautil" },
			{ title: "French Baccalaureate, Science", detail: "Lycée Jules Ferry" },
		],
	},
	testimonials: {
		eyebrow: "Recommendations",
		title: "What they say",
		previous: "Previous recommendation",
		next: "Next recommendation",
		note: "Translated from French — originals on LinkedIn.",
		items: [
			{
				quote:
					"Every ticket assigned to him was delivered on time, with an excellent level of quality. Working with him is a real asset for the project!",
				context: "Project Management Consultant · Société Générale",
			},
			{
				quote:
					"He is now a very good full stack developer and a real asset for the team lucky enough to have him.",
				context: "Full Stack Developer & Tech Lead",
			},
			{
				quote:
					"He doesn't just code — he pays attention to business issues, the commercial side and the financial stakes.",
				context: "Product Owner · JProject",
			},
			{
				quote:
					"He really masters React, Remix and Java, and always finds effective solutions, even on the most complex parts.",
				context: "Freelance Creative Developer",
			},
			{
				quote:
					"Djibril has excellent technical expertise and knows how to explain complex concepts clearly.",
				context: "Front-end Web Developer",
			},
		],
	},
	contact: {
		eyebrow: "Contact",
		title: ["Have a project in mind?", "Let's build it together."],
		name: "Your name",
		email: "Your email",
		project: "Your project",
		message: "Your message",
		submit: "Send message",
		sending: "Sending…",
		sent: "Thanks, your message has been sent. I'll get back to you soon.",
		error:
			"Automatic sending is unavailable right now: your mail app opens with the message ready to send. Otherwise, email me at najidjibril@gmail.com.",
		copy: "Copy email",
		copied: "Email copied",
		projectOptions: [
			"VIE",
			"Freelance assignment",
			"Full-time role",
			"Web application",
			"Mobile application",
			"Other",
		],
	},
	footer: { tagline: "Paris & remote", backToTop: "Back to top" },
};
