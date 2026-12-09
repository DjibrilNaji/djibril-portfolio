import { expertise } from "#/data/portfolio";
import { useI18n } from "#/i18n";

const stack = expertise.flatMap((d) => d.tech);

// Oversized band between the hero and the content; the copy is duplicated for a seamless loop.
export function StackMarquee() {
	const { t } = useI18n();
	const items = (hidden: boolean) => (
		<ul
			aria-hidden={hidden || undefined}
			className="m-0 flex shrink-0 list-none items-center p-0"
		>
			{stack.map((tech, i) => (
				<li
					key={tech}
					className={`display flex items-center text-[clamp(3rem,9vw,8rem)] whitespace-nowrap ${i % 2 ? "italic" : ""}`}
				>
					{tech}
					<span
						aria-hidden="true"
						className="mx-[0.35em] text-[0.4em] text-accent"
					>
						✳
					</span>
				</li>
			))}
		</ul>
	);

	return (
		<section
			aria-label={t.marquee}
			className="marquee overflow-hidden border-y border-line py-6 md:py-10"
		>
			<div className="marquee-track flex w-max">
				{items(false)}
				{items(true)}
			</div>
		</section>
	);
}
