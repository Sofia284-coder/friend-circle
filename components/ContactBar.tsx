import { Friend, daysSince, plural } from "@/lib/friends";

// Shows how much of the contact interval has passed since the last chat.
export default function ContactBar({ friend }: { friend: Friend }) {
  const since = daysSince(friend.lastContact);
  const ratio = Math.min(since / friend.contactEveryDays, 1);
  const late = since > friend.contactEveryDays;

  return (
    <div className="contact">
      <div
        className="bar"
        role="img"
        aria-label={`${plural(since, "day")} since last contact, goal every ${friend.contactEveryDays} days`}
      >
        <div
          className={late ? "bar-fill late" : "bar-fill"}
          style={{ width: `${Math.round(ratio * 100)}%` }}
        />
      </div>
      <p className={late ? "contact-text late" : "contact-text"}>
        {since === 0 ? "Talked today" : `Talked ${plural(since, "day")} ago`}
        {late ? `, ${plural(since - friend.contactEveryDays, "day")} overdue` : ""}
      </p>
    </div>
  );
}
