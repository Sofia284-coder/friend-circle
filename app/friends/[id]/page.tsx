import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllFriends,
  getFriend,
  daysUntilBirthday,
  formatBirthday,
  formatDate,
  plural,
} from "@/lib/friends";
import Avatar from "@/components/Avatar";
import ContactBar from "@/components/ContactBar";
import CheckIn from "@/components/CheckIn";

type Props = { params: Promise<{ id: string }> };

// Pre-render one page per friend at build time.
export function generateStaticParams() {
  return getAllFriends().map((f) => ({ id: f.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const friend = getFriend(id);
  return { title: friend ? friend.name : "Not found" };
}

export default async function FriendPage({ params }: Props) {
  const { id } = await params;
  const friend = getFriend(id);
  if (!friend) notFound();

  const birthdayIn = daysUntilBirthday(friend.birthday);

  return (
    <>
      <p>
        <Link href="/friends" className="back">
          Back to all friends
        </Link>
      </p>

      <section className="profile-head">
        <Avatar name={friend.name} circle={friend.circle} large />
        <div>
          <h1>{friend.name}</h1>
          <p className="muted">
            {friend.relationship}, {friend.city}
          </p>
          <p className="tag">{friend.circle}</p>
        </div>
      </section>

      <ContactBar friend={friend} />

      <dl className="facts">
        <div>
          <dt>Birthday</dt>
          <dd>
            {formatBirthday(friend.birthday)} (in {plural(birthdayIn, "day")})
          </dd>
        </div>
        <div>
          <dt>Last talked</dt>
          <dd>{formatDate(friend.lastContact)}</dd>
        </div>
        <div>
          <dt>Goal</dt>
          <dd>Every {plural(friend.contactEveryDays, "day")}</dd>
        </div>
        <div>
          <dt>How we met</dt>
          <dd>{friend.howWeMet}</dd>
        </div>
      </dl>

      <section>
        <h2>Things to remember</h2>
        <p>{friend.notes}</p>
        <p className="muted">Interests: {friend.interests.join(", ")}</p>
      </section>

      <section>
        <h2>Shared memories</h2>
        <ul className="bullets">
          {friend.memories.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </section>

      <CheckIn name={friend.name} />
    </>
  );
}
