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

export const container = "mx-auto w-full max-w-[1440px] px-5 md:px-10";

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
			<div className={`${container} py-20 md:py-32`}>
				<p
					id={`${id}-label`}
					className="label m-0 mb-12 flex items-center gap-4 border-t border-line pt-5 text-muted md:mb-20"
				>
					<span className="text-accent">{index}</span>
					{label}
				</p>
				{children}
			</div>
		</section>
	);
}

const button =
	"inline-flex min-h-12 items-center gap-2.5 rounded-full px-6 text-sm font-semibold transition duration-300";
export const buttonSolid = `${button} bg-ink text-on-ink hover:bg-accent hover:text-white`;
export const buttonLine = `${button} border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-on-ink`;
export const iconButton =
	"inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-line text-ink transition hover:border-ink";
