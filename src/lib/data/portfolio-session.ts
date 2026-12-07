import { parsePortfolioView, type PortfolioView } from "./portfolio-view";

const storageKey = "rajeev-portfolio-chat-v1";
export const promptLimit = 750;
export const historyLimit = 8;

export type Conversation = { prompts: string[]; view: PortfolioView };

export const fallbackOverview: PortfolioView = {
	status: "ready",
	blocks: ["profile", "projects", "education", "skills", "contact"],
};

export function readConversation(): Conversation | undefined {
	try {
		const saved = localStorage.getItem(storageKey);
		if (!saved) return;
		const value: unknown = JSON.parse(saved);
		if (!value || typeof value !== "object" || !("prompts" in value) || !("view" in value))
			return;
		const { prompts } = value;
		if (
			!Array.isArray(prompts) ||
			prompts.length > historyLimit ||
			!prompts.every(
				(prompt): prompt is string =>
					typeof prompt === "string" && prompt.length <= promptLimit,
			)
		)
			return;
		const view = parsePortfolioView(value.view);
		if (view?.status === "ready") return { prompts, view };
	} catch {
		// Browser storage may be disabled or contain an older format.
	}
}

export function saveConversation(conversation?: Conversation) {
	try {
		if (conversation) localStorage.setItem(storageKey, JSON.stringify(conversation));
		else localStorage.removeItem(storageKey);
	} catch {
		// Continue with the in-memory conversation when storage is unavailable.
	}
}

export async function generateView(
	endpoint: string,
	prompts: string[],
	previous: PortfolioView | undefined,
	signal: AbortSignal,
) {
	const response = await fetch(endpoint, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ prompts, previous }),
		signal,
	});
	if (response.status === 429)
		throw new Error("Too many requests. Give it a moment and try again.");
	if (!response.ok) throw new Error("Generation is unavailable right now. Try again shortly.");
	const view = parsePortfolioView(await response.json());
	if (!view) throw new Error("The result couldn’t be displayed. Try again.");
	return view;
}
