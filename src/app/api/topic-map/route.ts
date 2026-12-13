import { demoTopicMap } from "@/lib/demo-data";
import { generateTopicMap, isDemoMode, LlmError } from "@/lib/llm";
import { checkRateLimit, clientKey } from "@/lib/rate-limit";
import { parseKeywords, TopicMapRequestSchema } from "@/lib/schemas";

export const maxDuration = 120;

export async function POST(request: Request) {
  const parsed = TopicMapRequestSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0]?.message ?? "Invalid request" }, { status: 400 });
  }

  const keywords = parseKeywords(parsed.data.keywords);
  if (keywords.length < 3) {
    return Response.json({ error: "Add at least 3 keywords (one per line)." }, { status: 400 });
  }

  if (isDemoMode()) {
    return Response.json({ demo: true, keywords, topicMap: demoTopicMap(keywords, parsed.data.business.language) });
  }

  const limit = checkRateLimit(clientKey(request));
  if (!limit.allowed) {
    return Response.json(
      { error: `Too many requests. Try again in ${Math.ceil(limit.retryAfterSeconds / 60)} minutes.` },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  try {
    const topicMap = await generateTopicMap(parsed.data.business, keywords);
    return Response.json({ demo: false, keywords, topicMap });
  } catch (error) {
    console.error("topic-map failed", error);
    const message = error instanceof LlmError ? error.message : "Something went wrong. Please try again.";
    return Response.json({ error: message }, { status: 502 });
  }
}
