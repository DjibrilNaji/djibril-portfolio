import { Link } from "@tanstack/react-router";
import { langPaths, languages, useI18n } from "#/i18n";

// Links to the other language's page, keeping the section the visitor is reading.
export function LanguageSwitch({ section }: { section: string }) {
	const { lang, t } = useI18n();

	return (
		<nav
			aria-label={t.language.label}
			className="flex h-11 shrink-0 items-center rounded-full border border-line px-1"
		>
			{languages.map((code) => {
				const current = code === lang;
				return (
					<Link
						key={code}
						to={langPaths[code]}
						hash={section === "top" ? undefined : section}
						hrefLang={code}
						lang={code}
						aria-current={current ? "page" : undefined}
						className={`label inline-flex h-9 min-w-9 items-center justify-center rounded-full px-2 transition ${
							current ? "bg-ink text-on-ink" : "text-muted hover:text-ink"
						}`}
					>
						{code}
					</Link>
				);
			})}
		</nav>
	);
}
