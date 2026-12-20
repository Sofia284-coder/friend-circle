import { NextResponse } from "next/server";
import { getAllFriends } from "@/lib/friends";

// GET /api/friends            -> all friends
// GET /api/friends?circle=... -> friends in one circle
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const circle = searchParams.get("circle");

  const friends = getAllFriends().filter(
    (f) => !circle || f.circle.toLowerCase() === circle.toLowerCase()
  );

  return NextResponse.json({ count: friends.length, friends });
}
