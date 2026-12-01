import Link from "next/link";

const navLink = "transition-colors hover:text-foreground";

export function SiteHeader() {
  return (
    <header className="flex items-center justify-between py-6 sm:py-8">
      <Link href="/" className="seal" aria-label="Satyam Sharma, home">
        <span aria-hidden="true">SAT</span>
        <span aria-hidden="true">YAM</span>
      </Link>
      <nav aria-label="Site" className="label-tracked flex items-center gap-5 text-muted-foreground sm:gap-8">
        <Link href="/#work" className={navLink}>
          Work
        </Link>
        <Link href="/blog/" className={navLink}>
          Writing
        </Link>
        <Link href="/#contact" className={navLink}>
          Contact
        </Link>
      </nav>
    </header>
  );
}
