export const blockTypes = ["profile", "education", "skills", "projects", "contact"] as const;

type BlockType = (typeof blockTypes)[number];

export type PortfolioView = {
	blocks: BlockType[];
	status: "ready" | "insufficient-evidence" | "out-of-scope";
};

export const portfolioViewSchema = {
	type: "object",
	additionalProperties: false,
	required: ["status", "blocks"],
	properties: {
		status: { type: "string", enum: ["ready", "insufficient-evidence", "out-of-scope"] },
		blocks: { type: "array", items: { type: "string", enum: blockTypes } },
	},
} as const;

export function parsePortfolioView(value: unknown): PortfolioView | undefined {
	if (!value || typeof value !== "object" || !("status" in value) || !("blocks" in value)) {
		return;
	}

	const { blocks, status } = value;
	if (status !== "ready" && status !== "insufficient-evidence" && status !== "out-of-scope") {
		return;
	}
	if (!Array.isArray(blocks) || blocks.length > blockTypes.length) return;

	const allowedBlocks = new Set<unknown>(blockTypes);
	if (!blocks.every((block): block is BlockType => allowedBlocks.has(block))) return;
	if (new Set(blocks).size !== blocks.length || (status === "ready" && blocks.length === 0)) {
		return;
	}
	return { status, blocks };
}

export const overviewPrompt =
	"Give me an overview of Rajeev’s AI/ML background and technical work.";

export const samplePrompts = [
	{ label: "Recruiter summary", prompt: "Summarize Rajeev’s background for an ML recruiter." },
	{ label: "Technical deep dive", prompt: "Show Rajeev’s technical focus and ML toolkit." },
	{ label: "Skills by area", prompt: "Group Rajeev’s skills by area." },
	{
		label: "Explore projects",
		prompt: "Show Rajeev’s projects with links to the source material.",
	},
	{ label: "Education timeline", prompt: "Show Rajeev’s education and relevant coursework." },
	{ label: "Contact Rajeev", prompt: "Show how I can contact Rajeev or follow his work." },
] as const;
