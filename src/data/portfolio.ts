// Language-neutral data. Every translated string lives in src/i18n/{fr,en}.ts,
// in lists that line up by index with the ones below.

export const siteUrl = "https://najidjibril.vercel.app";

export const profile = {
	firstName: "Djibril",
	lastName: "Naji",
	title: "Full Stack Developer",
	location: "Paris, France",
	email: "najidjibril@gmail.com",
	linkedin: "https://www.linkedin.com/in/djibrilnaji",
	github: "https://github.com/DjibrilNaji",
	// JPEG kept for social cards; the page itself loads the WebP variants.
	photo: "/djibril.jpg",
	photoSrcSet: "/djibril-480.webp 480w, /djibril-720.webp 720w",
	photoSizes: "(min-width: 1024px) 420px, 90vw",
	// Web3Forms access key (public by design). Empty = fall back to a mailto link.
	contactFormKey: "e00cd3f5-eb36-4e6b-962e-ec5396398192",
};

// shortcut: logos hotlinked from Google's favicon service; move them to public/ if it ever fails.
const favicon = (domain: string) =>
	`https://www.google.com/s2/favicons?domain=${domain}&sz=128`;

export const trustedBy = [
	{
		name: "TrendTrack",
		logo: favicon("trendtrack.io"),
		url: "https://www.trendtrack.io/fr",
	},
	{ name: "Société Générale", logo: favicon("sg.fr") },
	{ name: "JProject", logo: null },
];

// The first technologies a recruiter should read, in the hero.
export const coreStack = [
	"React",
	"TypeScript",
	"Next.js",
	"NestJS",
	"Java",
	"Spring Boot",
	"PostgreSQL",
];

// Stack by domain. `where` names the project or company each technology was used on;
// every entry was checked against the repos' dependency files or the CV.
export const expertise = [
	{
		id: "frontend",
		tech: [
			{ name: "React", where: "TrendTrack · Société Générale" },
			{ name: "TypeScript", where: "TrendTrack · Société Générale" },
			{ name: "Next.js", where: "VIE Radar · E-commerce AI Company · ÀIRNEIS" },
			{ name: "TanStack (Router, Query)", where: "TrendTrack · Lootopia" },
			{ name: "Remix", where: "Lootopia" },
			{ name: "React Native · Expo", where: "Lootopia" },
			{ name: "Vue.js", where: "JProject" },
			{ name: "Zod", where: "Lootopia · Strategic Intelligence" },
			{ name: "Tailwind CSS", where: "Portfolio" },
		],
	},
	{
		id: "backend",
		tech: [
			{ name: "Java · Spring Boot", where: "Société Générale · Lootopia" },
			{ name: "Spring Security · JWT", where: "Lootopia" },
			{ name: "Spring Data JPA (Hibernate)", where: "Lootopia" },
			{ name: "NestJS", where: "TrendTrack" },
			{ name: "Node.js · Hono", where: "Strategic Intelligence" },
			{ name: "Django REST", where: "JProject" },
			{ name: "FastAPI", where: "E-commerce AI Company" },
		],
	},
	{
		id: "data",
		tech: [
			{
				name: "PostgreSQL",
				where: "TrendTrack · Société Générale · E-commerce AI Company",
			},
			{ name: "ClickHouse", where: "TrendTrack" },
			{ name: "SQL Server", where: "Lootopia" },
			{ name: "Liquibase", where: "Lootopia" },
			{ name: "Kysely", where: "Strategic Intelligence" },
			{ name: "SQLAlchemy · Alembic", where: "E-commerce AI Company" },
			{ name: "MongoDB · Redis" },
		],
	},
	{
		id: "quality",
		tech: [
			{ name: "Jest", where: "Société Générale · Lootopia" },
			{ name: "Cypress", where: "Société Générale · Lootopia" },
			{ name: "JUnit · Mockito", where: "Société Générale" },
			{ name: "SonarQube", where: "Société Générale" },
			{ name: "Vitest", where: "Portfolio" },
			{ name: "Playwright" },
		],
	},
	{
		id: "devops",
		tech: [
			{ name: "GitHub Actions · CI/CD", where: "Société Générale · Lootopia" },
			{ name: "Docker", where: "JProject · Strategic Intelligence" },
			{ name: "Feature flags · PostHog", where: "TrendTrack" },
			{ name: "Vercel", where: "VIE Radar · Portfolio" },
		],
	},
] satisfies { id: string; tech: { name: string; where?: string }[] }[];

export const workingTools = [
	"Scrum",
	"Code review",
	"Figma",
	"Linear",
	"Jira",
	"Claude Code",
];

// Real excerpt shown in the engineering section (Lootopia, built as a pair).
export const jwtFilter = {
	file: "server/…/filter/JwtAuthFilter.java",
	url: "https://github.com/DjibrilNaji/lootopia/blob/main/server/src/main/java/com/lootopia/server/filter/JwtAuthFilter.java",
	code: `String jwt = extractTokenFromCookie(request);

if (jwt == null) {
  filterChain.doFilter(request, response);
  return;
}

String userEmail = jwtService.extractUsername(jwt);

if (userEmail != null
    && SecurityContextHolder.getContext().getAuthentication() == null) {
  UserDetails userDetails = userDetailsService.loadUserByUsername(userEmail);

  if (jwtService.isTokenValid(jwt, userDetails)) {
    var authToken = new UsernamePasswordAuthenticationToken(
        userDetails, null, userDetails.getAuthorities());
    SecurityContextHolder.getContext().setAuthentication(authToken);
  }
}`,
};

// `layers` draws the architecture diagram of each case study, front to back.
// `quality` lists the tests and tooling found in the repo, when there are any.
export type Project = {
	name: string;
	layers: string[];
	quality?: string;
	code?: string;
	site?: string;
};

export const projects: Project[] = [
	{
		name: "TrendTrack",
		layers: ["React · TanStack", "NestJS", "PostgreSQL · ClickHouse"],
		site: "https://www.trendtrack.io/fr",
	},
	{
		name: "E-commerce AI Company",
		layers: ["Next.js 16", "FastAPI · worker", "PostgreSQL", "Gemini → Ollama"],
	},
	{
		name: "Lootopia",
		layers: ["Remix · Expo AR", "Spring Boot", "SQL Server"],
		quality: "Jest · Cypress · GitHub Actions · Liquibase",
		code: "https://github.com/DjibrilNaji/lootopia",
	},
	{
		name: "VIE Radar",
		layers: ["Vercel Cron", "Next.js 16", "Neon Postgres", "Claude Code"],
	},
	{
		name: "Civique Radar",
		layers: ["Vercel Cron", "Next.js 16", "Neon Postgres", "Claude Code"],
	},
	{
		name: "ÀIRNEIS",
		layers: ["Next.js", "Objection · Stripe", "PostgreSQL"],
		code: "https://github.com/DjibrilNaji/airneis-projet-sdv-b3",
	},
	{
		name: "Strategic Intelligence",
		layers: ["Next.js · Recharts", "Hono · Kysely", "PostgreSQL"],
		quality: "Zod · Docker Compose",
		code: "https://github.com/DjibrilNaji/strategic-intelligence-dashboard",
	},
];

export const testimonialAuthors = [
	"Pierre Barbon",
	"Maxime Leviel",
	"Jérémy Thebault",
	"Marvin Sabin",
	"Amin Houssni",
];

// Academic path, most recent first; `topOfClass` shows the "major de promotion" badge.
export const educationSteps = [
	{ topOfClass: false },
	{ topOfClass: true },
	{ topOfClass: true },
	{ topOfClass: false },
];
