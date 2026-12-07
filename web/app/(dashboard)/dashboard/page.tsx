import Link from "next/link";
export default function DashboardPage() {
  return (
    <div>
      <h1>Dashboard</h1><nav><Link href="/courses">Courses</Link> · <Link href="/sections">Sections</Link> · <Link href="/users">Users</Link> · <Link href="/enrollments">Enrollments</Link> · <Link href="/progress">Progress</Link></nav>
    </div>
  );
}
