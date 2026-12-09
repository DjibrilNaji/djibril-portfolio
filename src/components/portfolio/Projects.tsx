import { profile, projects } from "#/data/portfolio";
import { useI18n } from "#/i18n";
import { buttonLine, buttonSolid, external, Icon, Section } from "./ui";

const pad = (n: number) => String(n).padStart(2, "0");

// An index of case studies. Native <details name> keeps one open at a time,
// works without JavaScript and stays keyboard-accessible.
export function Projects() {
	const { t } = useI18n();

	return (
		<Section id="projets" index="03" label={t.projects.eyebrow}>
			<h2 className="display reveal m-0 mb-12 text-[clamp(2.75rem,6.5vw,6rem)] md:mb-20">
				{t.projects.title}
			</h2>

			<div className="border-b border-ink">
				{projects.map((project, i) => {
					const text = t.projects.items[i];
					return (
						<details
							key={project.name}
							name="case"
							open={i === 0}
							className="case group border-t border-ink"
							style={{ "--hue": project.hue } as React.CSSProperties}
						>
							<summary className="grid grid-cols-[auto_1fr_auto] items-baseline gap-x-4 py-5 md:grid-cols-12 md:gap-x-10 md:py-7">
								<span className="label text-muted md:col-span-1">
									{pad(i + 1)}
								</span>
								<h3 className="display m-0 text-[clamp(2rem,5.5vw,4.75rem)] transition-transform duration-500 ease-out-expo group-open:italic group-hover:translate-x-3 md:col-span-7">
									{project.name}
								</h3>
								<span className="label col-start-2 text-muted md:col-span-3 md:col-start-auto">
									{text.category}
								</span>
								<span className="col-start-3 row-start-1 self-center justify-self-end text-ink transition-transform duration-500 ease-out-expo group-open:rotate-45 md:col-span-1 md:col-start-auto md:row-start-auto">
									<Icon name="plus" size={28} />
								</span>
							</summary>

							<div className="grid gap-10 pt-4 pb-12 md:grid-cols-12 md:gap-x-10 md:pb-16">
								<div className="flex flex-col gap-8 md:col-span-6 md:col-start-2">
									<div>
										<h4 className="label m-0 mb-3 text-muted">
											{t.projects.context}
										</h4>
										<p className="m-0 text-lg leading-relaxed">
											{text.description}
										</p>
									</div>
									<div>
										<h4 className="label m-0 mb-3 text-muted">
											{t.projects.built}
										</h4>
										<ol className="m-0 list-none p-0">
											{text.highlights.map((highlight, j) => (
												<li
													key={highlight}
													className="flex gap-4 border-t border-line py-3 leading-relaxed text-body"
												>
													<span className="label mt-1 text-accent">
														{pad(j + 1)}
													</span>
													{highlight}
												</li>
											))}
										</ol>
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
											<a
												href={project.code}
												{...external}
												className={buttonLine}
											>
												<Icon name="github" size={16} /> {t.projects.code}
											</a>
										)}
										{!project.site && !project.code && (
											<span className="label text-muted normal-case">
												{text.note ?? t.projects.privateNote}
											</span>
										)}
									</div>
								</div>

								<Architecture
									layers={project.layers}
									label={t.projects.architecture}
								/>
							</div>
						</details>
					);
				})}
			</div>

			<a
				href={`${profile.github}?tab=repositories`}
				{...external}
				className={`${buttonLine} mt-10`}
			>
				{t.projects.cta} <Icon name="arrowUpRight" size={16} />
			</a>
		</Section>
	);
}

// The project's identity: its real architecture, front to back, in its own colour,
// with a request travelling down the stack.
function Architecture({ layers, label }: { layers: string[]; label: string }) {
	return (
		<div className="arch relative self-start p-6 md:col-span-4 md:col-start-9 md:p-8">
			<h4 className="label m-0 mb-6 opacity-70">{label}</h4>
			<ol className="relative m-0 list-none p-0">
				<span
					aria-hidden="true"
					className="absolute top-2 bottom-2 left-[5px] w-px bg-current opacity-30"
				/>
				<span aria-hidden="true" className="absolute top-2 bottom-2 left-0">
					<span
						className="packet absolute left-0 -mt-[5px] size-[11px] rounded-full"
						style={{ background: "oklch(0.6 0.2 var(--hue))" }}
					/>
				</span>
				{layers.map((layer, i) => (
					<li key={layer} className="relative flex flex-col py-3 pl-8">
						<span
							aria-hidden="true"
							className="absolute top-1/2 left-0 size-[11px] -translate-y-1/2 rounded-full border border-current"
							style={{ background: "var(--arch-bg)" }}
						/>
						<span className="label opacity-60">L{i + 1}</span>
						<span className="display text-3xl leading-tight">{layer}</span>
					</li>
				))}
			</ol>
		</div>
	);
}
