import { profile } from "#/data/portfolio";
import { useI18n } from "#/i18n";
import { buttonLine, external, Icon, Section } from "./ui";

// Editorial spread: statement, portrait, facts, then the way I work.
export function About() {
	const { t } = useI18n();

	return (
		<Section id="a-propos" index="01" label={t.about.eyebrow}>
			<div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
				<div className="reveal lg:col-span-7">
					<h2 className="display m-0 text-[clamp(2.75rem,6.5vw,6rem)]">
						{t.about.title[0]}
						<br />
						<span className="italic">{t.about.title[1]}</span>
					</h2>
					<p className="mt-10 mb-8 max-w-[56ch] text-lg leading-relaxed text-body md:text-xl md:leading-relaxed">
						{t.about.text}
					</p>
					<a href={profile.linkedin} {...external} className={buttonLine}>
						{t.about.cta} <Icon name="arrowUpRight" size={16} />
					</a>
				</div>

				<figure className="reveal m-0 lg:col-span-4 lg:col-start-9">
					<img
						src="/djibril-720.webp"
						srcSet={profile.photoSrcSet}
						sizes={profile.photoSizes}
						alt={t.hero.portraitAlt}
						width={720}
						height={720}
						loading="lazy"
						decoding="async"
						className="aspect-[4/5] w-full object-cover grayscale transition duration-700 hover:grayscale-0"
					/>
					<figcaption className="label mt-3 flex justify-between text-muted">
						<span>
							{profile.firstName} {profile.lastName}
						</span>
						<span>~4 {t.hero.yearsLabel.join(" ")}</span>
					</figcaption>
					<dl className="m-0 mt-8">
						{t.about.facts.map((fact) => (
							<div
								key={fact.label}
								className="flex items-baseline justify-between gap-6 border-t border-line py-3"
							>
								<dt className="label shrink-0 text-muted">{fact.label}</dt>
								<dd className="m-0 text-right text-sm font-semibold">
									{fact.value}
								</dd>
							</div>
						))}
					</dl>
				</figure>
			</div>

			<ol className="m-0 mt-20 grid list-none gap-x-10 p-0 sm:grid-cols-2 lg:mt-28 lg:grid-cols-4">
				{t.about.principles.map((principle, i) => (
					<li
						key={principle.title}
						className="reveal flex flex-col gap-3 border-t border-ink py-6"
					>
						<span className="label text-accent">0{i + 1}</span>
						<h3 className="display m-0 text-3xl leading-none">
							{principle.title}
						</h3>
						<p className="m-0 text-sm leading-relaxed text-body">
							{principle.text}
						</p>
					</li>
				))}
			</ol>
		</Section>
	);
}
