import Link from "next/link";
import { Fit } from "@/components/fit/fit";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] flex-col justify-center bg-orange px-gutter py-gap">
      <Fit as="h1" max={1.4} lines={["You’ve walked", "into a wall."]} className="text-huge" />
      <p className="mt-6.5 mb-7.5 max-w-[26em] text-lead">
        The link may be old, or a letter off. We’d take this wall out, but there’s nothing behind
        it.
      </p>
      <Link href="/" className="btn w-70">
        Back to the kitchen
      </Link>
    </section>
  );
}
