import { profile, projects } from "#/data/portfolio";
import { useI18n } from "#/i18n";
import {
	buttonLine,
	buttonSolid,
	external,
	Flow,
	Icon,
	Section,
	SectionIntro,
} from "./ui";

const pad = (n: number) => String(n).padStart(2, "0");
const heading = "label m-0 mb-3 text-muted";

// Case studies. The row itself already tells the stack; opening it gives the context,
// what was built and the architecture. Native <details> works without JavaScript.
export function Projects() {
	const { t } = useI18n();

	return (
		<Section id="projets" index="02" label={t.projects.eyebrow}>
			<SectionIntro title={t.projects.title} />

			<div className="panel divide-y divide-line overflow-hidden">
				{projects.map((project, i) => {
					const text = t.projects.items[i];
					return (
						<details
							key={project.name}
							name="case"
							open={i === 0}
							className="case group"
						>
							<summary className="grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-1 px-5 py-4 transition-colors hover:bg-ground md:px-6">
								<span className="label text-accent">{pad(i + 1)}</span>
								<span className="flex flex-col gap-1 md:flex-row md:items-baseline md:gap-4">
									<h3 className="m-0 text-lg font-semibold tracking-tight md:text-xl">
										{project.name}
									</h3>
									<span className="text-sm text-muted">{text.category}</span>
								</span>
								<Icon
									name="plus"
									size={20}
									className="text-muted transition-transform duration-300 group-open:rotate-45"
								/>
								<span className="col-span-2 col-start-2 font-mono text-xs text-muted">
									{project.layers.join(" → ")}
								</span>
							</summary>

							<div className="flex flex-col gap-8 border-t border-line bg-ground px-5 py-6 md:px-6 md:py-8">
								<div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:gap-10">
									<div>
										<h4 className={heading}>{t.projects.context}</h4>
										<p className="m-0 leading-relaxed text-body">
											{text.description}
										</p>
										{project.quality && (
											<>
												<h4 className={`${heading} mt-6`}>
													{t.projects.quality}
												</h4>
												<p className="m-0 font-mono text-[13px]">
													{project.quality}
												</p>
											</>
										)}
									</div>
									<div>
										<h4 className={heading}>{t.projects.built}</h4>
										<ul className="m-0 flex list-none flex-col gap-2.5 p-0">
											{text.highlights.map((highlight) => (
												<li
													key={highlight}
													className="flex gap-3 leading-relaxed text-body"
												>
													<Icon
														name="check"
														size={16}
														className="mt-1.5 shrink-0 text-ok"
													/>
													{highlight}
												</li>
											))}
										</ul>
									</div>
								</div>

								<div>
									<h4 className={heading}>{t.projects.architecture}</h4>
									<Flow steps={project.layers} />
								</div>

								<div className="flex flex-wrap items-center gap-3">
									{project.site && (
										<a
											href={project.site}
											{...external}
											className={buttonSolid}
										>
											{t.projects.site} <Icon name="arrowUpRight" size={16} />
										</a>
									)}
									{project.code && (
										<a href={project.code} {...external} className={buttonLine}>
											<Icon name="github" size={16} /> {t.projects.code}
										</a>
									)}
									{!project.site && !project.code && (
										<span className="font-mono text-xs text-muted">
											{text.note ?? t.projects.privateNote}
										</span>
									)}
								</div>
							</div>
						</details>
					);
				})}
			</div>

			<a
				href={`${profile.github}?tab=repositories`}
				{...external}
				className={`${buttonLine} mt-6`}
			>
				<Icon name="github" size={16} /> {t.projects.cta}
			</a>
		</Section>
	);
}
