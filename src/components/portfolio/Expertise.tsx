import { useState } from "react";
import { expertise, workingTools } from "#/data/portfolio";
import { useI18n } from "#/i18n";
import { Section } from "./ui";

// Constellation geometry, in a 600x600 field centred on (300, 300).
const C = 300;
// Rounded: server and browser disagree on the last float digit, which breaks hydration.
const polar = (angle: number, radius: number) => ({
	x: Math.round(C + radius * Math.cos((angle * Math.PI) / 180)),
	y: Math.round(C + radius * Math.sin((angle * Math.PI) / 180)),
});
const SPREAD = 76; // degrees a domain's technologies fan out over

const domains = expertise.map((domain, d) => {
	const angle = -135 + d * 90;
	return {
		hub: polar(angle, 105),
		nodes: domain.tech.map((name, i) => {
			const offset =
				domain.tech.length > 1
					? (i / (domain.tech.length - 1) - 0.5) * SPREAD
					: 0;
			// alternate two orbits so neighbouring labels never collide
			return { name, ...polar(angle + offset, i % 2 ? 268 : 205) };
		}),
	};
});

// The stack as a map: pick a domain, its technologies light up around it.
export function Expertise() {
	const { t } = useI18n();
	const [active, setActive] = useState(0);

	return (
		<Section id="expertise" index="02" label={t.expertise.eyebrow}>
			<div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
				<div className="lg:col-span-5">
					<h2 className="display reveal m-0 text-[clamp(2.75rem,6vw,5.5rem)]">
						{t.expertise.title}
					</h2>
					<p className="reveal mt-8 mb-10 max-w-[46ch] text-lg leading-relaxed text-body">
						{t.expertise.intro}
					</p>

					<ul className="m-0 list-none p-0">
						{t.expertise.items.map((item, i) => {
							const on = i === active;
							return (
								<li key={item.title} className="border-t border-line">
									<button
										type="button"
										aria-expanded={on}
										onClick={() => setActive(i)}
										onPointerEnter={(event) =>
											event.pointerType === "mouse" && setActive(i)
										}
										className="flex w-full items-baseline gap-4 py-4 text-left"
									>
										<span
											className={`label transition-colors ${on ? "text-accent" : "text-muted"}`}
										>
											0{i + 1}
										</span>
										<span
											className={`display text-4xl transition-all duration-500 md:text-5xl ${
												on ? "translate-x-2 italic" : "text-muted"
											}`}
										>
											{item.title}
										</span>
									</button>
									{on && (
										<div
											className="rise flex flex-col gap-4 pb-6 pl-10"
											style={{ "--i": -3 } as React.CSSProperties}
										>
											<p className="m-0 max-w-[48ch] leading-relaxed text-body">
												{item.description}
											</p>
											<ul className="m-0 flex list-none flex-wrap gap-x-4 gap-y-1 p-0 font-mono text-sm lg:hidden">
												{expertise[i].tech.map((tech) => (
													<li key={tech}>{tech}</li>
												))}
											</ul>
											<p className="label m-0 text-muted normal-case">
												{t.expertise.provenAt} — {item.proof}
											</p>
										</div>
									)}
								</li>
							);
						})}
					</ul>
				</div>

				{/* Decorative twin of the list above; the list carries the content for assistive tech */}
				<svg
					viewBox="-150 0 900 600"
					aria-hidden="true"
					className="constellation reveal hidden h-auto w-full self-center lg:col-span-7 lg:block"
				>
					<circle
						cx={C}
						cy={C}
						r="205"
						fill="none"
						stroke="var(--line)"
						strokeDasharray="2 10"
						className="orbit"
					/>
					<circle
						cx={C}
						cy={C}
						r="268"
						fill="none"
						stroke="var(--line)"
						strokeDasharray="2 14"
						className="orbit orbit-reverse"
					/>
					{domains.map((domain, d) => {
						const on = d === active;
						const stroke = on ? "var(--accent)" : "var(--line)";
						return (
							<g
								key={expertise[d].icon}
								data-on={on}
								onPointerEnter={() => setActive(d)}
							>
								<line
									x1={C}
									y1={C}
									x2={domain.hub.x}
									y2={domain.hub.y}
									stroke={stroke}
									pathLength="1"
								/>
								{domain.nodes.map((node) => (
									<g key={node.name}>
										<line
											x1={domain.hub.x}
											y1={domain.hub.y}
											x2={node.x}
											y2={node.y}
											stroke={stroke}
											pathLength="1"
											opacity={on ? 1 : 0.6}
										/>
										<circle
											cx={node.x}
											cy={node.y}
											r={on ? 5 : 3}
											fill={on ? "var(--accent)" : "var(--muted)"}
										/>
										<text
											x={node.x + (node.x > C ? 12 : -12)}
											y={node.y + 4}
											textAnchor={node.x > C ? "start" : "end"}
											fill={on ? "var(--ink)" : "var(--muted)"}
											opacity={on ? 1 : 0.55}
											className="font-mono text-[13px]"
										>
											{node.name}
										</text>
									</g>
								))}
								<circle
									cx={domain.hub.x}
									cy={domain.hub.y}
									r={on ? 9 : 6}
									fill="var(--ground)"
									stroke={on ? "var(--accent)" : "var(--muted)"}
									strokeWidth="1.5"
								/>
							</g>
						);
					})}
					<circle cx={C} cy={C} r="5" fill="var(--ink)" />
					<text
						x={C}
						y={C + 26}
						textAnchor="middle"
						fill="var(--ink)"
						className="font-mono text-[11px] tracking-widest uppercase"
					>
						Full Stack
					</text>
				</svg>
			</div>

			<div className="reveal mt-16 flex flex-col gap-4 border-t border-line pt-5 md:flex-row md:gap-10">
				<span className="label shrink-0 text-muted">
					{t.expertise.toolsLabel}
				</span>
				<ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 font-mono text-sm">
					{workingTools.map((tool) => (
						<li key={tool}>{tool}</li>
					))}
				</ul>
			</div>
		</Section>
	);
}
