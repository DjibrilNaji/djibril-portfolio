import { coreStack, expertise, profile } from "#/data/portfolio";
import { useI18n } from "#/i18n";
import {
	buttonLine,
	buttonSolid,
	container,
	external,
	Icon,
	Window,
} from "./ui";

const step = (i: number) => ({ "--i": i }) as React.CSSProperties;

// The profile as the file a developer would write: every value comes from the site's own data.
const names = (id: string, count: number) =>
	expertise
		.find((d) => d.id === id)
		?.tech.slice(0, count)
		.map((tech) => tech.name) ?? [];

export function Hero() {
	const { t } = useI18n();
	const profileObject: [string, string | string[]][] = [
		["role", profile.title],
		["location", profile.location],
		["frontend", ["React", "TypeScript", "Next.js", "TanStack"]],
		["backend", ["NestJS", "Java", "Spring Boot"]],
		["data", names("data", 2)],
		["quality", names("quality", 4)],
		["status", t.about.facts[1].value],
	];

	return (
		<section id="top" className="relative overflow-hidden pt-16">
			<div aria-hidden="true" className="grid-bg absolute inset-0" />
			<div
				className={`${container} relative grid gap-12 py-14 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-14 lg:py-28`}
			>
				<div className="flex flex-col items-start gap-6">
					<p
						className="rise label m-0 flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-body"
						style={step(0)}
					>
						<span aria-hidden="true" className="size-2 rounded-full bg-ok" />
						{t.about.facts[1].value}
					</p>
					<h1
						className="rise display m-0 text-[clamp(2.5rem,6vw,4.25rem)]"
						style={step(1)}
					>
						{profile.firstName} {profile.lastName}
						<span className="block text-muted">{profile.title}</span>
					</h1>
					<p
						className="rise m-0 max-w-[52ch] text-lg leading-relaxed text-body"
						style={step(2)}
					>
						{t.hero.pitch}
					</p>
					<ul
						aria-label={t.marquee}
						className="rise m-0 flex list-none flex-wrap gap-2 p-0"
						style={step(3)}
					>
						{coreStack.map((tech) => (
							<li
								key={tech}
								className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-xs font-medium"
							>
								{tech}
							</li>
						))}
					</ul>
					<div className="rise flex flex-wrap gap-3" style={step(4)}>
						<a href="#projets" className={buttonSolid}>
							{t.hero.ctaProjects} <Icon name="arrowDown" size={16} />
						</a>
						<a href="#contact" className={buttonLine}>
							<Icon name="mail" size={16} /> {t.hero.ctaContact}
						</a>
						<a href={profile.github} {...external} className={buttonLine}>
							<Icon name="github" size={16} /> GitHub
						</a>
					</div>
				</div>

				<Window
					title="djibril-naji.ts"
					className="rise shadow-xl shadow-black/5"
				>
					<pre
						className="m-0 overflow-x-auto p-5 font-mono text-[13px] leading-7"
						style={step(5)}
					>
						<code>
							<span className="text-accent">export const</span> developer ={" "}
							{"{"}
							{"\n"}
							{profileObject.map(([key, value]) => (
								<span key={key}>
									{"  "}
									{key}:{" "}
									{Array.isArray(value) ? (
										<>
											[
											{value.map((item, i) => (
												<span key={item}>
													{i > 0 && ", "}
													<span className="text-ok">"{item}"</span>
												</span>
											))}
											]
										</>
									) : (
										<span className="text-ok">"{value}"</span>
									)}
									,{"\n"}
								</span>
							))}
							{"};"}
							<span aria-hidden="true" className="caret text-accent">
								▍
							</span>
						</code>
					</pre>
					<div className="label flex justify-between border-t border-line px-4 py-2 text-muted normal-case">
						<span>TypeScript</span>
						<span>~4 {t.hero.yearsLabel.join(" ").toLowerCase()}</span>
					</div>
				</Window>
			</div>
		</section>
	);
}
