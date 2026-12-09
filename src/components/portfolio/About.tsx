import { profile } from "#/data/portfolio";
import { useI18n } from "#/i18n";
import { buttonLine, external, Icon, Section } from "./ui";

// Who is behind the code: a short text, the key facts, and how I work.
export function About() {
	const { t } = useI18n();

	return (
		<Section id="a-propos" index="06" label={t.about.eyebrow}>
			<div className="grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-14">
				<div>
					<h2 className="display m-0 text-3xl md:text-[2.75rem]">
						{t.about.title.join(" ")}
					</h2>
					<p className="mt-5 mb-6 max-w-[60ch] text-lg leading-relaxed text-body">
						{t.about.text}
					</p>
					<a href={profile.linkedin} {...external} className={buttonLine}>
						<Icon name="linkedin" size={16} /> {t.about.cta}
					</a>
				</div>

				<div className="panel self-start p-5">
					<div className="flex items-center gap-4">
						<img
							src="/djibril-480.webp"
							alt={t.hero.portraitAlt}
							width={480}
							height={480}
							loading="lazy"
							decoding="async"
							className="size-16 rounded-lg object-cover"
						/>
						<div>
							<p className="m-0 font-semibold">
								{profile.firstName} {profile.lastName}
							</p>
							<p className="m-0 text-sm text-muted">{profile.title}</p>
						</div>
					</div>
					<dl className="m-0 mt-4">
						{t.about.facts.map((fact) => (
							<div
								key={fact.label}
								className="flex items-baseline justify-between gap-6 border-t border-line py-2.5"
							>
								<dt className="label shrink-0 text-muted">{fact.label}</dt>
								<dd className="m-0 text-right text-sm font-medium">
									{fact.value}
								</dd>
							</div>
						))}
					</dl>
				</div>
			</div>

			<ol className="m-0 mt-10 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
				{t.about.principles.map((principle, i) => (
					<li key={principle.title} className="panel flex flex-col gap-2 p-5">
						<span className="label text-accent">0{i + 1}</span>
						<h3 className="m-0 text-base font-semibold">{principle.title}</h3>
						<p className="m-0 text-sm leading-relaxed text-body">
							{principle.text}
						</p>
					</li>
				))}
			</ol>
		</Section>
	);
}
