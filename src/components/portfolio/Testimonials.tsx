import { useState } from "react";
import { testimonialAuthors } from "#/data/portfolio";
import { useI18n } from "#/i18n";
import { Icon, iconButton, Section } from "./ui";

const pad = (n: number) => String(n).padStart(2, "0");

// One voice at a time, set large: a recommendation deserves the full width.
export function Testimonials() {
	const { t } = useI18n();
	const [index, setIndex] = useState(0);
	const total = testimonialAuthors.length;
	const item = t.testimonials.items[index];
	const move = (delta: number) => setIndex((i) => (i + delta + total) % total);

	return (
		<Section id="avis" index="06" label={t.testimonials.eyebrow}>
			<h2 className="sr-only">{t.testimonials.title}</h2>
			<figure className="m-0" aria-live="polite">
				<span
					aria-hidden="true"
					className="display block h-[0.5em] text-[clamp(6rem,16vw,14rem)] text-accent"
				>
					“
				</span>
				{/* keyed so each quote replays the entrance */}
				<blockquote
					key={index}
					className="display rise m-0 max-w-[22ch] text-[clamp(2rem,5.2vw,5rem)] leading-[1.02] [--i:-3]"
				>
					{item.quote}
				</blockquote>
				<figcaption className="mt-10 flex flex-wrap items-end justify-between gap-6 border-t border-line pt-5">
					<span className="flex flex-col gap-1">
						<span className="text-lg font-semibold">
							{testimonialAuthors[index]}
						</span>
						<span className="label text-muted normal-case">{item.context}</span>
					</span>
					<span className="flex items-center gap-3">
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
