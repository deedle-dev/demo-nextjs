import Link from "next/link";
import { ApiStatus } from "@/components/ApiStatus";

export function Header() {
  return (
    <nav>
      <Link href="/">Home</Link> <Link href="/dashboard">Dashboard</Link> <ApiStatus />
    </nav>
  );
}
