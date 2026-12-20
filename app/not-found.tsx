import Link from "next/link";

export default function NotFound() {
  return (
    <section className="intro">
      <h1>404: that page is not in your circle</h1>
      <p className="lead">
        The page you asked for does not exist. It may have been moved, or the
        link may have a typo.
      </p>
      <p>
        <Link href="/friends" className="button">
          Go to your friends
        </Link>
      </p>
    </section>
  );
}
