import { educationSteps } from "#/data/portfolio";
import { useI18n } from "#/i18n";
import { external, Icon, Section, SectionIntro } from "./ui";

// Each role as a record: when and where on the left, what was built and with what on the right.
export function Experience() {
	const { t } = useI18n();

	return (
		<>
			<Section id="experience" index="04" label={t.experience.eyebrow}>
				<SectionIntro title={t.experience.title} />

				<ol className="panel m-0 list-none divide-y divide-line p-0">
					{t.experience.items.map((item) =>
						item.isBreak ? (
							<li
								key={item.company}
								className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-4 text-sm text-muted md:px-6"
							>
								<span>{item.company}</span>
								<span className="font-mono text-xs">{item.period}</span>
							</li>
						) : (
							<li
								key={item.company}
								className="grid gap-5 p-5 md:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)] md:gap-10 md:p-6"
							>
								<div className="flex flex-col gap-1 self-start md:sticky md:top-24">
									<span className="font-mono text-xs font-medium text-accent">
										{item.period}
									</span>
									{item.meta.map((line) => (
										<span key={line} className="text-sm text-muted">
											{line}
										</span>
									))}
								</div>
								<div className="flex flex-col gap-4">
									<div>
										<h3 className="m-0 text-xl font-semibold tracking-tight">
											{item.url ? (
												<a
													href={item.url}
													{...external}
													className="inline-flex items-center gap-1.5"
												>
													<span className="link">{item.company}</span>
													<Icon
														name="arrowUpRight"
														size={16}
														className="text-muted"
													/>
												</a>
											) : (
												item.company
											)}
										</h3>
										<p className="m-0 mt-1 text-sm font-medium text-body">
											{item.role}
										</p>
									</div>
									{item.description && (
										<p className="m-0 leading-relaxed text-body">
											{item.description}
										</p>
									)}
									{item.missions && (
										<ul className="m-0 flex list-none flex-col gap-2 p-0">
											{item.missions.map((mission) => (
												<li
													key={mission}
													className="flex gap-3 leading-relaxed text-body"
												>
													<span
														aria-hidden="true"
														className="font-mono text-accent"
													>
														›
													</span>
													{mission}
												</li>
											))}
										</ul>
									)}
									{item.stack && (
										<ul
											aria-label={t.experience.techLabel}
											className="m-0 flex list-none flex-wrap gap-2 p-0"
										>
											{item.stack.map((tech) => (
												<li
													key={tech}
													className="rounded-md border border-line px-2 py-0.5 font-mono text-xs"
												>
													{tech}
												</li>
											))}
										</ul>
									)}
								</div>
							</li>
						),
					)}
				</ol>
			</Section>

			<Section id="formation" index="05" label={t.education.eyebrow}>
				<SectionIntro title={t.education.title} />
				<ol className="panel m-0 list-none divide-y divide-line p-0">
					{educationSteps.map((item, i) => (
						<li
							key={t.education.items[i].title}
							className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-5 py-4 md:px-6"
						>
							<div>
								<h3 className="m-0 text-base font-semibold">
									{t.education.items[i].title}
								</h3>
								<p className="m-0 mt-0.5 text-sm text-muted">
									{t.education.items[i].detail}
								</p>
							</div>
							{item.topOfClass && (
								<span className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-xs text-accent">
									{t.education.topOfClass}
								</span>
							)}
						</li>
					))}
				</ol>
			</Section>
		</>
	);
}
