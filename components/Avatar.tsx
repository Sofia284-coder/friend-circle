import { initials } from "@/lib/friends";

export default function Avatar({
  name,
  circle,
  large = false,
}: {
  name: string;
  circle: string;
  large?: boolean;
}) {
  const ring = circle.toLowerCase().replace(/\s+/g, "-");
  return (
    <span
      className={`avatar ring-${ring}${large ? " avatar-large" : ""}`}
      aria-hidden="true"
    >
      {initials(name)}
    </span>
  );
}
