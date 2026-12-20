import type { Metadata } from "next";
import { getAllFriends } from "@/lib/friends";
import FriendList from "@/components/FriendList";

export const metadata: Metadata = { title: "Friends" };

// Server Component: loads the data, then hands it to a Client Component.
export default function FriendsPage() {
  const friends = getAllFriends();

  return (
    <>
      <h1>Friends</h1>
      <p className="lead">
        Everyone you want to keep in touch with, grouped by how close you are.
      </p>
      <FriendList friends={friends} />
    </>
  );
}
