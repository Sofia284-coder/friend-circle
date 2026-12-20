import type { Metadata } from "next";
import Link from "next/link";
import {
  getAllFriends,
  daysOverdue,
  daysUntilBirthday,
  formatBirthday,
  plural,
} from "@/lib/friends";
import Avatar from "@/components/Avatar";

export const metadata: Metadata = { title: "Reminders" };

// Depends on today's date, so it is rendered on every request.
export const dynamic = "force-dynamic";

export default function RemindersPage() {
  const friends = getAllFriends();

  const overdue = friends
    .filter((f) => daysOverdue(f) > 0)
    .sort((a, b) => daysOverdue(b) - daysOverdue(a));

  const birthdays = friends
    .map((f) => ({ friend: f, in: daysUntilBirthday(f.birthday) }))
    .filter((b) => b.in <= 60)
    .sort((a, b) => a.in - b.in);

  return (
    <>
      <h1>Reminders</h1>

      <section>
        <h2>Reach out</h2>
        {overdue.length === 0 ? (
          <p className="empty">Nobody is overdue. Nice work.</p>
        ) : (
          <ul className="simple-list">
            {overdue.map((f) => (
              <li key={f.id}>
                <Link href={`/friends/${f.id}`} className="row-link">
                  <Avatar name={f.name} circle={f.circle} />
                  <span>
                    <strong>{f.name}</strong>
                    <span className="muted">
                      {" "}
                      {plural(daysOverdue(f), "day")} overdue. {f.notes}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2>Birthdays in the next 60 days</h2>
        {birthdays.length === 0 ? (
          <p className="empty">No birthdays coming up.</p>
        ) : (
          <ul className="simple-list">
            {birthdays.map(({ friend, in: days }) => (
              <li key={friend.id}>
                <Link href={`/friends/${friend.id}`} className="row-link">
                  <Avatar name={friend.name} circle={friend.circle} />
                  <span>
                    <strong>{friend.name}</strong>
                    <span className="muted">
                      {" "}
                      {formatBirthday(friend.birthday)},{" "}
                      {days === 0 ? "today" : `in ${plural(days, "day")}`}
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
