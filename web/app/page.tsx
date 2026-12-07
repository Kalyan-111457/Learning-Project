import Link from "next/link";

export default function Home() {
  return (
    <div>
     <h1>Learning Management System</h1><p><Link href="/login">Login</Link> · <Link href="/register">Register</Link> · <Link href="/dashboard">Dashboard</Link></p>
    </div>
  );
}
