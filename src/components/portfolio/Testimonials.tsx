import { useState } from "react";
import { testimonialAuthors } from "#/data/portfolio";
import { useI18n } from "#/i18n";
import { Icon, iconButton, Section, SectionIntro } from "./ui";

const pad = (n: number) => String(n).padStart(2, "0");

// One recommendation at a time, with its author and context.
export function Testimonials() {
	const { t } = useI18n();
	const [index, setIndex] = useState(0);
	const total = testimonialAuthors.length;
	const item = t.testimonials.items[index];
	const move = (delta: number) => setIndex((i) => (i + delta + total) % total);

	return (
		<Section id="avis" index="07" label={t.testimonials.eyebrow}>
			<SectionIntro title={t.testimonials.title} />
			<figure className="panel m-0 p-5 md:p-8" aria-live="polite">
				{/* keyed so each quote replays the entrance */}
				<blockquote
					key={index}
					className="rise m-0 max-w-[65ch] text-lg leading-relaxed md:text-xl md:leading-relaxed"
				>
					“{item.quote}”
				</blockquote>
				<figcaption className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-line pt-5">
					<span className="flex flex-col gap-1">
						<span className="font-semibold">{testimonialAuthors[index]}</span>
						<span className="text-sm text-muted">{item.context}</span>
					</span>
					<span className="flex items-center gap-2">
						<span className="label mr-2 text-muted">
							{pad(index + 1)} / {pad(total)}
						</span>
						<button
							type="button"
							onClick={() => move(-1)}
							aria-label={t.testimonials.previous}
							className={iconButton}
						>
							<Icon name="chevronLeft" />
						</button>
						<button
							type="button"
							onClick={() => move(1)}
							aria-label={t.testimonials.next}
							className={iconButton}
						>
							<Icon name="chevronRight" />
						</button>
					</span>
				</figcaption>
			</figure>
			{t.testimonials.note && (
				<p className="m-0 mt-4 text-sm text-muted">{t.testimonials.note}</p>
			)}
		</Section>
	);
}
