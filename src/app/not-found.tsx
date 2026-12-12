import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap">
      <header className="page-title">
        <h1>Page not found</h1>
        <p>
          This page has moved or no longer exists. Try{" "}
          <Link href="/writing">Writing &amp; insights</Link> or go back to the{" "}
          <Link href="/">home page</Link>.
        </p>
      </header>
    </div>
  );
}
