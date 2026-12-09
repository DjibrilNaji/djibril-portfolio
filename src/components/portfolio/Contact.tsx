import { type FormEvent, useState } from "react";
import { profile } from "#/data/portfolio";
import { useI18n } from "#/i18n";
import {
	type ContactMessage,
	mailtoUrl,
	sendContactMessage,
} from "#/lib/contact";
import {
	buttonSolid,
	container,
	external,
	Icon,
	Section,
	SectionIntro,
} from "./ui";

const links = [
	{ label: "LinkedIn", icon: "linkedin", href: profile.linkedin },
	{ label: "GitHub", icon: "github", href: profile.github },
] as const;

const field =
	"w-full rounded-lg border border-line bg-ground px-3 py-2.5 font-sans text-base normal-case tracking-normal text-ink transition-colors placeholder:text-muted focus:border-accent";
const fieldLabel = "label flex flex-col gap-2 text-muted";

type Status = "idle" | "sending" | "sent" | "error";

export function Contact() {
	const { t } = useI18n();
	const [status, setStatus] = useState<Status>("idle");

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const form = event.currentTarget;
		const data = new FormData(form);
		// Honeypot ticked: a bot filled the hidden field, pretend it worked.
		if (data.get("botcheck")) return setStatus("sent");

		const message: ContactMessage = {
			name: String(data.get("name") ?? ""),
			email: String(data.get("email") ?? ""),
			project: String(data.get("project") ?? ""),
			message: String(data.get("message") ?? ""),
		};
		const openMailClient = () => {
			window.location.href = mailtoUrl(profile.email, message);
		};
		if (!profile.contactFormKey) return openMailClient();

		setStatus("sending");
		if (await sendContactMessage(profile.contactFormKey, message)) {
			form.reset();
			setStatus("sent");
		} else {
			// Monthly quota reached (250 on the free plan) or service down:
			// hand the prefilled message to the visitor's mail client.
			setStatus("error");
			openMailClient();
		}
	}

	return (
		<>
			<Section id="contact" index="08" label={t.contact.eyebrow}>
				<SectionIntro title={t.contact.title.join(" ")} />

				<div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
					<div className="panel flex flex-col self-start">
						<div className="flex flex-col items-start gap-3 p-5">
							<span className="label text-muted">Email</span>
							<a
								href={`mailto:${profile.email}`}
								className="link font-mono text-base font-medium break-all md:text-lg"
							>
								{profile.email}
							</a>
							<CopyEmail />
						</div>
						{links.map((link) => (
							<a
								key={link.label}
								href={link.href}
								{...external}
								className="flex min-h-14 items-center gap-3 border-t border-line px-5 font-medium transition-colors hover:bg-ground"
							>
								<Icon name={link.icon} size={18} />
								{link.label}
								<Icon
									name="arrowUpRight"
									size={16}
									className="ml-auto text-muted"
								/>
							</a>
						))}
						<p className="m-0 flex min-h-12 items-center border-t border-line px-5 text-sm text-muted">
							{profile.location}
						</p>
					</div>

					<form
						onSubmit={handleSubmit}
						className="panel flex flex-col gap-5 p-5 md:p-6"
					>
						<div className="grid gap-5 sm:grid-cols-2">
							<label className={fieldLabel}>
								{t.contact.name}
								<input
									name="name"
									required
									autoComplete="name"
									className={field}
								/>
							</label>
							<label className={fieldLabel}>
								{t.contact.email}
								<input
									name="email"
									type="email"
									required
									autoComplete="email"
									className={field}
								/>
							</label>
						</div>
						<label className={fieldLabel}>
							{t.contact.project}
							<select
								name="project"
								className={field}
								defaultValue={t.contact.projectOptions[0]}
							>
								{t.contact.projectOptions.map((option) => (
									<option key={option}>{option}</option>
								))}
							</select>
						</label>
						<label className={fieldLabel}>
							{t.contact.message}
							<textarea
								name="message"
								required
								rows={4}
								className={`${field} resize-y`}
							/>
						</label>
						{/* Honeypot: bots fill it, Web3Forms drops those submissions */}
						<input
							type="checkbox"
							name="botcheck"
							tabIndex={-1}
							autoComplete="off"
							aria-hidden="true"
							className="hidden"
						/>
						<button
							type="submit"
							disabled={status === "sending"}
							className={`${buttonSolid} justify-center disabled:opacity-60 sm:self-start`}
						>
							{status === "sending" ? t.contact.sending : t.contact.submit}{" "}
							<Icon name="send" size={16} />
						</button>
						<output className="m-0 block text-sm font-medium text-accent">
							{status === "sent" && t.contact.sent}
							{status === "error" && t.contact.error}
						</output>
					</form>
				</div>
			</Section>
			<Footer />
		</>
	);
}

function CopyEmail() {
	const { t } = useI18n();
	const [copied, setCopied] = useState(false);

	async function copy() {
		try {
			await navigator.clipboard.writeText(profile.email);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch {
			// Clipboard blocked (permissions, insecure context): the mailto link is still there.
		}
	}

	return (
		<button
			type="button"
			onClick={copy}
			className="label inline-flex min-h-11 items-center gap-2 rounded-lg border border-line px-3 text-muted transition hover:border-muted hover:text-ink"
		>
			<Icon name={copied ? "check" : "copy"} size={14} />
			<span aria-live="polite">
				{copied ? t.contact.copied : t.contact.copy}
			</span>
		</button>
	);
}

function Footer() {
	const { t } = useI18n();

	return (
		<footer className="border-t border-line">
			<div
				className={`${container} flex flex-wrap items-center justify-between gap-3 py-6 font-mono text-xs text-muted`}
			>
				<span>
					© {new Date().getFullYear()} {profile.firstName} {profile.lastName} ·{" "}
					{t.footer.tagline}
				</span>
				<a href="#top" className="link inline-flex min-h-11 items-center gap-2">
					{t.footer.backToTop} <span aria-hidden="true">↑</span>
				</a>
			</div>
		</footer>
	);
}
