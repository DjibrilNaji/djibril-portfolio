import { useEffect, useState } from "react";
import { profile } from "#/data/portfolio";
import { useI18n } from "#/i18n";
import { CommandPalette } from "./CommandPalette";
import { LanguageSwitch } from "./LanguageSwitch";
import { ThemeToggle } from "./ThemeToggle";
import { container, Icon, iconButton } from "./ui";

export const sections = [
	{ id: "top", key: "top" },
	{ id: "expertise", key: "expertise" },
	{ id: "projets", key: "projects" },
	{ id: "architecture", key: "architecture" },
	{ id: "experience", key: "experience" },
	{ id: "a-propos", key: "about" },
	{ id: "avis", key: "reviews" },
	{ id: "contact", key: "contact" },
] as const;

const links = sections.slice(1);

export function Header() {
	const { t } = useI18n();
	const [active, setActive] = useState("top");
	const [menuOpen, setMenuOpen] = useState(false);

	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) setActive(entry.target.id);
				}
			},
			{ rootMargin: "-45% 0px -50% 0px" },
		);
		for (const section of sections) {
			const el = document.getElementById(section.id);
			if (el) observer.observe(el);
		}
		return () => observer.disconnect();
	}, []);

	// The full-screen menu owns the page while open: no scroll behind, Escape closes.
	useEffect(() => {
		if (!menuOpen) return;
		const onKey = (event: KeyboardEvent) => {
			if (event.key === "Escape") setMenuOpen(false);
		};
		document.documentElement.style.overflow = "hidden";
		window.addEventListener("keydown", onKey);
		return () => {
			document.documentElement.style.overflow = "";
			window.removeEventListener("keydown", onKey);
		};
	}, [menuOpen]);

	const close = () => setMenuOpen(false);

	return (
		<header className="fixed inset-x-0 top-0 z-50">
			<div className="relative border-b border-line bg-ground/85 backdrop-blur-md">
				<div
					className={`${container} flex h-16 items-center justify-between gap-4`}
				>
					<a
						href="#top"
						className="flex min-h-11 shrink-0 items-center font-mono text-sm font-semibold whitespace-nowrap"
					>
						<span aria-hidden="true" className="text-accent">
							~/
						</span>
						{profile.firstName.toLowerCase()}-{profile.lastName.toLowerCase()}
					</a>
					<nav aria-label={t.nav.label} className="hidden xl:block">
						<ul className="m-0 flex list-none items-center gap-6 p-0">
							{links.map((section) => (
								<li key={section.id}>
									<a
										href={`#${section.id}`}
										aria-current={active === section.id ? "true" : undefined}
										className={`inline-flex min-h-11 items-center text-sm font-medium whitespace-nowrap transition-colors ${
											active === section.id
												? "text-ink"
												: "text-muted hover:text-ink"
										}`}
									>
										{t.nav[section.key]}
									</a>
								</li>
							))}
						</ul>
					</nav>
					<div className="flex items-center gap-2">
						<CommandPalette />
						<LanguageSwitch section={active} />
						<ThemeToggle />
						<button
							type="button"
							onClick={() => setMenuOpen((open) => !open)}
							aria-expanded={menuOpen}
							aria-controls="mobile-menu"
							aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
							className={`${iconButton} xl:hidden`}
						>
							<Icon name={menuOpen ? "close" : "menu"} size={20} />
						</button>
					</div>
				</div>
				<span
					aria-hidden="true"
					className="scroll-progress absolute inset-x-0 -bottom-px h-px bg-accent"
				/>
			</div>

			{/* Outside the blurred bar: a backdrop-filter parent would trap this fixed layer */}
			{menuOpen && (
				<nav
					id="mobile-menu"
					aria-label={t.nav.label}
					className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto bg-ground xl:hidden"
				>
					<ul className={`${container} m-0 flex list-none flex-col py-6`}>
						{links.map((section, i) => (
							<li
								key={section.id}
								className="rise border-b border-line"
								style={{ "--i": i - 3 } as React.CSSProperties}
							>
								<a
									href={`#${section.id}`}
									onClick={close}
									aria-current={active === section.id ? "true" : undefined}
									className="flex items-baseline gap-4 py-4"
								>
									<span className="label text-accent">0{i + 1}</span>
									<span className="text-2xl font-semibold tracking-tight">
										{t.nav[section.key]}
									</span>
								</a>
							</li>
						))}
					</ul>
				</nav>
			)}
		</header>
	);
}
