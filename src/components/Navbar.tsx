import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="space-x-6">
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/contact">Contact</Link>
    </nav>
  );
}
