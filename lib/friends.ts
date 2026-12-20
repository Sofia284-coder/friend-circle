import data from "@/data/friends.json";

export type Friend = {
  id: string;
  name: string;
  circle: string;
  relationship: string;
  city: string;
  birthday: string; // MM-DD
  lastContact: string; // YYYY-MM-DD
  contactEveryDays: number;
  howWeMet: string;
  interests: string[];
  notes: string;
  memories: string[];
};

export const CIRCLES = [
  "Inner circle",
  "Close friends",
  "Friends",
  "Acquaintances",
];

const DAY = 24 * 60 * 60 * 1000;

export function getAllFriends(): Friend[] {
  return data as Friend[];
}

export function getFriend(id: string): Friend | undefined {
  return getAllFriends().find((f) => f.id === id);
}

export function daysSince(isoDate: string, now: Date = new Date()): number {
  return Math.floor((now.getTime() - new Date(isoDate).getTime()) / DAY);
}

// Days until the next occurrence of an MM-DD birthday (0 = today).
export function daysUntilBirthday(mmdd: string, now: Date = new Date()): number {
  const [month, day] = mmdd.split("-").map(Number);
  const today = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  );
  let next = new Date(Date.UTC(today.getUTCFullYear(), month - 1, day));
  if (next.getTime() < today.getTime()) {
    next = new Date(Date.UTC(today.getUTCFullYear() + 1, month - 1, day));
  }
  return Math.round((next.getTime() - today.getTime()) / DAY);
}

export function formatBirthday(mmdd: string): string {
  const [month, day] = mmdd.split("-").map(Number);
  return new Date(Date.UTC(2000, month - 1, day)).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  });
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

// How many days past (positive) or before (negative) the contact target.
export function daysOverdue(friend: Friend, now: Date = new Date()): number {
  return daysSince(friend.lastContact, now) - friend.contactEveryDays;
}

export function initials(name: string): string {
  return name
    .replace(/^Sir\s+/, "")
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

export function plural(n: number, word: string): string {
  return `${n} ${word}${n === 1 ? "" : "s"}`;
}
