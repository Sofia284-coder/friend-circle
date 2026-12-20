import type { Metadata } from "next";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <h1>About Circle</h1>
      <p className="lead">
        Circle helps you look after your friendships on purpose instead of by
        accident.
      </p>
      <p>
        Every person gets a circle (inner circle, close friends, friends or
        acquaintances) and a goal for how often you want to talk. The bar on
        each card fills up as time passes since your last conversation and
        turns red when you are overdue.
      </p>
      <p>
        This project was built for CSC337 Advanced Web Technologies,
        Assignment 3, using Next.js with the App Router and TypeScript, and is
        deployed on Vercel. The friend list is sample data stored in a local
        JSON file.
      </p>
      <p>
        You can also read the raw data at <code>/api/friends</code> and the
        deployment status at <code>/api/status</code>.
      </p>
    </>
  );
}
