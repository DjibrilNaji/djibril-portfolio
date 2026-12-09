import { educationSteps } from "#/data/portfolio";
import { useI18n } from "#/i18n";
import { external, Icon, Section } from "./ui";

// The career as a column you read down: dates stay pinned on the left
// while the story of each role scrolls past, and the line fills as you go.
export function Experience() {
	const { t } = useI18n();

	return (
		<>
			<Section id="experience" index="04" label={t.experience.eyebrow}>
				<h2 className="display reveal m-0 mb-12 text-[clamp(2.75rem,6.5vw,6rem)] md:mb-20">
					{t.experience.title}
				</h2>

				<ol className="relative m-0 list-none p-0 pl-6 md:pl-10">
					<span
						aria-hidden="true"
						className="absolute inset-y-0 left-0 w-px bg-line"
					/>
					<span
						aria-hidden="true"
						className="timeline-progress absolute inset-y-0 left-0 w-px bg-accent"
					/>
					{t.experience.items.map((item) =>
						item.isBreak ? (
							<li
								key={item.company}
								className="reveal display relative py-10 text-2xl text-muted italic [--pt:2.5rem] md:py-14 md:text-3xl md:[--pt:3.5rem]"
							>
								<Dot hollow />
								{item.company}
								<span className="label mt-2 block not-italic">
									{item.period}
								</span>
							</li>
						) : (
							<li
								key={item.company}
								className="relative grid gap-6 border-t border-line py-10 [--pt:2.5rem] first:border-t-0 first:pt-0 first:[--pt:0rem] md:grid-cols-12 md:gap-10 md:py-16 md:[--pt:4rem] md:first:[--pt:0rem]"
							>
								<Dot />
								<div className="flex flex-col gap-1 self-start md:sticky md:top-24 md:col-span-4">
									<span className="label text-accent">{item.period}</span>
									{item.meta.map((line) => (
										<span key={line} className="label text-muted normal-case">
											{line}
										</span>
									))}
								</div>
								<div className="reveal flex flex-col gap-6 md:col-span-8">
									<div>
										<h3 className="display m-0 text-[clamp(2.25rem,5vw,4.25rem)]">
											{item.url ? (
												<a
													href={item.url}
													{...external}
													className="group inline-flex items-baseline gap-2"
												>
													<span className="link">{item.company}</span>
													<Icon
														name="arrowUpRight"
														size={24}
														className="text-accent transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
													/>
												</a>
											) : (
												item.company
											)}
										</h3>
										<p className="m-0 mt-2 text-lg font-semibold">
											{item.role}
										</p>
									</div>
									{item.description && (
										<p className="m-0 max-w-[60ch] text-lg leading-relaxed text-body">
											{item.description}
										</p>
									)}
									{item.missions && (
										<ul className="m-0 list-none p-0">
											{item.missions.map((mission) => (
												<li
													key={mission}
													className="flex gap-4 border-t border-line py-3 leading-relaxed text-body"
												>
													<span aria-hidden="true" className="text-accent">
														→
													</span>
													{mission}
												</li>
											))}
										</ul>
									)}
									{item.stack && (
										<ul
											aria-label={t.experience.techLabel}
											className="m-0 flex list-none flex-wrap gap-x-5 gap-y-1 p-0 font-mono text-sm text-muted"
										>
											{item.stack.map((tech) => (
												<li key={tech}>{tech}</li>
											))}
										</ul>
									)}
								</div>
							</li>
						),
					)}
				</ol>
			</Section>

			<Section
				id="formation"
				index="05"
				label={t.education.eyebrow}
				className="bg-accent-soft"
			>
				<div className="grid gap-10 lg:grid-cols-12">
					<h2 className="display reveal m-0 text-[clamp(2.5rem,5vw,4.5rem)] lg:col-span-5">
						{t.education.title}
					</h2>
					<ol className="m-0 list-none p-0 lg:col-span-7">
						{educationSteps.map((item, i) => (
							<li
								key={t.education.items[i].title}
								className="reveal flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-ink/20 py-5"
							>
								<div>
									<h3 className="display m-0 text-3xl leading-tight">
										{t.education.items[i].title}
									</h3>
									<p className="label m-0 mt-1 text-muted normal-case">
										{t.education.items[i].detail}
									</p>
								</div>
								{item.topOfClass && (
									<span className="label text-accent">
										✳ {t.education.topOfClass}
									</span>
								)}
							</li>
						))}
					</ol>
				</div>
			</Section>
		</>
	);
}

function Dot({ hollow = false }: { hollow?: boolean }) {
	return (
		<span
			aria-hidden="true"
			className={`absolute top-[calc(var(--pt)+0.3rem)] -left-6 size-[9px] -translate-x-1/2 rounded-full border border-accent md:-left-10 ${hollow ? "bg-ground" : "bg-accent"}`}
		/>
	);
}
