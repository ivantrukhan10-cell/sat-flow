const enabled = () => !!(process.env.FLOW_MODEL && process.env.FLOW_API_KEY);
let calls: number[] = [];
export function GET() {
  return Response.json({ enabled: enabled() });
}
export async function POST(req: Request) {
  if (!enabled()) return Response.json({ enabled: false }, { status: 503 });
  if (
    req.headers.get("sec-fetch-site") !== "same-origin" ||
    !req.headers.get("content-type")?.startsWith("application/json") ||
    Number(req.headers.get("content-length")) > 12000
  )
    return new Response(null, { status: 403 });
  calls = calls.filter((t) => Date.now() - t < 60000);
  if (calls.length >= 6) return new Response(null, { status: 429 });
  try {
    const { prompt } = await req.json();
    if (typeof prompt !== "string" || !prompt.trim() || prompt.length > 2500)
      return new Response(null, { status: 400 });
    calls.push(Date.now());
    const response = await fetch(
      process.env.FLOW_CHAT_ENDPOINT ||
        "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.FLOW_API_KEY}`,
        },
        body: JSON.stringify({
          model: process.env.FLOW_MODEL,
          max_completion_tokens: 550,
          messages: [
            {
              role: "developer",
              content:
                "Ты репетитор SAT. Отвечай только по учебным вопросам кратко на русском. Для новичков используй простые шаги.",
            },
            { role: "user", content: prompt },
          ],
        }),
        signal: AbortSignal.timeout(18000),
      },
    );
    const text = (await response.json()).choices?.[0]?.message?.content;
    if (!response.ok || typeof text !== "string" || !text) throw Error();
    return Response.json({ text });
  } catch {
    return new Response(null, { status: 502 });
  }
}
