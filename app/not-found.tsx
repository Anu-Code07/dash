import Link from "next/link";

export default function NotFound() {
  return (
    <main className="card empty" style={{ padding: "60px 16px" }}>
      <h1 className="display" style={{ fontSize: 56, textTransform: "uppercase" }}>Shift not found</h1>
      <p className="muted">It may have been filled already.</p>
      <Link href="/jobs" className="btn lime">See open shifts</Link>
    </main>
  );
}
