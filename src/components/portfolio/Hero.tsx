import { profile, trustedBy } from "#/data/portfolio";
import { useI18n } from "#/i18n";
import { LiquidOrb } from "./LiquidOrb";
import { buttonLine, buttonSolid, container, external, Icon } from "./ui";

const step = (i: number) => ({ "--i": i }) as React.CSSProperties;

export function Hero() {
	const { t } = useI18n();

	return (
		<section
			id="top"
			className="relative flex min-h-svh flex-col overflow-hidden pt-16"
		>
			<div
				className={`${container} relative flex flex-1 flex-col justify-between gap-10 pt-8 pb-8 md:pt-12`}
			>
				<div className="label flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-muted">
					<p className="rise m-0" style={step(0)}>
						{profile.title}
					</p>
					<p className="rise m-0 flex items-center gap-2" style={step(1)}>
						<span
							aria-hidden="true"
							className="size-2 animate-pulse rounded-full bg-accent motion-reduce:animate-none"
						/>
						{t.about.facts[1].value}
					</p>
					<p className="rise m-0 max-sm:hidden" style={step(2)}>
						{profile.location}
					</p>
				</div>

				{/* The name frames the sculpture: first name left, last name right, object between */}
				<div className="relative">
					<h1
						aria-label={`${profile.firstName} ${profile.lastName}`}
						className="display m-0 flex flex-col text-[clamp(5rem,min(24vw,27svh),20rem)] leading-[0.8]"
					>
						<span className="drift-left">
							<SplitLetters text={profile.firstName} />
						</span>
						<span className="drift-right self-end italic">
							<SplitLetters
								text={profile.lastName}
								offset={profile.firstName.length}
							/>
						</span>
					</h1>
					<LiquidOrb className="absolute aspect-square max-md:-top-[55%] max-md:-right-[22vw] max-md:w-[60vw] md:top-1/2 md:left-1/2 md:w-[min(62svh,640px)] md:-translate-x-1/2 md:-translate-y-1/2" />
				</div>

				<div className="grid gap-8 lg:grid-cols-12 lg:items-end">
					<div className="flex flex-col gap-5 lg:col-span-5">
						<p
							className="display rise m-0 text-4xl md:text-5xl"
							style={step(3)}
						>
							{t.hero.tagline[0]}
							<br />
							<span className="text-accent italic">{t.hero.tagline[1]}</span>
						</p>
						<div className="rise flex flex-wrap gap-3" style={step(5)}>
							<a href="#projets" className={buttonSolid}>
								{t.hero.ctaProjects} <Icon name="arrowDown" size={16} />
							</a>
							<a href="#contact" className={buttonLine}>
								{t.hero.ctaContact} <Icon name="mail" size={16} />
							</a>
						</div>
					</div>

					<div
						className="rise flex items-start gap-4 lg:col-span-4 lg:col-start-7"
						style={step(4)}
					>
						<img
							src="/djibril-480.webp"
							alt={t.hero.portraitAlt}
							width={480}
							height={480}
							decoding="async"
							className="size-16 shrink-0 rounded-full object-cover grayscale"
						/>
						<p className="m-0 text-base leading-relaxed text-body">
							{t.hero.intro}
						</p>
					</div>

					<div
						className="rise flex flex-col gap-3 lg:col-span-2 lg:col-start-11"
						style={step(6)}
					>
						<span className="label text-muted">{t.hero.trustedBy}</span>
						<ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-2 p-0 lg:flex-col">
							{trustedBy.map((company) => (
								<li key={company.name} className="text-sm font-semibold">
									{company.url ? (
										<a href={company.url} {...external} className="link">
											{company.name}
										</a>
									) : (
										company.name
									)}
								</li>
							))}
						</ul>
					</div>
				</div>
			</div>
		</section>
	);
}

// Each letter animates on its own; screen readers get the h1's aria-label instead.
function SplitLetters({ text, offset = 0 }: { text: string; offset?: number }) {
	return (
		<span aria-hidden="true">
			{[...text].map((char, i) => (
				<span
					// biome-ignore lint/suspicious/noArrayIndexKey: static text, letters repeat
					key={i}
					className="letter-mask"
				>
					<span className="letter" style={step(offset + i)}>
						{char}
					</span>
				</span>
			))}
		</span>
	);
}
