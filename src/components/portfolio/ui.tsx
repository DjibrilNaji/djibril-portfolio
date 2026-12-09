import type { ReactNode } from "react";

const iconPaths = {
	arrowUpRight: (
		<>
			<path d="M7 17 17 7" />
			<path d="M8 7h9v9" />
		</>
	),
	layout: (
		<>
			<rect x="3" y="4" width="18" height="16" rx="3" />
			<path d="M3 9h18M9 9v11" />
		</>
	),
	server: (
		<>
			<rect x="3" y="4" width="18" height="7" rx="2" />
			<rect x="3" y="13" width="18" height="7" rx="2" />
			<path d="M7 7.5h.01M7 16.5h.01" />
		</>
	),
	shield: (
		<>
			<path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6Z" />
			<path d="m9 12 2 2 4-4" />
		</>
	),
	mail: (
		<>
			<rect x="3" y="5" width="18" height="14" rx="3" />
			<path d="m4 7 8 6 8-6" />
		</>
	),
	linkedin: (
		<>
			<rect x="3" y="3" width="18" height="18" rx="4" />
			<path d="M8 10v7M8 7v.01M12 17v-4a2.5 2.5 0 0 1 5 0v4M12 10v7" />
		</>
	),
	github: (
		<path d="M9 19c-4 1.3-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6.2 0C6.6 2.8 5.6 3.1 5.6 3.1a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.2 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
	),
	mapPin: (
		<>
			<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
			<circle cx="12" cy="9.5" r="2.5" />
		</>
	),
	quote: <path d="M7 7h4v4c0 3-1.5 5-4 6M14 7h4v4c0 3-1.5 5-4 6" />,
	sun: (
		<>
			<circle cx="12" cy="12" r="4" />
			<path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
		</>
	),
	moon: <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />,
	database: (
		<>
			<ellipse cx="12" cy="5.5" rx="8" ry="3" />
			<path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
		</>
	),
	copy: (
		<>
			<rect x="9" y="9" width="12" height="12" rx="2.5" />
			<path d="M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5" />
		</>
	),
	check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
	arrowDown: <path d="M12 5v14M6 13l6 6 6-6" />,
	plus: <path d="M12 5v14M5 12h14" />,
	search: (
		<>
			<circle cx="11" cy="11" r="7" />
			<path d="m20 20-3.5-3.5" />
		</>
	),
	menu: <path d="M4 7h16M4 12h16M4 17h16" />,
	close: <path d="M6 6l12 12M18 6 6 18" />,
	chevronLeft: <path d="m15 6-6 6 6 6" />,
	chevronRight: <path d="m9 6 6 6-6 6" />,
	send: <path d="M21 3 10 14M21 3l-7 18-4-7-7-4Z" />,
	graduation: (
		<>
			<path d="m2 9 10-5 10 5-10 5Z" />
			<path d="M6 11v5c3 2.5 9 2.5 12 0v-5" />
		</>
	),
	briefcase: (
		<>
			<rect x="3" y="7" width="18" height="13" rx="3" />
			<path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
		</>
	),
};

export type IconName = keyof typeof iconPaths;

export function Icon({
	name,
	size = 18,
	className,
}: {
	name: IconName;
	size?: number;
	className?: string;
}) {
	return (
		<svg
			width={size}
			height={size}
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.8"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
			className={className}
		>
			{iconPaths[name]}
		</svg>
	);
}

// Spread on links leaving the site so the portfolio stays open in its own tab.
export const external = {
	target: "_blank",
	rel: "noopener noreferrer",
} as const;

export const container = "mx-auto w-full max-w-[1200px] px-5 md:px-8";

// Every section opens the same way: a hairline, its number and its name in mono.
export function Section({
	id,
	index,
	label,
	children,
	className = "",
}: {
	id: string;
	index: string;
	label: string;
	children: ReactNode;
	className?: string;
}) {
	return (
		<section
			id={id}
			aria-labelledby={`${id}-label`}
			className={`scroll-mt-16 ${className}`}
		>
			<div className={`${container} py-16 md:py-24`}>
				<p
					id={`${id}-label`}
					className="label m-0 mb-8 flex items-center gap-3 border-t border-line pt-5 text-muted md:mb-12"
				>
					<span className="text-accent">{index} /</span>
					{label}
				</p>
				{children}
			</div>
		</section>
	);
}

const button =
	"inline-flex min-h-11 items-center gap-2 rounded-lg px-4 text-sm font-semibold transition";
export const buttonSolid = `${button} bg-ink text-on-ink hover:opacity-85`;
export const buttonLine = `${button} border border-line bg-surface text-ink hover:border-muted`;
export const iconButton =
	"inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-ink transition hover:border-muted";

/** Section heading plus its one-paragraph introduction. */
export function SectionIntro({
	title,
	children,
}: {
	title: string;
	children?: ReactNode;
}) {
	return (
		<div className="mb-10 max-w-2xl md:mb-14">
			<h2 className="display m-0 text-3xl md:text-[2.75rem]">{title}</h2>
			{children && (
				<p className="m-0 mt-4 text-lg leading-relaxed text-body">{children}</p>
			)}
		</div>
	);
}

/** Editor-style window: a title bar with the file name, then the content. */
export function Window({
	title,
	children,
	className = "",
}: {
	title: string;
	children: ReactNode;
	className?: string;
}) {
	return (
		<div className={`panel overflow-hidden ${className}`}>
			<div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
				<span aria-hidden="true" className="flex gap-1.5">
					<i className="size-2.5 rounded-full bg-line" />
					<i className="size-2.5 rounded-full bg-line" />
					<i className="size-2.5 rounded-full bg-line" />
				</span>
				<span className="truncate font-mono text-xs text-muted">{title}</span>
			</div>
			{children}
		</div>
	);
}

/** Boxes joined by arrows; a dot runs along each connector to show the direction of flow. */
export function Flow({ steps }: { steps: string[] }) {
	return (
		<ol className="m-0 flex list-none flex-col p-0 md:flex-row md:items-stretch">
			{steps.map((step, i) => (
				<li
					key={step}
					className="flex flex-col md:flex-1 md:flex-row md:items-center"
				>
					{i > 0 && (
						<span
							aria-hidden="true"
							className="relative mx-auto h-4 w-px bg-line md:mx-0 md:h-px md:w-auto md:min-w-4 md:flex-1"
						>
							<span
								className="packet absolute -top-[2.5px] hidden size-1.5 rounded-full bg-accent md:block"
								style={{ "--i": i } as React.CSSProperties}
							/>
						</span>
					)}
					<span className="rounded-md border border-line bg-ground px-3 py-2 text-center font-mono text-xs font-medium whitespace-nowrap">
						{step}
					</span>
				</li>
			))}
		</ol>
	);
}
