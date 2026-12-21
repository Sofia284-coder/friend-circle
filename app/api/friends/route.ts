// ASSUMPTIONS (check against your current file before replacing it):
//  - lib/friends.ts exports getAllFriends()
//  - each friend object has a "circle" field
//  - your current handler returns the (optionally filtered) list as JSON
import { z } from "zod";
import { getAllFriends } from "@/lib/friends";
import { rateLimit } from "@/lib/rate-limit";

const friends = getAllFriends();
const circles = [...new Set(friends.map((f) => f.circle))] as [string, ...string[]];

const QuerySchema = z.object({
  circle: z.enum(circles).optional(),
});

export async function GET(request: Request) {
  // 1. rate limit (10 requests per minute per client)
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  const limit = rateLimit(ip, 10, 60_000);
  if (!limit.ok) {
    return Response.json(
      { error: "Too many requests" },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } }
    );
  }

  // 2. validate the query string
  const { searchParams } = new URL(request.url);
  const parsed = QuerySchema.safeParse({
    circle: searchParams.get("circle") ?? undefined,
  });
  if (!parsed.success) {
    return Response.json(
      { error: "Invalid query parameter", field: "circle" },
      { status: 400 }
    );
  }

  // 3. original behaviour
  const { circle } = parsed.data;
  const result = circle ? friends.filter((f) => f.circle === circle) : friends;
  return Response.json(result);
}