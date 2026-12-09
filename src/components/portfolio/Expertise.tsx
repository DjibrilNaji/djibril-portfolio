import { expertise, workingTools } from "#/data/portfolio";
import { useI18n } from "#/i18n";
import { Section, SectionIntro } from "./ui";

// The stack as a reference table: domain, technology, and where it was actually used.
export function Expertise() {
	const { t } = useI18n();

	return (
		<Section id="expertise" index="01" label={t.expertise.eyebrow}>
			<SectionIntro title={t.expertise.title}>{t.expertise.intro}</SectionIntro>

			<div className="panel divide-y divide-line">
				{expertise.map((domain, i) => (
					<div
						key={domain.id}
						className="grid gap-4 p-5 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-10 md:p-6"
					>
						<div>
							<h3 className="m-0 flex items-baseline gap-3 text-lg font-semibold">
								<span className="label text-accent">0{i + 1}</span>
								{t.expertise.items[i].title}
							</h3>
							<p className="m-0 mt-2 text-sm leading-relaxed text-body">
								{t.expertise.items[i].description}
							</p>
						</div>
						<table className="w-full border-collapse text-sm">
							<thead className="sr-only">
								<tr>
									<th scope="col">{t.expertise.items[i].title}</th>
									<th scope="col">{t.expertise.usedOn}</th>
								</tr>
							</thead>
							<tbody>
								{domain.tech.map((tech) => (
									<tr
										key={tech.name}
										className="border-b border-line last:border-0"
									>
										<th
											scope="row"
											className="py-2 pr-4 text-left align-top font-mono text-[13px] font-medium"
										>
											{tech.name}
										</th>
										<td className="py-2 text-right align-top text-muted md:text-left">
											{tech.where}
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				))}
			</div>

			<div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center md:gap-6">
				<span className="label shrink-0 text-muted">
					{t.expertise.toolsLabel}
				</span>
				<ul className="m-0 flex list-none flex-wrap gap-2 p-0">
					{workingTools.map((tool) => (
						<li
							key={tool}
							className="rounded-md border border-line px-2.5 py-1 font-mono text-xs"
						>
							{tool}
						</li>
					))}
				</ul>
			</div>
		</Section>
	);
}
