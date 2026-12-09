import { jwtFilter } from "#/data/portfolio";
import { useI18n } from "#/i18n";
import { external, Flow, Icon, Section, SectionIntro, Window } from "./ui";

// How real mechanisms work, for the reader who wants to judge the engineering:
// each one is a flow diagram, and the first comes with the code behind it.
export function Engineering() {
	const { t } = useI18n();

	return (
		<Section id="architecture" index="03" label={t.engineering.eyebrow}>
			<SectionIntro title={t.engineering.title}>
				{t.engineering.intro}
			</SectionIntro>

			<div className="flex flex-col gap-5">
				{t.engineering.items.map((item, i) => (
					<article key={item.title} className="panel p-5 md:p-6">
						<div className="mb-5 grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-10">
							<div>
								<p className="label m-0 mb-2 text-accent normal-case">
									{item.source}
								</p>
								<h3 className="m-0 text-xl font-semibold tracking-tight">
									{item.title}
								</h3>
							</div>
							<p className="m-0 leading-relaxed text-body">{item.text}</p>
						</div>
						<Flow steps={item.steps} />
						{i === 0 && (
							<Window title={jwtFilter.file} className="mt-5 bg-ground">
								<pre
									// biome-ignore lint/a11y/noNoninteractiveTabindex: scrollable code must be reachable by keyboard
									tabIndex={0}
									className="m-0 overflow-x-auto p-4 font-mono text-xs leading-6 text-body"
								>
									<code>{jwtFilter.code}</code>
								</pre>
								<a
									href={jwtFilter.url}
									{...external}
									className="label flex items-center gap-2 border-t border-line px-4 py-2.5 text-muted normal-case hover:text-ink"
								>
									<Icon name="github" size={14} /> {t.engineering.viewFile}
								</a>
							</Window>
						)}
					</article>
				))}
			</div>
		</Section>
	);
}
