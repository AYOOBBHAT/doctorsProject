import Link from "next/link";

import { siteConfig } from "@/config/site";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="font-heading text-3xl font-semibold text-midnight-navy">
        Page not found
      </h1>
      <p className="max-w-md text-slate">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="font-heading text-teal underline-offset-4 hover:text-bright-teal hover:underline"
      >
        Return to {siteConfig.name}
      </Link>
    </main>
  );
}
