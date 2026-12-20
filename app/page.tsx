import Link from "next/link";
import {
  getAllFriends,
  daysOverdue,
  daysUntilBirthday,
  formatBirthday,
  plural,
} from "@/lib/friends";
import Avatar from "@/components/Avatar";

// Reads the environment variable and today's date on every request.
export const dynamic = "force-dynamic";

export default function HomePage() {
  // Server-only environment variable (set in .env.local and in Vercel).
  const owner = process.env.CIRCLE_OWNER_NAME || "friend";

  const friends = getAllFriends();
  const due = friends
    .filter((f) => daysOverdue(f) > 0)
    .sort((a, b) => daysOverdue(b) - daysOverdue(a));
  const nextBirthday = [...friends].sort(
    (a, b) => daysUntilBirthday(a.birthday) - daysUntilBirthday(b.birthday)
  )[0];
  const birthdayIn = daysUntilBirthday(nextBirthday.birthday);

  return (
    <>
      <section className="intro">
        <h1>Hello, {owner}. Who have you not talked to lately?</h1>
        <p className="lead">
          Circle keeps your friendships in one place: when you last spoke,
          what is going on in their life, and whose birthday is coming up.
        </p>
        <p>
          <Link href="/reminders" className="button">
            See who to reach out to
          </Link>
        </p>
      </section>

      <section className="stats" aria-label="Summary">
        <div className="stat">
          <p className="stat-value">{friends.length}</p>
          <p className="stat-label">people in your circle</p>
        </div>
        <div className="stat">
          <p className="stat-value">{due.length}</p>
          <p className="stat-label">waiting to hear from you</p>
        </div>
        <div className="stat">
          <p className="stat-value">{birthdayIn}</p>
          <p className="stat-label">
            {birthdayIn === 1 ? "day" : "days"} until {nextBirthday.name}&apos;s
            birthday ({formatBirthday(nextBirthday.birthday)})
          </p>
        </div>
      </section>

      <section>
        <h2>Most overdue</h2>
        {due.length === 0 ? (
          <p className="empty">You are all caught up.</p>
        ) : (
          <ul className="simple-list">
            {due.slice(0, 3).map((f) => (
              <li key={f.id}>
                <Link href={`/friends/${f.id}`} className="row-link">
                  <Avatar name={f.name} circle={f.circle} />
                  <span>
                    <strong>{f.name}</strong>
                    <span className="muted">
                      {" "}
                      {plural(daysOverdue(f), "day")} past your {f.contactEveryDays}
                      -day goal
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
