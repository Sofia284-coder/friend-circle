import Link from "next/link";
import NavLinks from "./NavLinks";

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="brand">
          Circle
        </Link>
        <NavLinks />
      </div>
    </header>
  );
}
