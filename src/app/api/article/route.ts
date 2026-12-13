import { demoArticle } from "@/lib/demo-data";
import { generateArticle, isDemoMode, LlmError } from "@/lib/llm";
import { checkRateLimit, clientKey } from "@/lib/rate-limit";
import { ArticleRequestSchema } from "@/lib/schemas";

// Writing a full article can take a minute or two.
export const maxDuration = 300;

export async function POST(request: Request) {
  const parsed = ArticleRequestSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0]?.message ?? "Invalid request" }, { status: 400 });
  }
  const { business, idea } = parsed.data;

  if (isDemoMode()) {
    return Response.json({ demo: true, article: demoArticle(business, idea) });
  }

  const limit = checkRateLimit(clientKey(request));
  if (!limit.allowed) {
    return Response.json(
      { error: `Too many requests. Try again in ${Math.ceil(limit.retryAfterSeconds / 60)} minutes.` },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  try {
    const article = await generateArticle(business, idea);
    return Response.json({ demo: false, article });
  } catch (error) {
    console.error("article failed", error);
    const message = error instanceof LlmError ? error.message : "Something went wrong. Please try again.";
    return Response.json({ error: message }, { status: 502 });
  }
}
