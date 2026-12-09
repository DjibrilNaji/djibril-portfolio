import { type FormEvent, useState } from "react";
import { profile } from "#/data/portfolio";
import { useI18n } from "#/i18n";
import {
	type ContactMessage,
	mailtoUrl,
	sendContactMessage,
} from "#/lib/contact";
import { LiquidOrb } from "./LiquidOrb";
import { buttonSolid, container, external, Icon } from "./ui";

const links = [
	{ label: "LinkedIn", href: profile.linkedin },
	{ label: "GitHub", href: profile.github },
];

const field =
	"w-full border-0 border-b border-ink/30 bg-transparent py-3 text-lg text-ink outline-none transition-colors placeholder:text-muted focus:border-accent";
const fieldLabel = "label flex flex-col gap-1 text-muted";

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
		<section
			id="contact"
			aria-labelledby="contact-title"
			className="inverse relative scroll-mt-16 overflow-hidden"
		>
			<div className={`${container} relative pt-20 md:pt-32`}>
				<p className="label m-0 mb-12 flex items-center gap-4 border-t border-line pt-5 text-muted md:mb-20">
					<span className="text-accent">07</span>
					{t.contact.eyebrow}
				</p>

				<div className="relative">
					<LiquidOrb
						invert
						className="absolute -top-40 -right-6 aspect-square w-[min(60vw,420px)] max-md:-top-32 max-md:-right-20"
					/>
					<h2
						id="contact-title"
						className="display reveal relative m-0 text-[clamp(3rem,9vw,9rem)]"
					>
						{t.contact.title[0]}
						<br />
						<span className="text-accent italic">{t.contact.title[1]}</span>
					</h2>
				</div>

				<div className="mt-16 grid gap-14 md:mt-24 lg:grid-cols-12 lg:gap-10">
					<div className="flex flex-col gap-8 lg:col-span-5">
						<div className="flex flex-col items-start gap-3">
							<a
								href={`mailto:${profile.email}`}
								className="display link text-[clamp(1.75rem,3.4vw,3rem)] break-all"
							>
								{profile.email}
							</a>
							<CopyEmail />
						</div>
						<ul className="m-0 flex list-none flex-col p-0">
							{links.map((link) => (
								<li key={link.label} className="border-t border-line">
									<a
										href={link.href}
										{...external}
										className="group flex min-h-14 items-center justify-between text-lg font-semibold"
									>
										{link.label}
										<Icon
											name="arrowUpRight"
											className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent"
										/>
									</a>
								</li>
							))}
							<li className="label flex min-h-14 items-center border-t border-line text-muted">
								{profile.location}
							</li>
						</ul>
					</div>

					<form
						onSubmit={handleSubmit}
						className="flex flex-col gap-6 lg:col-span-6 lg:col-start-7"
					>
						<div className="grid gap-6 sm:grid-cols-2">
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
								className={`${field} [&>option]:text-black`}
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
								rows={3}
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
							className={`${buttonSolid} justify-center disabled:opacity-60 sm:self-start sm:px-10`}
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
			</div>

			<Footer />
		</section>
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
			className="label inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-muted transition hover:border-ink hover:text-ink"
		>
			<Icon name={copied ? "check" : "copy"} size={14} />
			<span aria-live="polite">
				{copied ? t.contact.copied : t.contact.copy}
			</span>
		</button>
	);
}

// The page signs off with the name, set as wide as the screen allows.
function Footer() {
	const { t } = useI18n();

	return (
		<footer className={`${container} mt-24 md:mt-36`}>
			<div className="label flex flex-wrap items-center justify-between gap-3 border-t border-line py-5 text-muted">
				<span>
					© {new Date().getFullYear()} · {profile.title} · {t.footer.tagline}
				</span>
				<a href="#top" className="link inline-flex min-h-11 items-center gap-2">
					{t.footer.backToTop} <span aria-hidden="true">↑</span>
				</a>
			</div>
			<p
				aria-hidden="true"
				className="display wordmark m-0 text-center text-[19.5vw] leading-[0.85] whitespace-nowrap select-none min-[1440px]:text-[281px]"
			>
				{profile.firstName} <span className="italic">{profile.lastName}</span>
			</p>
		</footer>
	);
}
